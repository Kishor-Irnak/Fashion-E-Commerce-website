import { Product, Category, Review, Order } from "./types";

export const CATEGORIES: Category[] = [
  {
    id: "c001",
    name: "Women",
    slug: "women",
    image:
      "https://images.unsplash.com/photo-1618244972963-dbee1a7edc95?q=80&w=800&auto=format&fit=crop",
    description: "Elegant styles for the modern woman.",
  },
  {
    id: "c002",
    name: "Men",
    slug: "men",
    image:
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800&auto=format&fit=crop",
    description: "Elevated essentials and streetwear.",
  },
  {
    id: "c003",
    name: "Accessories",
    slug: "accessories",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop",
    description: "The perfect finishing touches.",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "p001",
    slug: "oversized-linen-shirt",
    title: "Oversized Linen Shirt",
    price: 6500,
    category: "Women",
    subcategory: "Tops",
    images: [
      "https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1589310243389-96a5483213a8?q=80&w=800&auto=format&fit=crop",
    ],
    colors: ["Beige", "White", "Olive"],
    sizes: ["XS", "S", "M", "L"],
    rating: 4.8,
    ratingCount: 42,
    description:
      "Breathable, lightweight linen shirt designed for effortless style. Features a relaxed fit and mother-of-pearl buttons.",
    tags: ["new", "summer"],
    inStock: true,
    isFeatured: true,
    season: "Summer",
  },
  {
    id: "p002",
    slug: "structured-wool-coat",
    title: "Structured Wool Coat",
    price: 18500,
    category: "Women",
    subcategory: "Outerwear",
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
    ],
    colors: ["Camel", "Black"],
    sizes: ["S", "M", "L"],
    rating: 4.9,
    ratingCount: 85,
    description:
      "A timeless wool coat with a modern silhouette. Fully lined for warmth and comfort during the colder months.",
    tags: ["bestseller", "winter"],
    inStock: true,
    isFeatured: true,
    season: "Winter",
  },
  {
    id: "p003",
    slug: "classic-leather-sneakers",
    title: "Classic Leather Sneakers",
    price: 8900,
    category: "Men",
    subcategory: "Footwear",
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=800&auto=format&fit=crop",
    ],
    colors: ["White", "Navy"],
    sizes: ["8", "9", "10", "11", "12"],
    rating: 4.6,
    ratingCount: 120,
    description:
      "Minimalist leather sneakers handcrafted for durability and all-day comfort. The perfect everyday shoe.",
    tags: ["essentials"],
    inStock: true,
    isFeatured: false,
    season: "All",
  },
  {
    id: "p004",
    slug: "knit-cardigan",
    title: "Chunky Knit Cardigan",
    price: 7200,
    category: "Women",
    subcategory: "Knitwear",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop",
    ],
    colors: ["Cream", "Grey"],
    sizes: ["S", "M", "L"],
    rating: 4.7,
    ratingCount: 30,
    description: "Cozy oversized cardigan made from a soft wool blend.",
    tags: ["winter"],
    inStock: true,
    isFeatured: true,
    season: "Winter",
  },
  {
    id: "p005",
    slug: "slim-fit-chinos",
    title: "Slim Fit Chinos",
    price: 4800,
    category: "Men",
    subcategory: "Bottoms",
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop",
    ],
    colors: ["Khaki", "Navy", "Olive"],
    sizes: ["30", "32", "34", "36"],
    rating: 4.4,
    ratingCount: 56,
    description:
      "Versatile chinos with a tailored fit. Made from organic cotton stretch fabric.",
    tags: ["essentials"],
    inStock: true,
    isFeatured: false,
    season: "All",
  },
  {
    id: "p006",
    slug: "leather-tote",
    title: "Everyday Leather Tote",
    price: 12500,
    category: "Accessories",
    subcategory: "Bags",
    images: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=800&auto=format&fit=crop",
    ],
    colors: ["Brown", "Black"],
    sizes: ["One Size"],
    rating: 5.0,
    ratingCount: 12,
    description:
      "Spacious leather tote bag with interior pockets for organization. Fits a 15-inch laptop.",
    tags: ["bestseller"],
    inStock: true,
    isFeatured: true,
    season: "All",
  },
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: "r001",
    productId: "p001",
    userName: "Sarah M.",
    rating: 5,
    title: "Perfect summer staple",
    comment: "The linen quality is amazing. It drapes beautifully.",
    createdAt: "2023-06-15",
  },
  {
    id: "r002",
    productId: "p002",
    userName: "Jessica K.",
    rating: 5,
    title: "Worth the investment",
    comment: "This coat is so warm and stylish. I get compliments everywhere.",
    createdAt: "2023-11-20",
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: "o001",
    orderNumber: "FV-32910",
    status: "Delivered",
    date: "2025-05-15",
    total: 18500,
    items: [
      {
        productId: "p002",
        title: "Structured Wool Coat",
        quantity: 1,
        price: 18500,
      },
    ],
  },
  {
    id: "o002",
    orderNumber: "FV-33002",
    status: "Processing",
    date: "2025-06-01",
    total: 6500,
    items: [
      {
        productId: "p001",
        title: "Oversized Linen Shirt",
        quantity: 1,
        price: 6500,
      },
    ],
  },
];
