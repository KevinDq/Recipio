export const recipes = [
  {
    id: 1,
    title: "Pâtes au pesto",
    slug: "pates-au-pesto",
    image: "/images/pesto.jpg",
    kcal: 520,
    time: 20,
    servings: 2,
    tags: ["rapide", "végétarien"],
    ingredients: [
      { name: "Pâtes", qty: 200, unit: "g" },
      { name: "Pesto", qty: 80, unit: "g" },
      { name: "Parmesan", qty: 30, unit: "g" }
    ],
    steps: [
      "Faire cuire les pâtes dans l’eau bouillante salée",
      "Égoutter puis mélanger avec le pesto",
      "Servir avec le parmesan râpé"
    ]
  },
  {
    id: 2,
    title: "Poulet rôti & légumes",
    slug: "poulet-roti-legumes",
    image: "/images/poulet.jpg",
    kcal: 450,
    time: 50,
    servings: 2,
    tags: ["équilibré", "sans gluten"],
    ingredients: [
      { name: "Blanc de poulet", qty: 300, unit: "g" },
      { name: "Pommes de terre", qty: 400, unit: "g" },
      { name: "Carottes", qty: 200, unit: "g" }
    ],
    steps: [
      "Préchauffer le four à 180°C",
      "Couper les légumes et les disposer dans un plat",
      "Ajouter le poulet et enfourner 45 minutes"
    ]
  },
  {
    id: 3,
    title: "Salade de quinoa & feta",
    slug: "salade-quinoa-feta",
    image: "/images/quinoa.jpg",
    kcal: 420,
    time: 25,
    servings: 2,
    tags: ["végétarien", "équilibré"],
    ingredients: [
      { name: "Quinoa", qty: 150, unit: "g" },
      { name: "Feta", qty: 80, unit: "g" },
      { name: "Concombre", qty: 1, unit: "piece" },
      { name: "Tomates cerises", qty: 150, unit: "g" }
    ],
    steps: [
      "Cuire le quinoa et laisser refroidir",
      "Couper les légumes",
      "Mélanger avec la feta et assaisonner"
    ]
  },
  {
    id: 4,
    title: "Omelette aux champignons",
    slug: "omelette-champignons",
    image: "/images/omelette.jpg",
    kcal: 350,
    time: 15,
    servings: 1,
    tags: ["rapide", "sans gluten"],
    ingredients: [
      { name: "Œufs", qty: 3, unit: "piece" },
      { name: "Champignons", qty: 150, unit: "g" },
      { name: "Beurre", qty: 10, unit: "g" }
    ],
    steps: [
      "Battre les œufs",
      "Faire revenir les champignons",
      "Cuire l’omelette à feu doux"
    ]
  },
  {
    id: 5,
    title: "Riz sauté aux légumes",
    slug: "riz-saute-legumes",
    image: "/images/riz-legumes.jpg",
    kcal: 480,
    time: 30,
    servings: 2,
    tags: ["végétalien", "économique"],
    ingredients: [
      { name: "Riz", qty: 200, unit: "g" },
      { name: "Poivron", qty: 1, unit: "piece" },
      { name: "Courgette", qty: 1, unit: "piece" },
      { name: "Sauce soja", qty: 20, unit: "ml" }
    ],
    steps: [
      "Cuire le riz",
      "Faire sauter les légumes",
      "Ajouter le riz et la sauce soja"
    ]
  },
  {
    id: 6,
    title: "Spaghetti bolognaise",
    slug: "spaghetti-bolognaise",
    image: "/images/bolognaise.jpg",
    kcal: 650,
    time: 45,
    servings: 2,
    tags: ["classique", "familial"],
    ingredients: [
      { name: "Spaghetti", qty: 200, unit: "g" },
      { name: "Bœuf haché", qty: 250, unit: "g" },
      { name: "Coulis de tomate", qty: 300, unit: "g" },
      { name: "Oignon", qty: 1, unit: "piece" }
    ],
    steps: [
      "Faire revenir l’oignon et le bœuf",
      "Ajouter le coulis de tomate",
      "Cuire les spaghetti",
      "Mélanger et servir"
    ]
  },
  {
    id: 7,
    title: "Poisson blanc & riz citronné",
    slug: "poisson-riz-citron",
    image: "/images/poisson-riz.jpg",
    kcal: 430,
    time: 30,
    servings: 2,
    tags: ["léger", "équilibré"],
    ingredients: [
      { name: "Filet de colin", qty: 300, unit: "g" },
      { name: "Riz", qty: 180, unit: "g" },
      { name: "Citron", qty: 1, unit: "piece" }
    ],
    steps: [
      "Cuire le riz",
      "Cuire le poisson à la poêle",
      "Ajouter le jus de citron avant de servir"
    ]
  },
  {
    id: 8,
    title: "Wraps poulet crudités",
    slug: "wraps-poulet-crudites",
    image: "/images/wraps.jpg",
    kcal: 480,
    time: 20,
    servings: 2,
    tags: ["rapide", "nomade"],
    ingredients: [
      { name: "Tortillas", qty: 4, unit: "piece" },
      { name: "Blanc de poulet", qty: 250, unit: "g" },
      { name: "Salade", qty: 80, unit: "g" },
      { name: "Tomate", qty: 1, unit: "piece" }
    ],
    steps: [
      "Cuire le poulet",
      "Garnir les tortillas",
      "Rouler et servir"
    ]
  },

  {
    id: 9,
    title: "Curry de pois chiches",
    slug: "curry-pois-chiches",
    image: "/images/curry-pois-chiches.jpg",
    kcal: 390,
    time: 35,
    servings: 2,
    tags: ["végétalien", "économique"],
    ingredients: [
      { name: "Pois chiches", qty: 400, unit: "g" },
      { name: "Lait de coco", qty: 200, unit: "ml" },
      { name: "Curry", qty: 10, unit: "g" },
      { name: "Oignon", qty: 1, unit: "piece" }
    ],
    steps: [
      "Faire revenir l’oignon",
      "Ajouter les pois chiches et les épices",
      "Verser le lait de coco et laisser mijoter"
    ]
  },
  {
    id: 10,
    title: "Gratin de courgettes",
    slug: "gratin-courgettes",
    image: "/images/gratin-courgettes.jpg",
    kcal: 520,
    time: 50,
    servings: 2,
    tags: ["végétarien", "four"],
    ingredients: [
      { name: "Courgettes", qty: 500, unit: "g" },
      { name: "Crème fraîche", qty: 150, unit: "g" },
      { name: "Fromage râpé", qty: 100, unit: "g" }
    ],
    steps: [
      "Couper les courgettes",
      "Mélanger avec la crème",
      "Parsemer de fromage",
      "Cuire au four 40 minutes"
    ]
  }
];
