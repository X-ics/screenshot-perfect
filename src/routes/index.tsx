import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Clock3,
  Flame,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
} from "lucide-react";
import hero from "@/assets/hero.asset.json";
import { MENU } from "@/lib/menu";
import { useCart } from "@/hooks/use-cart";
import { ProductCard } from "@/components/product-card";
import { CartDrawer } from "@/components/cart-drawer";

const categories = [
  { id: "all", label: "Все", count: "17" },
  { id: "pizza", label: "Пицца", count: "10 видов" },
  { id: "snacks", label: "Также в продаже", count: "4" },
  { id: "custom", label: "Делаем под заказ", count: "3" },
];
export const Route = createFileRoute("/")({
  validateSearch: z.object({ category: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Бро пицца Халяль · Пицца и доставка в Затоне, Уфа" },
      {
        name: "description",
        content:
          "Горячая халяль-пицца, шаурма и закуски в Затоне. ТК Заречный, Ахметова, 326/1. Ежедневно 09:00-22:00. Закажите в WhatsApp.",
      },
      { property: "og:title", content: "Бро пицца Халяль · Уфа" },
      {
        property: "og:description",
        content: "Свежая пицца из печи. Самовывоз и доставка в Затоне, Уфа.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: hero.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: hero.url },
    ],
  }),
  component: Index,
});
function Index() {
  const { category } = Route.useSearch();
  const active = categories.some((c) => c.id === category) ? category : "all";
  const [cartOpen, setCartOpen] = useState(false);
  const [heroFailed, setHeroFailed] = useState(false);
  const cart = useCart();
  const products = MENU.filter((p) => active === "all" || p.category === active);
  return (
    <>
      <div className="announcement">
        <Leaf size={14} />
        <span>
          100% Халяль <span className="announcement-dot">·</span> Свежая пицца из печи{" "}
          <span className="announcement-extra">· Самовывоз и доставка в Затоне (Уфа)</span>
        </span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" to="/" search={{}}>
            <span className="brand-name">
              БРО ПИЦЦА
              <span className="brand-bottom">
                ХАЛЯЛЬ <span>· Уфа</span>
              </span>
            </span>
            <span className="halal-seal">
              <Leaf size={16} />
              <span>ХАЛЯЛЬ</span>
              <small>100%</small>
            </span>
          </Link>
          <nav aria-label="Основная навигация">
            <Link to="/" search={{ category: "pizza" }} hash="menu">
              Пицца
            </Link>
            <Link to="/" search={{ category: "snacks" }} hash="menu">
              Закуски
            </Link>
            <Link to="/" search={{ category: "custom" }} hash="menu">
              Под заказ
            </Link>
            <a href="#contacts">Контакты</a>
          </nav>
          <button
            className="header-cart"
            onClick={() => setCartOpen(true)}
            aria-label={`Корзина · ${cart.count} шт.`}
          >
            <ShoppingBag size={19} />
            <span>
              Корзина <span className="cart-dot">·</span> {cart.count} шт.
            </span>
          </button>
        </div>
      </header>
      <main className="page-container">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-visual">
            {!heroFailed && (
              <img
                src={hero.url}
                alt="Горячая пицца с халяль-пепперони, сыром и базиликом"
                width={1200}
                height={800}
                fetchPriority="high"
                onError={() => setHeroFailed(true)}
              />
            )}
            <div className="hero-photo-badge">
              <Leaf size={17} />
              <span>
                Только халяль-
                <br />
                продукты
              </span>
            </div>
          </div>
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="live-dot" />
              Свежая. Горячая. Твоя.
            </div>
            <h1 id="hero-title">
              Горячая халяль-пицца из печи -<br />с пылу с жару
            </h1>
            <p>
              Готовим из свежих халяль-продуктов в Затоне. Выбирайте начинку, добавляйте опцию
              «Халапеньо» и отправляйте заказ сразу в WhatsApp или Telegram.
            </p>
            <a className="hero-button" href="#menu">
              Смотреть меню
              <ArrowDown size={18} />
            </a>
            <div className="hero-location">
              <MapPin size={18} />
              <span>
                ТК Заречный, ул. Ахметова, 326/1 (павильон 7-4)
                <br />
                <span className="hero-hours">Ежедневно 09:00-22:00</span>
              </span>
            </div>
          </div>
        </section>
        <div className="service-strip">
          <div>
            <Leaf />
            <span>
              <strong>100% Халяль</strong>
              <small>Тщательно выбираем продукты</small>
            </span>
          </div>
          <div>
            <Flame />
            <span>
              <strong>Из печи к вашему столу</strong>
              <small>Готовим после вашего заказа</small>
            </span>
          </div>
          <div>
            <ShoppingBag />
            <span>
              <strong>Рядом, в Затоне</strong>
              <small>Самовывоз и доставка</small>
            </span>
          </div>
          <div>
            <MessageCircle />
            <span>
              <strong>Заказ без лишних шагов</strong>
              <small>Через WhatsApp или Telegram</small>
            </span>
          </div>
        </div>
        <section id="menu" className="menu-section">
          <div className="section-heading">
            <div>
              <h2>Меню</h2>
              <p>Твоя любимая пицца и кое-что ещё</p>
            </div>
            <span className="menu-halal">
              <Check size={16} />
              Всё меню халяль
            </span>
          </div>
          <nav className="category-tabs" aria-label="Категории меню">
            {categories.map((c) => (
              <Link
                key={c.id}
                to="/"
                search={{ category: c.id === "all" ? undefined : c.id }}
                hash="menu"
                className={active === c.id ? "category-tab active" : "category-tab"}
                aria-current={active === c.id ? "page" : undefined}
              >
                {c.label}
                <span>{c.count}</span>
              </Link>
            ))}
          </nav>
          <div className="menu-note">
            <span>
              <Leaf size={17} />
              Любите поострее? Добавьте халапеньо к любой пицце.
            </span>
            <span>Цены уточняйте при заказе</span>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                items={cart.items}
                change={cart.change}
                ready={cart.ready}
                eager={index < 3}
              />
            ))}
          </div>
        </section>
        <section className="custom-banner">
          <div className="custom-icon">
            <Clock3 size={30} />
          </div>
          <div>
            <h2>К вашему празднику и не только</h2>
            <p>Торты, горячие лепешки и самса. Приготовим под заказ, детали обсудим лично.</p>
          </div>
          <Link className="secondary-button" to="/" search={{ category: "custom" }} hash="menu">
            Выбрать
            <ArrowUpRight size={17} />
          </Link>
        </section>
        <section id="contacts" className="contacts">
          <div className="section-heading">
            <div>
              <h2>Заглядывайте к нам</h2>
              <p>Мы рядом, в Затоне</p>
            </div>
            <span className="menu-halal">
              <MapPin size={16} />
              Уфа · Затон
            </span>
          </div>
          <div className="contact-grid">
            <div className="contact-details">
              <h3>Бро пицца Халяль</h3>
              <a className="contact-phone" href="tel:+79273317675">
                +7 (927) 331-76-75
                <Phone size={22} />
              </a>
              <div className="contact-row">
                <MapPin size={21} />
                <p>
                  г. Уфа, м-н Затон, ТК Заречный,
                  <br />
                  ул. Ахметова, 326/1, павильон 7-4
                </p>
              </div>
              <div className="contact-row">
                <Clock3 size={21} />
                <p>Ежедневно с 09:00 до 22:00</p>
              </div>
              <a
                className="primary-button"
                href="https://wa.me/79273317675"
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={19} />
                Написать в WhatsApp
                <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="location-panel">
              <MapPin size={35} strokeWidth={1.4} />
              <h3>ТК Заречный</h3>
              <p>
                ул. Ахметова, 326/1
                <br />
                Павильон 7-4
              </p>
              <div className="map-links">
                <a
                  href="https://2gis.ru/ufa/search/Ахметова%20326%2F1"
                  target="_blank"
                  rel="noreferrer"
                >
                  Открыть в 2ГИС
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="https://yandex.ru/maps/?text=Уфа%20Ахметова%20326%2F1"
                  target="_blank"
                  rel="noreferrer"
                >
                  Яндекс Карты
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="page-container">
          <span className="footer-brand">БРО ПИЦЦА ХАЛЯЛЬ</span>
          <span>С пылу с жару. Для своих.</span>
          <span>Уфа · Затон</span>
        </div>
      </footer>
      <CartDrawer
        open={cartOpen}
        onOpenChange={setCartOpen}
        items={cart.items}
        change={cart.change}
        storageError={cart.storageError}
        retrySave={cart.retrySave}
      />
    </>
  );
}
