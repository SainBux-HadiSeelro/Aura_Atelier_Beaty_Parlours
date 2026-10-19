# Aura Atelier — Technical Specifications & System Architecture

**Version:** 1.0.0  
**Project:** Aura Atelier Haute Coiffure & Aesthetics Sanctuary  
**Author / Lead Developer:** SainBux Hadi Seelro  
**Repository:** [https://github.com/SainBux-HadiSeelro/Aura_Atelier_Beaty_Parlours.git](https://github.com/SainBux-HadiSeelro/Aura_Atelier_Beaty_Parlours.git)

---

## 1. Executive Summary

Aura Atelier is a modern luxury beauty salon web application and interactive client portal. Engineered with a bespoke editorial aesthetic (Cormorant Garamond + Inter typography, high-fashion glassmorphism, and subtle micro-interactions), the platform features an intelligent **24/7 AI Concierge Agent** and a frictionless **Multi-Step Reservation Engine**.

---

## 2. Technology Stack

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | React | `^19.0.0` | UI Component rendering with concurrent mode |
| **Language** | TypeScript | `~5.8.2` | Full static type safety across data & UI |
| **Bundler / Dev Server** | Vite | `^6.2.0` | Instant HMR, ESM bundling, and asset minification |
| **Styling** | Tailwind CSS v4 | `^4.1.14` | High-performance CSS engine with `@theme` tokenization |
| **Motion & Animation** | Motion (Framer Motion) | `^12.23.24` | Hardware-accelerated transitions & scroll-triggered entrances |
| **Icons** | Lucide React | `^0.546.0` | Clean, accessible SVG iconography |
| **AI LLM Engine** | `@google/genai` | `^1.29.0` | Google Gemini 2.5 Flash API client integration |
| **Utility** | `clsx` + `tailwind-merge` | `^2.1.1` / `^3.5.0` | Safe dynamic class concatenation (`cn()`) |

---

## 3. Architecture & Data Flow

```
┌────────────────────────────────────────────────────────┐
│                        User UI                         │
│  (Hero, Services, Pricing, Gallery Lightbox, Contact)  │
└──────────────┬─────────────────────────┬───────────────┘
               │                         │
               ▼                         ▼
   ┌──────────────────────┐    ┌──────────────────────┐
   │ 24/7 AI Chatbot      │    │ Luxury Booking Modal │
   │ Concierge Agent      │    │ (Multi-Step Engine)  │
   └──────────┬───────────┘    └──────────┬───────────┘
              │                           │
              ▼                           ▼
   ┌──────────────────────┐    ┌──────────────────────┐
   │ Dual AI Engine:      │    │ Centralized Data:    │
   │ 1. Gemini 2.5 Flash  │◄───┤ `salonData.ts`       │
   │ 2. Offline NLP Rules │    │ (Services, Pricing,  │
   └──────────────────────┘    │  Artists, Hours)     │
                               └──────────────────────┘
```

---

## 4. Component Hierarchy

```
src/
├── App.tsx                     # Top-level state (booking modal & chat coordinators)
├── main.tsx                    # React 19 root mounting
├── index.css                   # Tailwind v4 theme variables, glassmorphism utilities
├── data/
│   └── salonData.ts            # Single source of truth (services, artists, hours, FAQs)
├── services/
│   └── aiChatService.ts        # Gemini API client & 24/7 offline intelligence fallback
├── components/
│   ├── Navbar.tsx              # Dynamic glass header with scroll detection & mobile drawer
│   ├── Hero.tsx                # Editorial hero with parallax background & live metrics
│   ├── About.tsx               # Studio history, philosophy, and metrics
│   ├── Services.tsx            # Categorized rituals with hover expansion & booking hooks
│   ├── Pricing.tsx             # Menu of artistry with transparent pricing & durations
│   ├── Gallery.tsx             # Interactive portfolio grid
│   ├── GalleryModal.tsx        # High-resolution portfolio lightbox modal
│   ├── Testimonials.tsx        # Editorial client reviews
│   ├── Contact.tsx             # Contact channels, studio hours, and inquiry dispatcher
│   ├── BookingModal.tsx        # 4-Step interactive appointment reservation wizard
│   └── Chatbot.tsx             # Floating 24/7 AI concierge drawer with quick action chips
└── lib/
    └── utils.ts                # Class merge utility (`cn`)
```

---

## 5. 24/7 AI Concierge Specifications

### 5.1 Dual-Intelligence Pipeline
1. **Cloud Tier (Google Gemini 2.5 Flash)**:
   - Model: `gemini-2.5-flash` via `@google/genai`.
   - Injected with a comprehensive system prompt containing full salon catalog, artist bios, operational hours, and VIP concierge tone.
   - Detects user intent and embeds dynamic booking callbacks.
2. **Local Tier (Offline Natural Language Fallback Engine)**:
   - Operates with **zero external dependencies** and guaranteed **100% uptime**.
   - Handles:
     - Hair, Color, & Balayage queries
     - Skin, Hydrafacial, & Peel consultations
     - Bridal Couture packages & group events
     - Nail Couture & Spa Serenity treatments
     - Pricing, hours, addresses, and directions
     - Direct reservation triggers
3. **Custom API Key Modal**:
   - Allows users or evaluators to test live custom Gemini keys in-browser with `localStorage` persistence.

---

## 6. Interactive Booking Engine Specifications

- **Step 1: Signature Ritual Selection**: Dynamic dropdown populated from `SERVICES_CATALOG` with price, duration, and descriptions.
- **Step 2: Artist Matching**: Master Artist selector (Camille Laurent, Elena Rostova, Aria Thorne, Kai Nakamura, or Any Artist).
- **Step 3: Scheduling**: Live date picker with minimum constraint set to current day, paired with curated atelier time slots.
- **Step 4: Client Registry & Notes**: Captures name, verified email, phone number, and special beauty goals.
- **Instant Reference Generation**: Yields a unique confirmation code (`AURA-XXXXXX`) and structured reservation summary.

---

## 7. Performance & Optimization

- **Bundle Optimization**: Minified CSS and JavaScript chunks with gzip compression.
- **Asset Loading**: High-resolution Unsplash imagery loaded with `referrerPolicy="no-referrer"` and responsive sizing.
- **SEO & Social**: Preconnected Google Fonts, SVG vector favicon, Open Graph meta tags, and descriptive semantic HTML5 tags.
- **Zero Lint / Type Errors**: Verified with `tsc --noEmit` and modern ECMAScript standard compilation.

---

## 8. License & Attribution

Designed and developed by **SainBux Hadi Seelro** for portfolio presentation. All rights reserved © 2024–2026.
