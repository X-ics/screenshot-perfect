import { useState, type FormEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowUpRight, Check, ShoppingBag, X, MessageCircle, Send } from "lucide-react";
import { MENU, CONFIG, priceLabel } from "@/lib/menu";
import { buildReceipt, getTotal, type CartItem, type OrderDetails } from "@/lib/cart";
import { Quantity } from "./product-card";

export function CartDrawer({
  open,
  onOpenChange,
  items,
  change,
  storageError,
  retrySave,
}: {
  open: boolean;
  onOpenChange: (value: boolean) => void;
  items: CartItem[];
  change: (id: string, jalapeno: boolean, delta: number) => void;
  storageError: boolean;
  retrySave: () => void;
}) {
  const [details, setDetails] = useState<OrderDetails>({
    name: "",
    phone: "",
    delivery: "pickup",
    address: "",
    timing: "Как можно скорее",
    comment: "",
  });
  const [scheduled, setScheduled] = useState(false);
  const [confirmation, setConfirmation] = useState<{ id: string; receipt: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const total = getTotal(items);
  function update(key: keyof OrderDetails, value: string) {
    setDetails((previous) => ({ ...previous, [key]: value }));
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!items.length) return;
    const id = `БП-${crypto.getRandomValues(new Uint32Array(1))[0]?.toString().slice(-6) ?? "1042"}`;
    setConfirmation({ id, receipt: buildReceipt(id, items, details) });
  }
  async function copyAndOpenTelegram() {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.receipt);
      setCopied(true);
      window.open(`https://t.me/${CONFIG.telegramUsername}`, "_blank", "noopener,noreferrer");
    } catch {
      setCopied(false);
    }
  }
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(value) => {
        onOpenChange(value);
        if (!value) setConfirmation(null);
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="drawer-overlay" />
        <Dialog.Content className="cart-drawer">
          <div className="drawer-heading">
            <Dialog.Title>Ваш заказ</Dialog.Title>
            <Dialog.Close className="icon-button" aria-label="Закрыть корзину">
              <X size={22} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="sr-only">
            Проверьте блюда и укажите детали заказа. Отправьте заказ в мессенджер для подтверждения
            рестораном.
          </Dialog.Description>
          {confirmation ? (
            <div className="confirmation">
              <div className="confirmation-check">
                <Check size={36} />
              </div>
              <h3>Заказ {confirmation.id} готов к отправке</h3>
              <p>
                Остался один шаг: отправьте заказ в мессенджер. Мы подтвердим стоимость и время
                готовности.
              </p>
              <pre>{confirmation.receipt}</pre>
              <a
                className="primary-button"
                href={`https://wa.me/${CONFIG.phone}?text=${encodeURIComponent(confirmation.receipt)}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={19} />
                Отправить заказ в WhatsApp
                <ArrowUpRight size={17} />
              </a>
              {CONFIG.telegramUsername ? (
                <button className="secondary-button" onClick={copyAndOpenTelegram}>
                  <Send size={18} />
                  {copied ? "Заказ скопирован · открыть Telegram" : "Отправить заказ в Telegram"}
                </button>
              ) : (
                <a
                  className="secondary-button"
                  href={`https://t.me/share/url?url=${encodeURIComponent("https://wa.me/" + CONFIG.phone)}&text=${encodeURIComponent(confirmation.receipt)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Send size={18} />
                  Отправить заказ в Telegram
                </a>
              )}
              {!CONFIG.telegramUsername && (
                <p className="small-note">
                  В Telegram выберите чат пиццерии. Прямая ссылка появится после уточнения аккаунта.
                </p>
              )}
              <button className="text-button" onClick={() => setConfirmation(null)}>
                <ArrowLeft size={16} />
                Вернуться к заказу
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={48} strokeWidth={1.2} />
              <h3>Пока здесь пусто</h3>
              <p>Выберите пиццу или закуски в меню.</p>
              <Dialog.Close className="primary-button">Смотреть меню</Dialog.Close>
            </div>
          ) : (
            <form className="cart-form" onSubmit={submit}>
              <div className="cart-items">
                {items.map((item) => {
                  const product = MENU.find((p) => p.id === item.productId);
                  if (!product) return null;
                  return (
                    <div className="cart-item" key={`${item.productId}-${item.jalapeno}`}>
                      <img src={product.image} alt="" width={80} height={70} />
                      <div>
                        <h3>{product.name}</h3>
                        {item.jalapeno && <p className="option-note">+ Халапеньо</p>}
                        <p className="small-note">{priceLabel(product.id)}</p>
                        <Quantity
                          name={`${product.name}${item.jalapeno ? " с халапеньо" : ""}`}
                          quantity={item.quantity}
                          onChange={(delta) => change(item.productId, item.jalapeno, delta)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              {storageError && (
                <div className="save-error">
                  Не удалось сохранить корзину. Не закрывайте страницу.
                  <button type="button" onClick={retrySave}>
                    Повторить
                  </button>
                </div>
              )}
              <fieldset>
                <legend>Как получить заказ?</legend>
                <div className="choice-row">
                  <button
                    type="button"
                    className={details.delivery === "pickup" ? "selected" : ""}
                    onClick={() => update("delivery", "pickup")}
                  >
                    Самовывоз
                  </button>
                  <button
                    type="button"
                    className={details.delivery === "delivery" ? "selected" : ""}
                    onClick={() => update("delivery", "delivery")}
                  >
                    Доставка
                  </button>
                </div>
                <p className="small-note">
                  {details.delivery === "pickup"
                    ? "ТК Заречный, пав. 7-4"
                    : "По Затону / Уфе. Стоимость уточним при подтверждении."}
                </p>
                {details.delivery === "delivery" && (
                  <label>
                    Адрес доставки
                    <input
                      required
                      value={details.address}
                      onChange={(e) => update("address", e.target.value)}
                      placeholder="Улица, дом, квартира"
                      maxLength={250}
                    />
                  </label>
                )}
              </fieldset>
              <fieldset>
                <legend>Когда приготовить?</legend>
                <div className="choice-row">
                  <button
                    type="button"
                    className={!scheduled ? "selected" : ""}
                    onClick={() => {
                      setScheduled(false);
                      update("timing", "Как можно скорее");
                    }}
                  >
                    Как можно скорее
                  </button>
                  <button
                    type="button"
                    className={scheduled ? "selected" : ""}
                    onClick={() => {
                      setScheduled(true);
                      update("timing", "");
                    }}
                  >
                    К определенному времени
                  </button>
                </div>
                {scheduled && (
                  <label>
                    Время готовности
                    <input
                      type="time"
                      required
                      min="09:00"
                      max="22:00"
                      value={details.timing}
                      onChange={(e) => update("timing", e.target.value)}
                    />
                  </label>
                )}
              </fieldset>
              <fieldset>
                <legend>Ваши контакты</legend>
                <label>
                  Имя
                  <input
                    required
                    autoComplete="name"
                    value={details.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="Как к вам обращаться?"
                    maxLength={80}
                    pattern=".*\S.*"
                  />
                </label>
                <label>
                  Телефон
                  <input
                    required
                    type="tel"
                    autoComplete="tel"
                    value={details.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="+7 (___) ___-__-__"
                    pattern="\+?[0-9\s\(\)\-]{10,20}"
                    maxLength={20}
                  />
                </label>
                <label>
                  Комментарий
                  <textarea
                    value={details.comment}
                    onChange={(e) => update("comment", e.target.value)}
                    placeholder="Пожелания к заказу, код домофона"
                    maxLength={500}
                  />
                </label>
              </fieldset>
              <div className="order-summary">
                <span>Итого</span>
                <strong>
                  {total === null
                    ? "Уточним при подтверждении"
                    : `${total.toLocaleString("ru-RU")} ₽`}
                </strong>
              </div>
              <p className="small-note">
                Цены и стоимость опций уточним при заказе. Оплата после подтверждения рестораном.
              </p>
              <button className="primary-button" type="submit">
                Продолжить оформление
                <ArrowUpRight size={18} />
              </button>
              <p className="small-note privacy-note">
                Контакты будут переданы только в выбранный вами мессенджер.
              </p>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
