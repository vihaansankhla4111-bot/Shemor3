export const BRAND_NAME = "Sheमोर";
export const WHATSAPP_NUMBER = "918306227590";
export const INSTAGRAM_HANDLE = "shemor._";
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_HANDLE}`;
export const ADDRESS = "SheMor, Mangal Bhawan Complex, Haat Rd, near bal Mandir School, Bhimganj Mandi, Kota, Rajasthan 324001";
export const SINCE_YEAR = "2025";
export const CUSTOMER_COUNT = "1K+";

export const HERO_SLIDES = [
  {
    id: 1,
    title: "BRIDAL MASTERPIECE",
    tagline: "ROYAL HERITAGE IN EVERY STITCH",
    description: "HANDCRAFTED ZARDOSI WORK\nPREMIUM SILK LEHENGA\nANTIQUE CRIMSON & GOLD",
    image: "https://storage.googleapis.com/static.aistudio.google.com/content/file-1-1.png",
    leftBg: "#1a0f0f", // Deep Maroon
    rightBg: "#2d1b1b",
    accent: "#C5A059"
  },
  {
    id: 2,
    title: "MAJESTIC VELVET",
    tagline: "ETHEREAL BEAUTY REDEFINED",
    description: "ROYAL PEACOCK EMBROIDERY\nDEEP MIDNIGHT BLUE\nSHEER NET VEIL",
    image: "https://storage.googleapis.com/static.aistudio.google.com/content/file-1-0.png",
    leftBg: "#001a33", // Deep Navy
    rightBg: "#002b4d",
    accent: "#C5A059"
  },
  {
    id: 3,
    title: "EMERALD GRACE",
    tagline: "GEN Z ROYAL AESTHETIC",
    description: "MODERN CORD SETS\nLUXURY COTTON BLEND\nVIBRANT PEACOCK GREEN",
    image: "https://picsum.photos/seed/fashion-model-peacock/800/1200",
    leftBg: "#062b1d", // Deep Emerald
    rightBg: "#0a402b",
    accent: "#C5A059"
  }
];

export const COLLECTIONS = [
  {
    id: "ready-made-suits",
    title: "Ready Made Suits",
    image: "https://picsum.photos/seed/suit-1/800/1000",
    description: "Elegant ready-to-wear suits for every occasion."
  },
  {
    id: "cotton-cord-sets",
    title: "Cotton Cord Sets",
    image: "https://picsum.photos/seed/cord-1/800/1000",
    description: "Chic and comfortable cotton cord sets for modern grace."
  },
  {
    id: "bridal",
    title: "Bridal Lehengas",
    image: "https://picsum.photos/seed/bridal/800/1000",
    description: "Royal ensembles for your most special day."
  },
  {
    id: "party",
    title: "Party Wear",
    image: "https://picsum.photos/seed/party/800/1000",
    description: "Elegant designs for evening celebrations."
  },
  {
    id: "sarees",
    title: "Designer Sarees",
    image: "https://picsum.photos/seed/saree/800/1000",
    description: "Timeless drapes with a modern touch."
  }
];

export const PRODUCTS = Array.from({ length: 15 }, (_, i) => {
  const id = i + 1;
  const categories = ["Bridal", "Party Wear", "Cotton Cord Sets", "Ready Made Suits", "Designer Sarees"];
  return {
    id: `product${id}`,
    name: `Product ${id}`,
    category: categories[i % categories.length],
    description: `Exquisite ${categories[i % categories.length]} piece from our latest collection. Handcrafted with precision and elegance.`,
    images: [
      `product${id}o1`,
      `product${id}o2`,
      `product${id}o3`
    ],
    mainImage: `product${id}`
  };
});

export const REELS = [
  { id: "DUxU1ojEjKl", cover: "https://www.instagram.com/p/DUxU1ojEjKl/media/?size=l" },
  { id: "DUskpb1kjth", cover: "https://www.instagram.com/p/DUskpb1kjth/media/?size=l" },
  { id: "DUnYP71km_3", cover: "https://www.instagram.com/p/DUnYP71km_3/media/?size=l" },
  { id: "DUTIhNYEo44", cover: "https://www.instagram.com/p/DUTIhNYEo44/media/?size=l" },
  { id: "DSsBs2igqww", cover: "https://www.instagram.com/p/DSsBs2igqww/media/?size=l" },
  { id: "DSPXPl0iRzf", cover: "https://www.instagram.com/p/DSPXPl0iRzf/media/?size=l" },
  { id: "DR9fgNakoJ_", cover: "https://www.instagram.com/p/DR9fgNakoJ_/media/?size=l" },
  { id: "C_x9_x_x_x1", cover: "https://picsum.photos/seed/shemor1/400/600" },
  { id: "C_x9_x_x_x2", cover: "https://picsum.photos/seed/shemor2/400/600" },
  { id: "C_x9_x_x_x3", cover: "https://picsum.photos/seed/shemor3/400/600" }
];

export const IN_STORE_SERVICES = [
  {
    title: "In-Store Rental",
    desc: "Visit our boutique to try on your favorite outfits and rent them instantly for your event.",
    icon: "Store"
  },
  {
    title: "Custom Fitting",
    desc: "Our in-house tailors ensure every rental or purchase fits you perfectly.",
    icon: "Scissors"
  },
  {
    title: "Bridal Consultation",
    desc: "Get a private session with our stylists to find your dream bridal look.",
    icon: "Gem"
  }
];

export const FAQS = [
  {
    question: "How does the rental process work?",
    answer: "You can select an outfit, check availability on WhatsApp, and book it for your event. We handle the cleaning and maintenance."
  },
  {
    question: "Do you provide alterations?",
    answer: "Yes, we provide minor alterations to ensure the outfit fits you perfectly for your special occasion."
  },
  {
    question: "What is the security deposit?",
    answer: "A refundable security deposit is required for all rentals, which is returned once the outfit is received back in good condition."
  },
  {
    question: "Can I buy the outfits instead of renting?",
    answer: "Yes, many of our designer pieces are available for both rent and sale. Please enquire on WhatsApp for specific pricing."
  }
];

export const FEATURES = [
  { title: "Premium Quality", icon: "Crown" },
  { title: "Affordable Rental", icon: "Tag" },
  { title: "Personalized Styling", icon: "Sparkles" },
  { title: "Latest Designs", icon: "TrendingUp" },
  { title: "Hygienic Outfits", icon: "ShieldCheck" }
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    text: "The lehenga I rented for my brother's wedding was absolutely stunning. Everyone asked where I got it from!",
    rating: 5
  },
  {
    name: "Anjali Gupta",
    text: "Sheमोर has the best collection in Kota. The fitting was perfect and the service was very professional.",
    rating: 5
  },
  {
    name: "Megha Singh",
    text: "Loved the variety of sarees. The rental process is so easy and affordable. Highly recommended!",
    rating: 5
  }
];

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
