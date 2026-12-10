// SoftX's own products: the home page's "Our Products" stack and the /portfolio page
// both read this list, so a product is added or edited in one place. Each product's
// long-form story lives in data/case-studies.ts under the same slug.

export type ProductKind = 'mobile' | 'web' | 'ai' | 'health';

// What the visitor's link opens: the running product, or a demo instance of it.
export type ProductStatus = 'live' | 'demo';

export interface Product {
  title: string;
  description: string;
  image: string;
  domain: string;
  liveUrl: string;
  tags: string[];
  caseStudySlug: string;
  // The /portfolio filters. Only what the case study states: "mobile" means a shipped
  // React Native / Expo app, "ai" an AI feature at the product's core.
  kinds: ProductKind[];
  status: ProductStatus;
}

export const productKinds: { id: ProductKind; label: string }[] = [
  { id: 'mobile', label: 'Mobile' },
  { id: 'web', label: 'Web' },
  { id: 'ai', label: 'AI' },
  { id: 'health', label: 'Health' },
];

export const products: Product[] = [
  {
    title: 'PlayMate',
    description: 'A social app to organize pickup sports games and find players nearby — realtime geospatial matchmaking across iOS, Android and web.',
    image: '/media/products/playmate.webp',
    domain: 'playmate.now',
    liveUrl: 'https://playmate.now',
    tags: ['React Native', 'Supabase', 'PostGIS'],
    caseStudySlug: 'playmate',
    kinds: ['mobile', 'web'],
    status: 'live',
  },
  {
    title: 'Suwa Care',
    description: 'A telemedicine platform for doctor booking and in-app video consultations, built on Spring Boot with LiveKit video.',
    image: '/media/products/suwa-care.webp',
    domain: 'suwa.care',
    liveUrl: 'https://dev.suwa.care',
    tags: ['Spring Boot', 'LiveKit', 'Telemedicine'],
    caseStudySlug: 'suwa-care',
    kinds: ['health', 'mobile', 'web'],
    status: 'live',
  },
  {
    title: 'Mentyb',
    description: 'A mental health platform pairing clients with licensed professionals — scheduling, secure video sessions, mood tracking and shared treatment plans.',
    image: '/media/products/mentyb.webp',
    domain: 'mentyb-demo.softx.world',
    liveUrl: 'https://mentyb-demo.softx.world',
    tags: ['React 19', 'Appwrite', 'LiveKit'],
    caseStudySlug: 'mentyb',
    kinds: ['health', 'mobile', 'web'],
    status: 'demo',
  },
  {
    title: 'Ideanote',
    description: 'An AI note-taking app that summarizes notes and clusters them by meaning into a visual note network, with smart reminders.',
    image: '/media/products/ideanote.webp',
    domain: 'ideanote.space',
    liveUrl: 'https://ideanote-demo.softx.world',
    tags: ['Next.js', 'Convex', 'AI Clustering'],
    caseStudySlug: 'ideanote',
    kinds: ['ai', 'web'],
    status: 'demo',
  },
  {
    title: 'Sri Lanka Wildlife Guide',
    description: 'A biodiversity species directory for Sri Lanka with community photo uploads, powered by a FastAPI backend.',
    image: '/media/products/wildlife.webp',
    domain: 'wildlife-demo.softx.world',
    liveUrl: 'https://wildlife-demo.softx.world',
    tags: ['FastAPI', 'Python', 'Biodiversity'],
    caseStudySlug: 'sri-lanka-wildlife-guide',
    kinds: ['web'],
    status: 'demo',
  },
  {
    title: 'PropertyWeb',
    description: 'A real-estate marketplace with listing search, saved properties, an agent directory and multi-role accounts, built with React and Supabase.',
    image: '/media/products/propertyweb.webp',
    domain: 'propertyweb.online',
    liveUrl: 'https://propertyweb.online',
    tags: ['React', 'Vite', 'Supabase'],
    caseStudySlug: 'propertyweb',
    kinds: ['web'],
    status: 'live',
  },
  {
    title: 'Locked',
    description: 'A direct-to-consumer apparel store using AI-generated product photography, built with Next.js and a Neo4j graph database.',
    image: '/media/products/locked.webp',
    domain: 'locked-demo.softx.world',
    liveUrl: 'https://locked-demo.softx.world',
    tags: ['Next.js', 'Neo4j', 'E-Commerce'],
    caseStudySlug: 'locked',
    kinds: ['ai', 'web'],
    status: 'demo',
  },
];
