export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content?: string;
  image: string;
  category: string;
  date: string;
  author: string;
  authorRole: string;
  readingTime: string;
  featured?: boolean;
  summary: string[];
  relatedProductId?: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "The Truth About Aflatoxin in Milk: What Every Parent Should Know",
    excerpt: "Aflatoxin contamination is a hidden risk in many dairy supplies. Learn how we ensure our milk is 100% safe through rigorous daily testing...",
    image: "/featured_dairy_products_1778479813460.png",
    category: "Dairy Science",
    date: "May 11, 2026",
    author: "Dr. Sunita Sharma",
    authorRole: "Head of Quality Control",
    readingTime: "6 min read",
    featured: true,
    summary: [
      "Aflatoxin is a harmful toxin that can enter milk through contaminated cattle feed.",
      "Healthy Life conducts daily 12-parameter testing to ensure zero toxin levels.",
      "Choosing tested milk is critical for child health and developmental safety."
    ],
    relatedProductId: "pure-milk-gold"
  },
  {
    id: 2,
    title: "Why A2 Milk is the Best Choice for Your Family",
    excerpt: "Discover the nutritional benefits of A2 milk and why it's gaining popularity among health-conscious families...",
    image: "/featured_dairy_products_1778479813460.png",
    category: "Nutrition",
    date: "May 10, 2026",
    author: "Dr. Sunita Sharma",
    authorRole: "Head of Quality Control",
    readingTime: "4 min read",
    summary: [
      "A2 milk contains the A2 beta-casein protein, which is significantly easier to digest.",
      "Many 'lactose intolerant' individuals find they can enjoy A2 milk without issues.",
      "Naturally sourced from Indian cow breeds like Gir and Sahiwal."
    ]
  },
  {
    id: 3,
    title: "The Journey of Milk: From Our Farm to Your Doorstep",
    excerpt: "Take a behind-the-scenes look at our rigorous 3:30 AM routine that ensures you get the freshest milk every day...",
    image: "/healthy_life_hero_farm_1778479473339.png",
    category: "Farm Stories",
    date: "May 08, 2026",
    author: "Rajesh Gaikwad",
    authorRole: "Farm Manager",
    readingTime: "5 min read",
    summary: [
      "Our milk never leaves the cold chain, maintaining a strict 4°C from farm to home.",
      "The 3:30 AM milking ensures delivery within hours, preserving natural enzymes.",
      "Direct sourcing from Sinnar farmers ensures complete traceability."
    ]
  },
  {
    id: 4,
    title: "5 Delicious Recipes Using Pure Cow Ghee",
    excerpt: "Enhance the flavor and health quotient of your daily meals with these traditional recipes featuring our hand-churned ghee...",
    image: "/dairy_product_categories_1778479753047.png",
    category: "Recipes",
    date: "May 05, 2026",
    author: "Chef Anita",
    authorRole: "Culinary Expert",
    readingTime: "7 min read",
    summary: [
      "Our ghee is hand-churned using the traditional Bilona method.",
      "Rich in fat-soluble vitamins A, D, E, and K.",
      "Perfect for keto diets and improving overall nutrient absorption."
    ],
    relatedProductId: "vedic-ghee"
  },
  {
    id: 5,
    title: "Sustainable Farming: Beyond the Bottle",
    excerpt: "How Healthy Life ensures fair pricing for local farmers and supports rural sustainability in Nashik...",
    image: "/farm_family_legacy_1778479708102.png",
    category: "Sustainability",
    date: "May 02, 2026",
    author: "Siddharth Patil",
    authorRole: "Community Lead",
    readingTime: "5 min read",
    summary: [
      "We provide farmers with 20% higher than market rates to ensure fair living.",
      "Organic waste management on farms reduces the carbon footprint.",
      "Supporting rural women through dedicated milking and quality hubs."
    ]
  },
];
