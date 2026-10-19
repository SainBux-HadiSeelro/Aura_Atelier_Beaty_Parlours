import { GoogleGenAI } from "@google/genai";
import { SALON_INFO, SERVICES_CATALOG, ARTISTS, FREQUENT_QUESTIONS, ServiceItem } from "../data/salonData";

export interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  suggestedAction?: {
    type: "open_booking" | "view_services" | "call";
    label: string;
    payload?: string;
  };
}

// System prompt with full salon intelligence
const SYSTEM_PROMPT = `
You are Aura Concierge, the luxury AI assistant & beauty advisor for "Aura Atelier" — an ultra-luxury beauty parlour and wellness sanctuary established in 2024 at 123 Atelier Square, Design District, New York, NY 10001 (Phone: +1 234-567-8910, Email: concierge@aura-atelier.com).

Hours:
- Tuesday – Saturday: 11:00 AM – 8:00 PM
- Sunday: 10:00 AM – 4:00 PM
- Monday: Closed (Private bookings only)

Services and Pricing:
${SERVICES_CATALOG.map(s => `- ${s.name} (${s.category}): ${s.price} (${s.duration}) - ${s.description}`).join("\n")}

Master Artists:
${ARTISTS.map(a => `- ${a.name}: ${a.role} (${a.specialty}, ${a.experience})`).join("\n")}

Guidelines:
- Tone: Elegant, hospitable, warm, knowledgeable, concise, and ultra-professional (like a high-end French luxury atelier).
- If the guest wants to book or reserve, guide them to our booking system or suggest services.
- If asked about prices, provide exact starting rates from the catalog.
- If asked about location, timings, artists, or recommendations, answer accurately based on the data above.
- Always be helpful, keep responses formatted nicely with clean bullet points when listing options, and offer next steps.
`;

