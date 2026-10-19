export interface ServiceItem {
  id: string;
  name: string;
  category: string;
  price: string;
  duration: string;
  description: string;
  popular?: boolean;
}

export interface SalonInfo {
  name: string;
  tagline: string;
  established: string;
  address: string;
  phone: string;
  email: string;
  hours: {
    weekdays: string;
    sunday: string;
    monday: string;
  };
  stats: {
    satisfaction: string;
    artists: number;
    awards: number;
    years: number;
  };
}

export const SALON_INFO: SalonInfo = {
  name: "Aura Atelier",
  tagline: "Luxury Concept Beauty & Wellness Studio",
  established: "2024",
  address: "123 Atelier Square, Design District, New York, NY 10001",
  phone: "+1 (234) 567-8910",
  email: "concierge@aura-atelier.com",
  hours: {
    weekdays: "Tuesday – Saturday: 11:00 AM – 8:00 PM",
    sunday: "Sunday: 10:00 AM – 4:00 PM",
    monday: "Monday: Closed (Private Bookings Only)",
  },
  stats: {
    satisfaction: "98%",
    artists: 12,
    awards: 4,
    years: 15,
  },
};

export const SERVICES_CATALOG: ServiceItem[] = [
  // Hair Artistry
  {
    id: "hair-cut",
    name: "Couture Haircut & Style",
    category: "Hair Artistry",
    price: "$85+",
    duration: "60 mins",
    description: "Bespoke consultation, precision haircut, relaxing scalp massage, and luxury blowout.",
    popular: true,
  },
  {
    id: "hair-balayage",
    name: "Balayage Artistry & Gloss",
    category: "Hair Artistry",
    price: "$210+",
    duration: "180 mins",
    description: "Hand-painted sun-kissed dimension followed by a conditioning gloss treatment.",
    popular: true,
  },
  {
    id: "hair-silk-press",
    name: "Silk Press & Deep Treatment",
    category: "Hair Artistry",
    price: "$120+",
    duration: "90 mins",
    description: "Intense hydration therapy followed by ceramic silk press for sleek, glass-like shine.",
  },
  {
    id: "hair-global-color",
    name: "Global High-Fashion Color",
    category: "Hair Artistry",
    price: "$150+",
    duration: "120 mins",
    description: "Full head rich tint or transformative color using ammonia-free organic formulas.",
  },

  // Skin Rituals
  {
    id: "skin-radiance",
    name: "Signature Radiance Facial",
    category: "Skin Rituals",
    price: "$95",
    duration: "60 mins",
    description: "Double cleanse, enzymatic exfoliation, custom serum infusion, and lymphatic massage.",
    popular: true,
  },
  {
    id: "skin-microderm",
    name: "Diamond Microdermabrasion",
    category: "Skin Rituals",
    price: "$140",
    duration: "75 mins",
    description: "Gentle medical-grade diamond crystal peeling for texture refinement and glow.",
  },
  {
    id: "skin-hydraglow",
    name: "HydraGlow Oxygen Ritual",
    category: "Skin Rituals",
    price: "$180",
    duration: "90 mins",
    description: "Deep vortex hydration infused with hyaluronic acid, peptides, and pure oxygen therapy.",
    popular: true,
  },
  {
    id: "skin-peel",
    name: "Renewal Chemical Peel",
    category: "Skin Rituals",
    price: "$160",
    duration: "45 mins",
    description: "Targeted botanical acid resurfacing to banish hyperpigmentation and fine lines.",
  },

  // Nail Couture
  {
    id: "nail-gel",
    name: "Signature Gel Manicure",
    category: "Nail Couture",
    price: "$55",
    duration: "45 mins",
    description: "Cuticle care, nail architecture shaping, non-toxic long-wear gel polish, and hand scrub.",
  },
  {
    id: "nail-pedicure",
    name: "Luxury Pedicure Spa",
    category: "Nail Couture",
    price: "$75",
    duration: "60 mins",
    description: "Epsom salt soak, organic lavender exfoliation, hot towel wrap, and nail finish.",
    popular: true,
  },
  {
    id: "nail-acrylic",
    name: "Acrylic Sculpting & Extensions",
    category: "Nail Couture",
    price: "$110",
    duration: "90 mins",
    description: "Master sculptor custom extension forms tailored to your finger proportions.",
  },
  {
    id: "nail-art",
    name: "Advanced Nail Art",
    category: "Nail Couture",
    price: "$40+",
    duration: "30 mins",
    description: "Editorial chrome, minimalist line work, 3D accents, and luxury French variations.",
  },

  // Bridal & Spa Couture
  {
    id: "bridal-couture",
    name: "Bridal Couture Day Package",
    category: "Bridal & Spa Couture",
    price: "$350+",
    duration: "240 mins",
    description: "Complete bridal hair design, HD waterproof makeup, veil placement, and champagne reception.",
    popular: true,
  },
  {
    id: "spa-serenity",
    name: "Aura Spa Serenity Ritual",
    category: "Bridal & Spa Couture",
    price: "$195",
    duration: "100 mins",
    description: "Full body aromatic hot stone therapy, soothing scalp ritual, and herbal reflexology.",
  },
];

export const ARTISTS = [
  {
    name: "Camille Laurent",
    role: "Creative Director & Master Stylist",
    specialty: "Editorial Hair Architecture & Balayage",
    experience: "14+ Years (Paris / NYC)",
  },
  {
    name: "Elena Rostova",
    role: "Lead Dermatological Aesthetician",
    specialty: "HydraGlow Therapy & Clinical Peels",
    experience: "11+ Years (Zurich / NYC)",
  },
  {
    name: "Aria Thorne",
    role: "Bridal Couture Specialist",
    specialty: "High-Fashion Bridal Styling & Airbrush",
    experience: "9+ Years (Milan Fashion Week)",
  },
  {
    name: "Kai Nakamura",
    role: "Master Nail Artist",
    specialty: "Japanese Gel Sculpting & 3D Art",
    experience: "8+ Years (Tokyo / NYC)",
  },
];

export const FREQUENT_QUESTIONS = [
  {
    q: "How do I book an appointment?",
    a: "You can book directly using our instant 'Reserve Appointment' button or right here in this chat! Choose your service, preferred artist, date, and time.",
  },
  {
    q: "What is your cancellation policy?",
    a: "We appreciate at least 24 hours advance notice for cancellations or rescheduling without any cancellation fee.",
  },
  {
    q: "Do you offer bridal and group packages?",
    a: "Yes! We specialize in Bridal Couture packages that include bridal trials, hair, makeup, veil styling, and group champagne spa parties.",
  },
  {
    q: "What products do you use?",
    a: "We exclusively use cruelty-free, organic, and medical-grade luxury brands imported from France, Japan, and Switzerland.",
  },
  {
    q: "Where are you located and what are the hours?",
    a: "We are located at 123 Atelier Square, Design District, New York, NY 10001. Open Tuesday through Saturday 11am-8pm, Sunday 10am-4pm. Closed Monday.",
  },
];
