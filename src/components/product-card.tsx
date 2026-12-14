import { useState } from "react";
import { Plus, Minus, Flame, Leaf } from "lucide-react";
import { type Product, priceLabel } from "@/lib/menu";
import type { CartItem } from "@/lib/cart";

export function FoodImage({
  src,
  name,
  eager = false,
}: {
  src: string;
  name: string;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className="food-image">
      {failed ? (
        <div className="photo-fallback">
          <Leaf size={32} />
          <span>{name}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={name}
          width={544}
          height={340}
          loading={eager ? "eager" : "lazy"}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  );
}
export function Quantity({
  quantity,
  name,
  onChange,
}: {
  quantity: number;
  name: string;
  onChange: (delta: number) => void;
}) {
  return (
    <div className="quantity">
      <button type="button" aria-label={`Убрать ${name}`} onClick={() => onChange(-1)}>
        <Minus size={18} />
      </button>
      <span aria-live="polite">{quantity}</span>
      <button
        type="button"
        aria-label={`Добавить ${name}`}
        disabled={quantity >= 99}
        onClick={() => onChange(1)}
      >
        <Plus size={18} />
      </button>
    </div>
  );
}
export function ProductCard({
  product,
  items,
  ready,
  change,
  eager,
}: {
  product: Product;
  items: CartItem[];
  ready: boolean;
  change: (id: string, jalapeno: boolean, delta: number) => void;
  eager: boolean;
}) {
  const [jalapeno, setJalapeno] = useState(false);
  const quantity =
    items.find((i) => i.productId === product.id && i.jalapeno === jalapeno)?.quantity ?? 0;
  return (
    <article className="product-card" aria-label={product.name}>
      <div className="product-photo">
        <FoodImage src={product.image} name={product.name} eager={eager} />
        {product.badge && (
          <span className={`dish-badge ${product.badge === "Острая" ? "spicy" : ""}`}>
            {product.badge === "Острая" && <Flame size={13} />}
            {product.badge}
          </span>
        )}
      </div>
      <div className="product-body">
        <h3>{product.name}</h3>
        <p className="ingredients">
          {product.category === "pizza" ? "Состав: " : ""}
          {product.ingredients}
        </p>
        {product.category === "pizza" ? (
          <button
            type="button"
            role="switch"
            aria-checked={jalapeno}
            className="jalapeno"
            onClick={() => setJalapeno(!jalapeno)}
          >
            <span>
              <Leaf size={15} /> Добавить халапеньо
            </span>
            <span className="toggle-track" aria-hidden="true" />
          </button>
        ) : (
          <div className="dish-note">
            {product.category === "custom"
              ? "Время приготовления уточним при заказе"
              : "Отличное дополнение к пицце"}
          </div>
        )}
        <div className="price-label">{priceLabel(product.id)}</div>
        {quantity > 0 ? (
          <Quantity
            name={product.name}
            quantity={quantity}
            onChange={(delta) => change(product.id, jalapeno, delta)}
          />
        ) : (
          <button
            className="add-button"
            disabled={!ready}
            onClick={() => change(product.id, jalapeno, 1)}
          >
            В корзину <Plus size={17} />
          </button>
        )}
      </div>
    </article>
  );
}
