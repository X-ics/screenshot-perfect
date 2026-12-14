import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { changeQuantity, parseCart, type CartItem } from "@/lib/cart";

export function useCart() {
  const [token, setToken] = useState("");
  const [items, setItems] = useState<CartItem[]>([]);
  const current = useRef<CartItem[]>([]);
  const [storageError, setStorageError] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      let saved = localStorage.getItem("bro-cart-token");
      if (!saved || !/^[a-f0-9]{64}$/.test(saved)) {
        saved = Array.from(crypto.getRandomValues(new Uint8Array(32)), (v) =>
          v.toString(16).padStart(2, "0"),
        ).join("");
        localStorage.setItem("bro-cart-token", saved);
      }
      setToken(saved);
    } catch {
      setToken(
        Array.from(crypto.getRandomValues(new Uint8Array(32)), (v) =>
          v.toString(16).padStart(2, "0"),
        ).join(""),
      );
      setStorageError(true);
    }
  }, []);
  const query = useQuery({
    queryKey: ["guest-cart", token],
    enabled: Boolean(token),
    retry: 1,
    refetchOnWindowFocus: false,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("read_guest_cart", { cart_token: token });
      if (error) throw error;
      return parseCart(data);
    },
  });
  useEffect(() => {
    if (query.data && !ready) {
      current.current = query.data;
      setItems(query.data);
      setReady(true);
    }
    if (query.isError) {
      setStorageError(true);
      setReady(true);
    }
  }, [query.data, query.isError, ready]);
  const mutation = useMutation({
    scope: { id: "save-cart" },
    mutationFn: async (next: CartItem[]) => {
      const { error } = await supabase.rpc("save_guest_cart", {
        cart_token: token,
        cart_items: next.map((i) => ({ ...i })),
      });
      if (error) throw error;
    },
    onError: () => setStorageError(true),
    onSuccess: () => setStorageError(false),
  });
  function change(productId: string, jalapeno: boolean, delta: number) {
    if (!ready) return;
    const next = changeQuantity(current.current, productId, jalapeno, delta);
    current.current = next;
    setItems(next);
    mutation.mutate(next);
  }
  return {
    items,
    change,
    ready,
    storageError,
    retrySave: () => mutation.mutate(current.current),
    count: items.reduce((sum, i) => sum + i.quantity, 0),
  };
}
