export type Dessert = {
  slug: string;
  name: string;
  ingredients?: string[];
  image?: string;
  featured?: boolean;
  new?: boolean;
  category: "Домашни класики" | "Десерти в чашка" | "Нови предложения";
  description: string;
};

export const desserts: Dessert[] = [
  {
    slug: "mlyako-s-oriz",
    name: "Мляко с ориз",
    image: "/images/desserts/milk-with-rice.png",
    ingredients: ["ориз", "прясно мляко", "захар", "ванилия", "канела"],
    category: "Домашни класики",
    description: "Ориз, прясно мляко, ванилия и канела.",
  },
  {
    slug: "makaroni-na-furna",
    name: "Макарони на фурна",
    image: "/images/desserts/macaroni.png",
    ingredients: ["макарони", "прясно мляко", "яйца", "захар", "сирене"],
    category: "Домашни класики",
    description: "Макарони, прясно мляко, яйца и сирене.",
  },
  {
    slug: "arabsko-revane",
    name: "Арабско реване",
    image: "/images/desserts/arabic-revane.png",
    ingredients: ["грис", "яйца", "захар", "кисело мляко", "сироп"],
    category: "Домашни класики",
    description: "Грис, яйца, кисело мляко и сироп.",
  },
  {
    slug: "biskvitena-torta",
    name: "Бисквитена торта",
    image: "/images/desserts/biskvitena.png",
    ingredients: [
      "бисквити",
      "прясно мляко",
      "масло",
      "захар",
      "ванилов крем",
      "какао",
    ],
    category: "Десерти в чашка",
    description: "Бисквити, ванилов крем, масло и какао.",
  },
  {
    slug: "cherveno-kadife",
    name: "Червено кадифе",
    ingredients: [
      "какаов блат",
      "крема сирене",
      "масло",
      "пудра захар",
      "ванилия",
    ],
    category: "Десерти в чашка",
    image: "/images/desserts/cherveno-kadife.png",
    featured: true,
    description: "Нежни пластове какаов блат и крема сирене.",
  },
  {
    slug: "medena-torta",
    name: "Медена торта",
    ingredients: ["медени блатове", "млечен крем", "заквасена сметана", "мед"],
    category: "Десерти в чашка",
    image: "/images/desserts/medena-torta.png",
    featured: true,
    description: "Медени блатове с нежен млечен крем.",
  },
  {
    slug: "orehova-torta",
    name: "Орехова торта",
    ingredients: ["орехови блатове", "млечен крем", "орехи", "масло", "захар"],
    category: "Десерти в чашка",
    image: "/images/desserts/orehova-torta.png",
    featured: true,
    description: "Орехови блатове с нежен млечен крем и хрупкави орехи.",
  },
  {
    slug: "cheesecake",
    name: "Чийзкейк",
    ingredients: [
      "бисквити",
      "масло",
      "крема сирене",
      "сметана",
      "захар",
      "плодова заливка",
    ],
    image: "/images/desserts/cheesecake.png",
    category: "Десерти в чашка",
    featured: true,
    description: "Бисквитена основа, крема сирене и свежа плодова заливка.",
  },
  {
    slug: "bounty",
    name: "Баунти",
    ingredients: [
      "кокосови стърготини",
      "прясно мляко",
      "захар",
      "масло",
      "шоколад",
    ],
    image: "/images/desserts/bounty.png",
    category: "Десерти в чашка",
    description: "Кокосови стърготини, прясно мляко и шоколад.",
  },
  {
    slug: "mars",
    name: "Марс",
    ingredients: ["шоколадов блат", "карамел", "млечен крем", "шоколад"],
    image: "/images/desserts/mars.png",
    category: "Десерти в чашка",
    description: "Шоколадов блат, карамел, млечен крем и шоколад.",
  },
  {
    slug: "snickers",
    name: "Сникърс",
    ingredients: ["шоколадов блат", "карамел", "фъстъци", "шоколадов крем"],
    image: "/images/desserts/snikers.png",
    category: "Десерти в чашка",
    description: "Шоколадов блат, карамел, фъстъци и шоколадов крем.",
  },
  {
    slug: "rafaelo",
    name: "Рафаело",
    ingredients: [
      "кокосови стърготини",
      "бял шоколад",
      "сметана",
      "бадеми",
      "ванилов крем",
    ],
    image: "/images/desserts/rafaelo.png",
    category: "Десерти в чашка",
    description: "Кокосови стърготини, бял шоколад, бадеми и ванилов крем.",
  },
  {
    slug: "ferero",
    name: "Фереро",
    ingredients: [
      "шоколадов крем",
      "лешници",
      "какаов блат",
      "шоколад",
      "вафлени кори",
    ],
    category: "Десерти в чашка",
    image: "/images/desserts/ferero.png",
    featured: true,
    description:
      "Шоколадов крем, ароматни лешници, какаов блат и хрупкави вафлени кори.",
  },
  {
    slug: "cheesecake-karamelena-yabalka",
    name: "Чийзкейк карамелена ябълка",
    image: "/images/desserts/caramel-apple.png",
    category: "Нови предложения",
    new: true,
    description: "Ново предложение в каталога.",
  },
  {
    slug: "malinovo-bounty",
    name: "Малиново баунти",
    image: "/images/desserts/raspberry-bounty.png",
    category: "Нови предложения",
    new: true,
    description: "Ново предложение в каталога.",
  },
  {
    slug: "shokoladova-cheresha",
    name: "Шоколадова череша",
    image: "/images/desserts/choko-cherry.png",
    category: "Нови предложения",
    new: true,
    description: "Ново предложение в каталога.",
  },
  {
    slug: "yabalkovo-tiramisu",
    name: "Ябълково тирамису",
    image: "/images/desserts/apple-tiramisu.png",
    category: "Нови предложения",
    new: true,
    description: "Ново предложение в каталога.",
  },
];

export const featured = ["ferero", "orehova-torta", "cheesecake"].map(
  (slug) => desserts.find((d) => d.slug === slug)!
);
