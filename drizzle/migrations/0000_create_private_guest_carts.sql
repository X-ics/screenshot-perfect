CREATE TABLE public.guest_carts (token_hash text PRIMARY KEY, items jsonb NOT NULL DEFAULT '[]'::jsonb, updated_at timestamptz NOT NULL DEFAULT now());
GRANT ALL ON public.guest_carts TO service_role;
REVOKE ALL ON public.guest_carts FROM anon, authenticated;
ALTER TABLE public.guest_carts ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.read_guest_cart(cart_token text) RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
IF cart_token !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'Invalid cart token'; END IF;
RETURN COALESCE((SELECT items FROM public.guest_carts WHERE token_hash = encode(sha256(convert_to(cart_token, 'UTF8')), 'hex')), '[]'::jsonb);
END; $$;
CREATE FUNCTION public.save_guest_cart(cart_token text, cart_items jsonb) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE item jsonb;
BEGIN
IF cart_token !~ '^[a-f0-9]{64}$' THEN RAISE EXCEPTION 'Invalid cart token'; END IF;
IF jsonb_typeof(cart_items) <> 'array' OR jsonb_array_length(cart_items) > 34 OR octet_length(cart_items::text) > 10000 THEN RAISE EXCEPTION 'Invalid cart'; END IF;
FOR item IN SELECT value FROM jsonb_array_elements(cart_items) LOOP
IF jsonb_typeof(item) <> 'object' OR jsonb_typeof(item->'quantity') <> 'number' OR (item->>'quantity') !~ '^[0-9]+$' OR (item->>'quantity')::int NOT BETWEEN 1 AND 99 OR jsonb_typeof(item->'jalapeno') <> 'boolean' OR item->>'productId' NOT IN ('vegetable','indian','spicy','meat','mushroom','pepperoni','hawaiian','chicken','margherita','cheese','shawarma','fries','nuggets','drinks','cake','flatbread','samsa') OR NOT (item ?& ARRAY['productId','jalapeno','quantity']) THEN RAISE EXCEPTION 'Invalid item'; END IF;
IF item->>'productId' IN ('shawarma','fries','nuggets','drinks','cake','flatbread','samsa') AND (item->>'jalapeno')::boolean THEN RAISE EXCEPTION 'Invalid option'; END IF;
END LOOP;
INSERT INTO public.guest_carts(token_hash, items) VALUES (encode(sha256(convert_to(cart_token, 'UTF8')), 'hex'), cart_items) ON CONFLICT (token_hash) DO UPDATE SET items = EXCLUDED.items, updated_at = now();
END; $$;
REVOKE ALL ON FUNCTION public.read_guest_cart(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.save_guest_cart(text,jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.read_guest_cart(text), public.save_guest_cart(text,jsonb) TO anon, authenticated;
COMMENT ON TABLE public.guest_carts IS 'Private guest cart capability storage. No direct API access; possession of a 256-bit token authorizes scoped RPC access. No customer personal details stored.';