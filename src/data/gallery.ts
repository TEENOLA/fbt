export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  tall?: boolean;
}

export const galleryImages: GalleryImage[] = [
  {
    id: "g1",
    src: "/src/images/hero/small-chops-cups.jpg",
    alt: "Platter of Nigerian small chops with spring rolls and puff puff",
    tall: true,
  },
  {
    id: "g2",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=700&auto=format&fit=crop",
    alt: "Grilled suya skewers with pepper spice",
  },
  {
    id: "g3",
    src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=700&auto=format&fit=crop",
    alt: "Chef's recommendation turkey and jollof rice platter",
  },
  {
    id: "g4",
    src: "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=700&auto=format&fit=crop",
    alt: "Bowl of party jollof rice garnished with fried plantain",
    tall: true,
  },
  {
    id: "g5",
    src: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=700&auto=format&fit=crop",
    alt: "Grilled fish plated for a Nigerian dinner",
  },
  {
    id: "g6",
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=700&auto=format&fit=crop",
    alt: "Beautifully arranged catering spread for an event",
  },
  {
    id: "g7",
    src: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=700&auto=format&fit=crop",
    alt: "Peppered snails in spicy sauce",
    tall: true,
  },
  {
    id: "g8",
    src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=700&auto=format&fit=crop",
    alt: "Suya platter with spiced groundnut powder",
  },
  {
    id: "g9",
    src: "https://images.unsplash.com/photo-1567337710282-00832b415979?q=80&w=700&auto=format&fit=crop",
    alt: "Ofada rice with ayamase pepper sauce",
  },
];
