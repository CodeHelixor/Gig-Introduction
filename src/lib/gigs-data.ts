export type Gig = {
  id: string;
  title: string;
  category: string;
  price: string;
  rating: number;
  reviews: number;
  seller: string;
  tag: string;
};

export const categories = [
  { slug: "design", label: "Design & Creative", count: 1240 },
  { slug: "dev", label: "Development & Tech", count: 980 },
  { slug: "writing", label: "Writing & Content", count: 760 },
  { slug: "marketing", label: "Marketing & SEO", count: 640 },
  { slug: "video", label: "Video & Animation", count: 520 },
  { slug: "music", label: "Music & Audio", count: 310 },
  { slug: "business", label: "Business & Finance", count: 450 },
  { slug: "lifestyle", label: "Lifestyle & Wellness", count: 280 },
];

export const featuredGigs: Gig[] = [
  {
    id: "1",
    title: "Modern logo & brand identity kit",
    category: "Design",
    price: "$45",
    rating: 4.9,
    reviews: 312,
    seller: "Maya K.",
    tag: "Bestseller",
  },
  {
    id: "2",
    title: "Full-stack web app in Next.js",
    category: "Development",
    price: "$320",
    rating: 5.0,
    reviews: 89,
    seller: "Alex R.",
    tag: "Pro",
  },
  {
    id: "3",
    title: "SEO blog articles — 10 posts",
    category: "Writing",
    price: "$120",
    rating: 4.8,
    reviews: 204,
    seller: "Jordan L.",
    tag: "Fast delivery",
  },
  {
    id: "4",
    title: "Social media ad creatives pack",
    category: "Marketing",
    price: "$75",
    rating: 4.7,
    reviews: 156,
    seller: "Sam T.",
    tag: "Trending",
  },
  {
    id: "5",
    title: "Explainer video — 60 seconds",
    category: "Video",
    price: "$180",
    rating: 4.9,
    reviews: 67,
    seller: "Nina P.",
    tag: "Top rated",
  },
  {
    id: "6",
    title: "Podcast intro & outro music",
    category: "Music",
    price: "$55",
    rating: 4.8,
    reviews: 98,
    seller: "Leo M.",
    tag: "New",
  },
];

export const allGigs: Gig[] = [
  ...featuredGigs,
  {
    id: "7",
    title: "Bookkeeping setup for freelancers",
    category: "Business",
    price: "$90",
    rating: 4.6,
    reviews: 44,
    seller: "Priya S.",
    tag: "Verified",
  },
  {
    id: "8",
    title: "UI/UX audit for mobile apps",
    category: "Design",
    price: "$150",
    rating: 4.9,
    reviews: 73,
    seller: "Chris W.",
    tag: "Pro",
  },
  {
    id: "9",
    title: "WordPress speed optimization",
    category: "Development",
    price: "$65",
    rating: 4.7,
    reviews: 121,
    seller: "Dana H.",
    tag: "Fast delivery",
  },
];

export const stats = [
  { label: "Active gigs", value: 12500, suffix: "+" },
  { label: "Freelancers", value: 8200, suffix: "+" },
  { label: "Categories", value: 48, suffix: "" },
  { label: "Countries", value: 90, suffix: "+" },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "Free",
    description: "Browse gigs and message sellers.",
    features: [
      "Unlimited browsing",
      "Save favorite gigs",
      "Basic support",
    ],
  },
  {
    name: "Pro",
    price: "$12",
    period: "/mo",
    description: "For active buyers who hire often.",
    features: [
      "Priority matching",
      "No platform fee on first 3 orders",
      "Dedicated support",
      "Early access to new gigs",
    ],
    highlighted: true,
  },
  {
    name: "Business",
    price: "$49",
    period: "/mo",
    description: "Teams hiring at scale.",
    features: [
      "Team workspace",
      "Bulk orders",
      "Invoice & contracts",
      "Account manager",
    ],
  },
];
