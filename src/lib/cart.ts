import { CONFIG, MENU } from "./menu";
export interface CartItem {
  productId: string;
  jalapeno: boolean;
  quantity: number;
}
export interface OrderDetails {
  name: string;
  phone: string;
  delivery: string;
  address: string;
  timing: string;
  comment: string;
}
export function changeQuantity(
  cart: CartItem[],
  productId: string,
  jalapeno: boolean,
  delta: number,
): CartItem[] {
  const product = MENU.find((p) => p.id === productId);
  if (!product) return cart;
  const option = product.category === "pizza" && jalapeno;
  const existing = cart.find((i) => i.productId === productId && i.jalapeno === option);
  if (!existing)
    return delta > 0
      ? [...cart, { productId, jalapeno: option, quantity: Math.min(99, delta) }]
      : cart;
  return cart
    .map((i) => (i === existing ? { ...i, quantity: Math.min(99, i.quantity + delta) } : i))
    .filter((i) => i.quantity > 0);
}
export function parseCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const result: CartItem[] = [];
  for (const item of value) {
    if (
      typeof item !== "object" ||
      item === null ||
      !("productId" in item) ||
      !("quantity" in item) ||
      !("jalapeno" in item)
    )
      continue;
    if (
      typeof item.productId !== "string" ||
      typeof item.quantity !== "number" ||
      !Number.isInteger(item.quantity) ||
      item.quantity < 1 ||
      item.quantity > 99 ||
      typeof item.jalapeno !== "boolean"
    )
      continue;
    const product = MENU.find((p) => p.id === item.productId);
    if (!product || (product.category !== "pizza" && item.jalapeno)) continue;
    result.push({ productId: item.productId, quantity: item.quantity, jalapeno: item.jalapeno });
  }
  return result.slice(0, 34);
}
export function getTotal(cart: CartItem[]): number | null {
  let total = 0;
  for (const item of cart) {
    const price = CONFIG.prices[item.productId];
    if (price == null || item.jalapeno) return null;
    total += price * item.quantity;
  }
  return total;
}
export function buildReceipt(id: string, cart: CartItem[], details: OrderDetails): string {
  const lines = cart.map(
    (item) =>
      `${MENU.find((p) => p.id === item.productId)?.name ?? "Блюдо"}${item.jalapeno ? " + Халапеньо" : ""} × ${item.quantity}`,
  );
  const total = getTotal(cart);
  return [
    `Заказ ${id} · Бро пицца Халяль`,
    ...lines,
    "",
    details.delivery === "delivery"
      ? `Доставка: ${details.address}`
      : "Самовывоз: ТК Заречный, павильон 7-4",
    `Готовность: ${details.timing}`,
    `Имя: ${details.name}`,
    `Телефон: ${details.phone}`,
    details.comment ? `Комментарий: ${details.comment}` : "",
    total === null
      ? "Стоимость и доставку уточните, пожалуйста, при подтверждении."
      : `Сумма блюд: ${total} ₽`,
    "Пожалуйста, подтвердите заказ и время готовности.",
  ]
    .filter(Boolean)
    .join("\n");
}
