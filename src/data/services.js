export const services = [
  {
    id: 1,
    category: "car",
    name: "Basic Car Wash",
    price: 299,
    duration: "30 min",
    image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop",
    description: "Exterior wash with tire cleaning",
    features: ["Exterior Wash", "Tire Cleaning", "Window Cleaning"]
  },
  {
    id: 2,
    category: "car",
    name: "Premium Car Detail",
    price: 999,
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1489824904134-891ab64532f1?w=800&h=600&fit=crop",
    description: "Complete interior and exterior detailing",
    features: ["Exterior Wash", "Interior Vacuum", "Dashboard Polish", "Wax & Polish", "Upholstery Shampoo"]
  },
  {
    id: 3,
    category: "car",
    name: "Deep Clean Service",
    price: 1999,
    duration: "90 min",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad576?w=800&h=600&fit=crop",
    description: "Ultimate deep cleaning with engine bay wash",
    features: ["Full Exterior Detail", "Full Interior Detail", "Engine Bay Wash", "Underbody Clean", "Headlight Restoration"]
  },
  {
    id: 4,
    category: "bike",
    name: "Bike Quick Wash",
    price: 99,
    duration: "15 min",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    description: "Quick exterior wash for bikes",
    features: ["Exterior Wash", "Chain Clean", "Quick Polish"]
  },
  {
    id: 5,
    category: "bike",
    name: "Bike Premium Wash",
    price: 299,
    duration: "30 min",
    image: "https://images.unsplash.com/photo-1622046141208-abf2351b3cb2?w=800&h=600&fit=crop",
    description: "Complete bike cleaning and detailing",
    features: ["Deep Wash", "Chain Lubrication", "Polish", "Interior Seat Clean"]
  },
  {
    id: 6,
    category: "bike",
    name: "Bike Detailing Pro",
    price: 599,
    duration: "45 min",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    description: "Professional detailing with ceramic coating",
    features: ["Full Detail", "Chrome Polish", "Ceramic Coat", "Parts Cleaning"]
  }
];

export const packages = [
  {
    id: "basic",
    name: "Basic Wash",
    price: 299,
    duration: "30 min",
    features: [
      "Exterior Wash",
      "Tire Cleaning",
      "Window Cleaning"
    ],
    badge: "Most Popular"
  },
  {
    id: "standard",
    name: "Standard Clean",
    price: 599,
    duration: "45 min",
    features: [
      "Everything in Basic",
      "Interior Vacuum",
      "Dashboard Polish",
      "Door Panel Clean"
    ]
  },
  {
    id: "premium",
    name: "Premium Detail",
    price: 999,
    duration: "60 min",
    features: [
      "Everything in Standard",
      "Wax & Polish",
      "Upholstery Shampoo",
      "Air Freshener"
    ],
    badge: "Best Value"
  },
  {
    id: "deep",
    name: "Deep Clean",
    price: 1999,
    duration: "90 min",
    features: [
      "Everything in Premium",
      "Engine Bay Wash",
      "Underbody Clean",
      "Headlight Restoration",
      "Leather Conditioning"
    ],
    badge: "Premium"
  }
];

export const addons = [
  { id: "engine", name: "Engine Bay Cleaning", price: 300 },
  { id: "ceramic", name: "Ceramic Coating", price: 500 },
  { id: "odor", name: "Odor Removal", price: 200 },
  { id: "underbody", name: "Underbody Wash", price: 250 }
];