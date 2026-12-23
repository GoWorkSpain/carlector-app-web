// The cards shown on the home page: real cards of the app's catalogue, with its data on 23 December 2026.
// Their art is in src/assets/img/cars: <slug>.webp (720 px), <slug>-s.webp (400 px), <slug>-o.webp
// (outline) and <slug>-f.webp (filled outline).
export const CARDS = [
  {slug: "porsche-911-gt3-rs-991-2", brand: "Porsche", name: "Porsche 911 GT3 RS (991.2)", short: "911 (991.2)", variant: "GT3 RS", category: {es: "Deportivo", en: "Sports car"}, rarity: "iconico", from: 2018, to: 2019, hp: 520, zero: 3.2, top: 312, cc: 3996, layout: "FLAT", cylinders: 6, aspiration: "NATURALLY_ASPIRATED", torque: 470, weight: 1430, gearbox: "DUAL_CLUTCH", drive: "RWD"},
  {slug: "lamborghini-huracan-evo-spyder", brand: "Lamborghini", name: "Lamborghini Huracán EVO Spyder", short: "Huracán", variant: "EVO Spyder", category: {es: "Superdeportivo", en: "Supercar"}, rarity: "exotico", from: 2019, to: 2025, hp: 640, zero: 3.1, top: 325, cc: 5204, layout: "V", cylinders: 10, aspiration: "NATURALLY_ASPIRATED", torque: 600, weight: 1542, gearbox: "DUAL_CLUTCH", drive: "AWD"},
  {slug: "mazda-mx-5-nd", brand: "Mazda", name: "Mazda MX-5 (ND)", short: "MX-5 (ND)", variant: "", category: {es: "Deportivo", en: "Sports car"}, rarity: "interesante", from: 2015, to: null, hp: 184, zero: 6.5, top: 219, cc: 1998, layout: "INLINE", cylinders: 4, aspiration: "NATURALLY_ASPIRATED", torque: 205, weight: 1041, gearbox: "MANUAL", drive: "RWD"},
  {slug: "audi-rs6-avant-c8", brand: "Audi", name: "Audi RS6 Avant (C8)", short: "RS6 (C8)", variant: "Avant", category: {es: "Familiar deportivo", en: "Sports wagon"}, rarity: "especial", from: 2019, to: 2025, hp: 600, zero: 3.6, top: 250, cc: 3996, layout: "V", cylinders: 8, aspiration: "TURBOCHARGED", torque: 800, weight: 2100, gearbox: "AUTOMATIC", drive: "AWD"},
  {slug: "mercedes-benz-280-sl-w113", brand: "Mercedes-Benz", name: "Mercedes-Benz 280 SL Pagoda (W113)", short: "280 SL (W113)", variant: "", category: {es: "Deportivo", en: "Sports car"}, rarity: "clasico", from: 1967, to: 1971, hp: 170, zero: 9, top: 200, cc: 2778, layout: "INLINE", cylinders: 6, aspiration: "NATURALLY_ASPIRATED", torque: 240, weight: 1360, gearbox: "MANUAL", drive: "RWD"},
  {slug: "porsche-911-turbo-3-0-930", brand: "Porsche", name: "Porsche 911 Turbo 3.0 (930)", short: "911 (930)", variant: "Turbo 3.0", category: {es: "Deportivo", en: "Sports car"}, rarity: "iconico", from: 1975, to: 1977, hp: 260, zero: 5.5, top: 250, cc: 2994, layout: "FLAT", cylinders: 6, aspiration: "TURBOCHARGED", torque: 343, weight: 1140, gearbox: "MANUAL", drive: "RWD"},
  {slug: "volkswagen-golf-gti-mk7", brand: "Volkswagen", name: "Volkswagen Golf GTI (Mk7)", short: "Golf (Mk7)", variant: "GTI", category: {es: "Deportivo", en: "Sports car"}, rarity: "interesante", from: 2013, to: 2019, hp: 220, zero: 6.5, top: 246, cc: 1984, layout: "INLINE", cylinders: 4, aspiration: "TURBOCHARGED", torque: 350, weight: 1351, gearbox: "MANUAL", drive: "FWD"},
  {slug: "ferrari-296-gtb", brand: "Ferrari", name: "Ferrari 296 GTB", short: "296 GTB", variant: "", category: {es: "Superdeportivo", en: "Supercar"}, rarity: "exotico", from: 2021, to: 2025, hp: 830, zero: 2.9, top: 330, cc: 2992, layout: "V", cylinders: 6, aspiration: "HYBRID", torque: 740, weight: 1470, gearbox: "DUAL_CLUTCH", drive: "RWD"},
  {slug: "toyota-gr86-zn8", brand: "Toyota", name: "Toyota GR86 (ZN8)", short: "GR86 (ZN8)", variant: "", category: {es: "Coupé", en: "Coupe"}, rarity: "especial", from: 2021, to: null, hp: 234, zero: 6.3, top: 226, cc: 2387, layout: "FLAT", cylinders: 4, aspiration: "NATURALLY_ASPIRATED", torque: 250, weight: 1276, gearbox: "MANUAL", drive: "RWD"},
  {slug: "jaguar-e-type-roadster-s1", brand: "Jaguar", name: "Jaguar E-Type Roadster (S1)", short: "E-Type (S1)", variant: "Roadster", category: {es: "Deportivo", en: "Sports car"}, rarity: "iconico", from: 1961, to: 1968, hp: 269, zero: 7.3, top: 241, cc: 3781, layout: "INLINE", cylinders: 6, aspiration: "NATURALLY_ASPIRATED", torque: 353, weight: 1219, gearbox: "MANUAL", drive: "RWD"},
  {slug: "mercedes-benz-g-63-brabus-w463a", brand: "Mercedes-Benz", name: "Mercedes-AMG G 63 Brabus (W463A)", short: "G 63 (W463A)", variant: "Brabus", category: {es: "Todoterreno", en: "Off-road"}, rarity: "exotico", from: 2018, to: null, hp: 800, zero: 4.1, top: 240, cc: 3982, layout: "V", cylinders: 8, aspiration: "TURBOCHARGED", torque: 1000, weight: 2485, gearbox: "AUTOMATIC", drive: "AWD"},
  {slug: "mclaren-675lt", brand: "McLaren", name: "McLaren 675LT", short: "675LT", variant: "", category: {es: "Superdeportivo", en: "Supercar"}, rarity: "exotico", from: 2015, to: 2016, hp: 675, zero: 2.9, top: 330, cc: 3799, layout: "V", cylinders: 8, aspiration: "TURBOCHARGED", torque: 700, weight: 1328, gearbox: "DUAL_CLUTCH", drive: "RWD"},
];

/** The seven rarities in the app's order. "rank" sets how many sparks a new card throws. */
export const RARITIES = [
  { slug: "interesante", rank: 1, points: 10, icon: "shapes", card: "mazda-mx-5-nd" },
  { slug: "especial", rank: 2, points: 20, icon: "target", card: "audi-rs6-avant-c8" },
  { slug: "exotico", rank: 3, points: 40, icon: "flame", card: "lamborghini-huracan-evo-spyder" },
  { slug: "clasico", rank: 4, points: 40, icon: "shapes", card: "mercedes-benz-280-sl-w113" },
  { slug: "iconico", rank: 5, points: 80, icon: "gem", card: "porsche-911-turbo-3-0-930" },
  // Nobody has found one of these yet, so they are shown locked, as the app does.
  { slug: "legendario", rank: 6, points: 200, icon: "gem", locked: { brand: "Ferrari", year: 1987 } },
  { slug: "unico", rank: 7, points: 200, icon: "gem", locked: { brand: "Bugatti", year: 2021 } },
];
