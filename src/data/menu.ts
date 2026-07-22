import type { MenuItem } from "@/types";

export const menuItems: MenuItem[] = [
  {
    id: "small-chops-platter",
    name: "Small Chops Platter",
    category: "Small Chops",
    price: 6000,
    description:
      "Spring rolls, samosa, puff puff, chicken skewers & peppered gizzard.",
    spiceLevel: 2,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "puff-puff",
    name: "Puff Puff (12pcs)",
    category: "Small Chops",
    price: 2000,
    description: "Soft, golden, lightly sweetened fried dough balls.",
    spiceLevel: 0,
    image: "/src/images/hero/small-chops-cups.jpg",
  },
  {
    id: "spring-rolls",
    name: "Spring Rolls (6pcs)",
    category: "Small Chops",
    price: 2500,
    description:
      "Crisp pastry filled with spiced vegetables and shredded chicken.",
    spiceLevel: 1,
    image:
      "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "party-jollof",
    name: "Party Jollof Rice",
    category: "Rice",
    price: 3500,
    description: "Smoky party-style jollof with fried plantain on the side.",
    spiceLevel: 2,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "fried-rice",
    name: "Fried Rice",
    category: "Rice",
    price: 3500,
    description: "Mixed vegetable fried rice with liver and prawns.",
    spiceLevel: 1,
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "ofada-rice",
    name: "Ofada Rice & Sauce",
    category: "Rice",
    price: 4000,
    description: "Local ofada rice with our signature ayamase pepper sauce.",
    spiceLevel: 3,
    image:
      "https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "suya-platter",
    name: "Suya Platter",
    category: "Grills",
    price: 5000,
    description: "Skewered beef suya rolled in spiced groundnut powder.",
    spiceLevel: 3,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "grilled-turkey",
    name: "Grilled Turkey",
    category: "Grills",
    price: 6500,
    description: "Whole grilled turkey portion glazed in house pepper sauce.",
    spiceLevel: 2,
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "peppered-chicken",
    name: "Peppered Chicken",
    category: "Grills",
    price: 4500,
    description: "Grilled chicken tossed in fresh pepper and onion sauce.",
    spiceLevel: 2,
    image:
      "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "grilled-tilapia",
    name: "Grilled Tilapia Fish",
    category: "Seafood",
    price: 7000,
    description: "Whole grilled tilapia with pepper sauce and fresh salad.",
    spiceLevel: 2,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "peppered-snails",
    name: "Peppered Snails",
    category: "Seafood",
    price: 8000,
    description: "Tender snails simmered in a rich, spicy pepper sauce.",
    spiceLevel: 3,
    popular: true,
    image:
      "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "garlic-prawns",
    name: "Prawns in Garlic Sauce",
    category: "Seafood",
    price: 9000,
    description: "Jumbo prawns sautéed in butter, garlic and chilli.",
    spiceLevel: 1,
    image:
      "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?q=80&w=700&auto=format&fit=crop",
  },
  {
    id: "chapman",
    name: "Chapman",
    category: "Drinks",
    price: 1500,
    description: "House-blend Nigerian cocktail, fruity and refreshing.",
    spiceLevel: 0,
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=700&auto=format&fit=crop",
  },
];

export const menuCategories = [
  "All",
  "Small Chops",
  "Rice",
  "Grills",
  "Seafood",
  "Drinks",
  "Desserts",
] as const;

export const chefsPick = "Peppered Snails & Zobo";
