import vegetable from "@/assets/vegetable.asset.json";
import indian from "@/assets/indian.asset.json";
import spicy from "@/assets/spicy.asset.json";
import meat from "@/assets/meat.asset.json";
import mushroom from "@/assets/mushroom.asset.json";
import pepperoni from "@/assets/pepperoni.asset.json";
import hawaiian from "@/assets/hawaiian.asset.json";
import chicken from "@/assets/chicken.asset.json";
import margherita from "@/assets/margherita.asset.json";
import cheese from "@/assets/cheese.asset.json";
import shawarma from "@/assets/shawarma.asset.json";
import fries from "@/assets/fries.asset.json";
import nuggets from "@/assets/nuggets.asset.json";
import drinks from "@/assets/drinks.asset.json";
import cake from "@/assets/cake.asset.json";
import flatbread from "@/assets/flatbread.asset.json";
import samsa from "@/assets/samsa.asset.json";

// Enter real ruble prices here, for example pepperoni: 590. null means confirm with the restaurant.
export const CONFIG: {
  prices: Record<string, number | null>;
  telegramUsername: string;
  phone: string;
} = {
  prices: {
    vegetable: null,
    indian: null,
    spicy: null,
    meat: null,
    mushroom: null,
    pepperoni: null,
    hawaiian: null,
    chicken: null,
    margherita: null,
    cheese: null,
    shawarma: null,
    fries: null,
    nuggets: null,
    drinks: null,
    cake: null,
    flatbread: null,
    samsa: null,
  },
  telegramUsername: "",
  phone: "79273317675",
};
export interface Product {
  id: string;
  name: string;
  ingredients: string;
  category: "pizza" | "snacks" | "custom";
  image: string;
  badge?: string;
}
const base = "Томатный соус, фирменный соус, сыр моцарелла, ";
export const MENU: Product[] = [
  {
    id: "vegetable",
    name: "Овощная пицца",
    ingredients: base + "помидоры, болгарский перец, халапеньо (по желанию).",
    category: "pizza",
    image: vegetable.url,
  },
  {
    id: "indian",
    name: "Пицца Indian spicy",
    ingredients: base + "перец болгарский, помидоры, халапеньо.",
    category: "pizza",
    image: indian.url,
    badge: "Острая",
  },
  {
    id: "spicy",
    name: "Пицца Острая",
    ingredients: base + "болгарский перец, куриное филе, халапеньо.",
    category: "pizza",
    image: spicy.url,
    badge: "Острая",
  },
  {
    id: "meat",
    name: "Пицца Мясная конина/куриная",
    ingredients: base + "куриное филе, окорок конины, халапеньо (по желанию).",
    category: "pizza",
    image: meat.url,
    badge: "Хит",
  },
  {
    id: "mushroom",
    name: "Пицца с грибами",
    ingredients: base + "помидоры, грибы шампиньоны, халапеньо (по желанию).",
    category: "pizza",
    image: mushroom.url,
  },
  {
    id: "pepperoni",
    name: "Пицца Пепперони",
    ingredients: base + "колбаса пепперони (халяль), халапеньо (по желанию).",
    category: "pizza",
    image: pepperoni.url,
    badge: "Халяль",
  },
  {
    id: "hawaiian",
    name: "Пицца Гавайский вкус",
    ingredients: base + "куриное филе, ананас.",
    category: "pizza",
    image: hawaiian.url,
  },
  {
    id: "chicken",
    name: "Пицца мясная (куриная)",
    ingredients: base + "куриное филе, помидоры, халапеньо (по желанию).",
    category: "pizza",
    image: chicken.url,
  },
  {
    id: "margherita",
    name: "Пицца Маргарита",
    ingredients: base + "помидоры, халапеньо (по желанию).",
    category: "pizza",
    image: margherita.url,
  },
  {
    id: "cheese",
    name: "Пицца Сырная",
    ingredients: base + "сыр Чеддер, халапеньо (по желанию).",
    category: "pizza",
    image: cheese.url,
  },
  {
    id: "shawarma",
    name: "Шаурма (куриная)",
    ingredients: "Сочная куриная шаурма в лаваше (халяль).",
    category: "snacks",
    image: shawarma.url,
  },
  {
    id: "fries",
    name: "Картошка фри",
    ingredients: "Хрустящий золотистый картофель фри.",
    category: "snacks",
    image: fries.url,
  },
  {
    id: "nuggets",
    name: "Наггетсы",
    ingredients: "Куриные наггетсы в хрустящей панировке (халяль).",
    category: "snacks",
    image: nuggets.url,
  },
  {
    id: "drinks",
    name: "Напитки",
    ingredients: "Прохладительные напитки в ассортименте.",
    category: "snacks",
    image: drinks.url,
  },
  {
    id: "cake",
    name: "Торты на заказ",
    ingredients: "Домашние халяль-торты к вашему празднику (предзаказ).",
    category: "custom",
    image: cake.url,
    badge: "Под заказ",
  },
  {
    id: "flatbread",
    name: "Лепешки",
    ingredients: "Свежие горячие лепешки (под заказ).",
    category: "custom",
    image: flatbread.url,
    badge: "Под заказ",
  },
  {
    id: "samsa",
    name: "Самса",
    ingredients: "Сочная слоеная самса с мясом (халяль, под заказ).",
    category: "custom",
    image: samsa.url,
    badge: "Под заказ",
  },
];
export function priceLabel(id: string) {
  const price = CONFIG.prices[id];
  return price == null ? "Уточнить при заказе" : `${price.toLocaleString("ru-RU")} ₽`;
}
