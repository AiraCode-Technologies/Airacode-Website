// Products we have built and run ourselves. Everything here is real and live: no estimated
// figures, no client names, no quotes we have not received.

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: string;
  summary: string;
  problem: string;
  whatItDoes: string[];
  howWeBuiltIt: string[];
  facts: { label: string; value: string }[];
  servicesUsed: string[];
  stack: string[];
  liveUrl: string;
  liveLabel: string;
  image: string;
  imageAlt: string;
}

export const products: ProductItem[] = [
  {
    id: "sawari",
    slug: "sawari",
    name: "Sawari · Drive Hyderabad",
    tagline: "A free 3D driving simulator on real Hyderabad roads",
    category: "Education & simulation",
    summary:
      "Sawari lets anyone practise driving on five famous Hyderabad routes, rebuilt in 3D from real map data, right in the browser on a phone, tablet or computer. No download, no sign-up, free.",
    problem:
      "New drivers in Hyderabad meet the city's real roads for the first time in real traffic: flyovers, signals, U-turns at median openings, autos and two-wheelers everywhere. There was no safe, free way to get to know those roads first.",
    whatItDoes: [
      "Five real routes, including Tank Bund, Necklace Road, the Old City around Charminar and HITEC City over the Durgam Cheruvu cable bridge",
      "Drive a car, an SUV, a pickup truck or a motorbike, each with its own size, handling and driver's view",
      "Left-hand traffic with signals, AI traffic from none to dense, and pedestrians who use the footpaths and zebra crossings",
      "Turn-by-turn spoken directions and a debrief of every fault: speeding, red lights, missed indicators and more",
      "Morning, midday, evening and night, with headlights and street lamps after dark",
      "Plays on phones and tablets with an on-screen steering wheel and pedals",
    ],
    howWeBuiltIt: [
      "Built the city from OpenStreetMap: roads, flyovers, buildings, lakes and the railway, placed on real terrain heights",
      "Wrote the 3D world, driving physics and traffic AI in the browser with Three.js, tuned to run smoothly on phones",
      "Generated every route's data with our own build tools, checking every junction and footpath automatically",
      "Published a multilingual website in English, Hindi, Urdu and Telugu with a growing library of driving guides",
      "Hosted on Vercel, with feedback emails, analytics and automatic update prompts",
    ],
    facts: [
      { label: "Real routes", value: "5" },
      { label: "Vehicles", value: "4" },
      { label: "Languages", value: "4" },
    ],
    servicesUsed: ["ai-product-dev", "ai-website-dev", "data-engineering", "cloud-infrastructure"],
    stack: ["Three.js", "JavaScript", "OpenStreetMap", "Vite", "Python", "Vercel"],
    liveUrl: "https://sawari.airacode.online/",
    liveLabel: "Drive it now",
    image: "https://sawari.airacode.online/img/hero.webp",
    imageAlt: "A red car on a Hyderabad street in the Sawari driving simulator",
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