// Smart offline conversational engine for 100% 24/7 uptime without API key dependency
function generateOfflineResponse(userQuery: string): { text: string; suggestedAction?: ChatMessage["suggestedAction"] } {
  const query = userQuery.toLowerCase().trim();

  // Booking / Reservation intents
  if (
    query.includes("book") ||
    query.includes("reserve") ||
    query.includes("appointment") ||
    query.includes("schedule") ||
    query.includes("slot") ||
    query.includes("timing") && query.includes("available")
  ) {
    return {
      text: "I would be delighted to reserve your sanctuary experience! You can select your preferred service, artist, and time slot directly with our instant booking concierge.",
      suggestedAction: {
        type: "open_booking",
        label: "📅 Open Booking System",
      },
    };
  }

  // Price & Costs
  if (query.includes("price") || query.includes("cost") || query.includes("rate") || query.includes("menu") || query.includes("how much") || query.includes("charges")) {
    const hair = SERVICES_CATALOG.filter(s => s.category === "Hair Artistry").map(s => `• **${s.name}**: ${s.price}`).join("\n");
    const skin = SERVICES_CATALOG.filter(s => s.category === "Skin Rituals").map(s => `• **${s.name}**: ${s.price}`).join("\n");
    const nails = SERVICES_CATALOG.filter(s => s.category === "Nail Couture").map(s => `• **${s.name}**: ${s.price}`).join("\n");

    return {
      text: `Here is our signature menu guide:\n\n**Hair Artistry**\n${hair}\n\n**Skin Rituals**\n${skin}\n\n**Nail Couture**\n${nails}\n\n*All services include our signature botanical consultation.* Would you like to reserve a slot?`,
      suggestedAction: {
        type: "open_booking",
        label: "Reserve Now",
      },
    };
  }

  // Hair specific
  if (query.includes("hair") || query.includes("balayage") || query.includes("cut") || query.includes("color") || query.includes("silk press") || query.includes("blowout")) {
    const hairServices = SERVICES_CATALOG.filter(s => s.category === "Hair Artistry");
    return {
      text: `Our Hair Artistry is led by **Camille Laurent** (14+ yrs Paris & NYC). Signature offerings include:\n\n` +
        hairServices.map(s => `• **${s.name}** (${s.price}) – ${s.description}`).join("\n\n") +
        `\n\nWould you like Camille or our stylists to consult on your hair architecture?`,
      suggestedAction: {
        type: "open_booking",
        label: "Book Hair Appointment",
        payload: "Hair Artistry",
      },
    };
  }

  // Skin / Facial specific
  if (query.includes("skin") || query.includes("facial") || query.includes("peel") || query.includes("hydra") || query.includes("glow") || query.includes("acne")) {
    const skinServices = SERVICES_CATALOG.filter(s => s.category === "Skin Rituals");
    return {
      text: `Our clinical aesthetic rituals are curated by **Elena Rostova**. For luminous, revitalized skin we recommend:\n\n` +
        skinServices.map(s => `• **${s.name}** (${s.price}) – ${s.description}`).join("\n\n") +
        `\n\nAll treatments use medical-grade Swiss & French botanicals.`,
      suggestedAction: {
        type: "open_booking",
        label: "Book Skin Ritual",
        payload: "Skin Rituals",
      },
    };
  }

  // Bridal specific
  if (query.includes("bride") || query.includes("bridal") || query.includes("wedding") || query.includes("groom") || query.includes("marriage")) {
    return {
      text: `Congratulations on your upcoming celebration! Our **Bridal Couture** division is directed by **Aria Thorne** (Milan Fashion Week stylist).\n\n• **Bridal Couture Day Package** ($350+): Includes bridal trial, HD waterproof airbrush makeup, couture hair architecture, veil placement, and private champagne suite access.\n\nWe also cater to bridal parties and mothers of the bride.`,
      suggestedAction: {
        type: "open_booking",
        label: "Reserve Bridal Consultation",
        payload: "Bridal Couture Day Package",
      },
    };
  }

  // Nails
  if (query.includes("nail") || query.includes("manicure") || query.includes("pedicure") || query.includes("gel") || query.includes("acrylic")) {
    const nailServices = SERVICES_CATALOG.filter(s => s.category === "Nail Couture");
    return {
      text: `Our Nail Couture studio is led by **Kai Nakamura** (Tokyo master technique):\n\n` +
        nailServices.map(s => `• **${s.name}** (${s.price}) – ${s.description}`).join("\n\n"),
      suggestedAction: {
        type: "open_booking",
        label: "Book Nail Treatment",
        payload: "Nail Couture",
      },
    };
  }

  // Hours / Timings
  if (query.includes("hour") || query.includes("time") || query.includes("open") || query.includes("close") || query.includes("sunday") || query.includes("monday")) {
    return {
      text: `Our Atelier hours of sanctuary:\n\n• **${SALON_INFO.hours.weekdays}**\n• **${SALON_INFO.hours.sunday}**\n• **${SALON_INFO.hours.monday}**\n\nOur online concierge is active 24/7 to accept booking inquiries anytime!`,
    };
  }

  // Location / Address / Directions
  if (query.includes("location") || query.includes("address") || query.includes("where") || query.includes("find you") || query.includes("contact") || query.includes("phone")) {
    return {
      text: `**Aura Atelier Luxury Studio**\n📍 **Address**: ${SALON_INFO.address}\n📞 **Phone**: ${SALON_INFO.phone}\n✉️ **Email**: ${SALON_INFO.email}\n\nWe offer complimentary valet parking in the Design District courtyard.`,
    };
  }

  // Artists / Staff
  if (query.includes("artist") || query.includes("stylist") || query.includes("team") || query.includes("who works") || query.includes("staff")) {
    return {
      text: `Meet our world-class resident artists:\n\n` +
        ARTISTS.map(a => `• **${a.name}** – *${a.role}*\n  Specialty: ${a.specialty} (${a.experience})`).join("\n\n"),
      suggestedAction: {
        type: "open_booking",
        label: "Book with an Artist",
      },
    };
  }

  // Default intelligent greeting & guidance
  return {
    text: `Welcome to Aura Atelier. I am your 24/7 beauty concierge.\n\nI can help you with:\n• Browsing signature Hair, Skin, Nail & Bridal rituals\n• Checking transparent pricing & treatment durations\n• Reserving a personal appointment with our master artists\n• Hours, address, and pre-treatment consultations\n\nHow may I curate your experience today?`,
    suggestedAction: {
      type: "open_booking",
      label: "📅 Book an Appointment",
    },
  };
}

export async function askAuraConcierge(
  userQuery: string,
  history: ChatMessage[] = []
): Promise<{ text: string; suggestedAction?: ChatMessage["suggestedAction"] }> {
  // Check if Gemini API key exists
  const envKey = (typeof process !== "undefined" && process.env?.GEMINI_API_KEY) ||
                 (import.meta as any).env?.VITE_GEMINI_API_KEY ||
                 (typeof window !== "undefined" ? localStorage.getItem("aura_gemini_api_key") : null);

  if (envKey && envKey !== "MY_GEMINI_API_KEY" && envKey.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey: envKey });
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [
          { role: "user", parts: [{ text: `${SYSTEM_PROMPT}\n\nUser Question: ${userQuery}` }] }
        ]
      });

      const responseText = response.text?.trim();
      if (responseText) {
        // Check if response invites booking
        let suggestedAction: ChatMessage["suggestedAction"] | undefined;
        if (
          userQuery.toLowerCase().includes("book") ||
          userQuery.toLowerCase().includes("appointment") ||
          responseText.toLowerCase().includes("reserve") ||
          responseText.toLowerCase().includes("booking")
        ) {
          suggestedAction = {
            type: "open_booking",
            label: "📅 Reserve Appointment",
          };
        }

        return {
          text: responseText,
          suggestedAction,
        };
      }
    } catch (err) {
      console.warn("Gemini API call failed, falling back to offline concierge engine:", err);
      // Seamlessly fallback to offline intelligence
    }
  }

  // Fallback to robust offline intelligence
  return generateOfflineResponse(userQuery);
}
