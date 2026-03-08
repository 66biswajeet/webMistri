export interface Project {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
}

export const PROJECTS: Project[] = [
  {
    id: "lal-sweets",
    imageSrc: "/assets/projects/lal-sweets.jpg",
    imageAlt: "Lal Sweets Ecom Website",
    title: "Lal Sweets Ecom Website",
    description:
      "Modern sweets store with responsive design for smooth shopping.",
  },
  {
    id: "kirtilals",
    imageSrc: "/assets/projects/kirtilals.jpg",
    imageAlt: "Kirtilals Luxury Website",
    title: "Kirtilals : Luxury Website",
    description:
      "Premium diamond-jewellery store with elegant UX for luxury buyers.",
  },
  {
    id: "tradescribe",
    imageSrc: "/assets/projects/tradescribe.jpg",
    imageAlt: "Tradescribe Trading Platform",
    title: "Tradescribe: Trading Platform",
    description:
      "Built a sleek journaling platform for tracking trades with AI-backed analytics.",
  },
  {
    id: "murzban",
    imageSrc: "/assets/projects/murzban.jpg",
    imageAlt: "Murzban Clothing Luxury",
    title: "Murzban: Clothing Luxury",
    description:
      "Modern online store for curated men's & women's designer fashion.",
  },
  {
    id: "greenfeels",
    imageSrc: "/assets/projects/greenfeels.jpg",
    imageAlt: "Greenfeels Sustainable Ecom",
    title: "Greenfeels: Sustainable Ecom",
    description:
      "Curated eco-friendly essentials in a clean responsive design for conscious shoppers.",
  },
  {
    id: "momentz",
    imageSrc: "/assets/projects/momentz.jpg",
    imageAlt: "Momentz",
    title: "Momentz",
    description:
      "Curated luxury gifts and premium home décor in a sleek online storefront.",
  },
];
