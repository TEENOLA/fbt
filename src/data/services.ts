export const services = [
  "Small Chops",
  "Nigerian Meals",
  "Grills",
  "Rice Dishes",
  "Seafood",
  "Event Catering",
  "Birthday Catering",
  "Corporate Catering",
  "Outdoor Catering",
  "Food Delivery",
  "Dine-in",
  "Takeout",
] as const;

export type Service = (typeof services)[number];

export const menuCategoryToService: Record<string, Service> = {
  "Small Chops": "Small Chops",
  Rice: "Rice Dishes",
  Grills: "Grills",
  Seafood: "Seafood",
  Drinks: "Dine-in",
  Desserts: "Dine-in",
};
