import type { CateringPackage } from "@/types";

export const cateringPackages: CateringPackage[] = [
  {
    id: "wedding",
    name: "Wedding Catering",
    startingPrice: "From ₦850,000",
    description: "Full-course menu, service staff and elegant table setup for your big day.",
    service: "Event Catering",
  },
  {
    id: "corporate",
    name: "Corporate Events",
    startingPrice: "From ₦300,000",
    description: "Boxed lunches, buffet setups or coffee breaks for meetings and launches.",
    service: "Corporate Catering",
  },
  {
    id: "birthday",
    name: "Birthday Parties",
    startingPrice: "From ₦150,000",
    description: "Small chops, grills and a themed dessert table guests will remember.",
    service: "Birthday Catering",
  },
  {
    id: "outdoor",
    name: "Outdoor Events",
    startingPrice: "From ₦400,000",
    description: "On-site grilling and live cooking stations for gardens and open venues.",
    service: "Outdoor Catering",
  },
  {
    id: "church",
    name: "Church Programs",
    startingPrice: "From ₦250,000",
    description: "Bulk trays and packed meals sized for large congregations.",
    service: "Event Catering",
  },
  {
    id: "private",
    name: "Private Parties",
    startingPrice: "From ₦120,000",
    description: "Intimate menus tailored to guest count, taste and dietary needs.",
    service: "Event Catering",
  },
];
