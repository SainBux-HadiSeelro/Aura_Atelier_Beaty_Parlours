<div align="center">

# ✨ AURA ATELIER
### Haute Coiffure, Aesthetic Rituals & 24/7 AI Concierge

[![React](https://img.shields.io/badge/React-19.0.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.2.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Google Gemini AI](https://img.shields.io/badge/Google_Gemini-2.5_Flash-8E75B2?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/)
[![Live Demo](https://img.shields.io/badge/Live_Demo-Online-brightgreen?style=for-the-badge&logo=vercel&logoColor=white)](https://aura-atelier-beaty-parlours-lyart.vercel.app/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge)](LICENSE)

<br />

**A cutting-edge, editorial luxury beauty salon web platform and client management portal.**  
*Crafted for modern high-fashion aesthetics with interactive multi-step bookings and an intelligent 24/7 AI beauty concierge.*

### 🔗 [👉 Launch Live Website: aura-atelier-beaty-parlours-lyart.vercel.app](https://aura-atelier-beaty-parlours-lyart.vercel.app/)

[Explore Live Specs](SPECS.md) • [Report an Issue](https://github.com/SainBux-HadiSeelro/Aura_Atelier_Beaty_Parlours/issues) • [Portfolio Showcase](#-about-the-developer)

---

</div>

## 🌟 Visual Preview & Experience

> *"A sanctuary where high-fashion aesthetics converge with holistic wellness and intelligent client curation."*

| Feature | Highlight |
| :--- | :--- |
| **🎨 Editorial Design** | High-end French atelier typography (*Cormorant Garamond* & *Inter*), warm parchment tones, glassmorphism blur effects, and smooth scroll animations. |
| **🤖 24/7 Live AI Concierge** | Intelligent beauty advisor embedded with entire salon catalog, pricing, timings, master artists, and direct reservation capabilities. |
| **📅 Multi-Step Booking Modal** | Frictionless reservation flow with service category filters, master artist preferences, date/time picker, and instant confirmation codes. |
| **🖼️ Interactive Lightbox Portfolio** | High-definition editorial gallery with modal view detailing transformation techniques and instant booking triggers. |
| **⚡ React 19 + Tailwind v4** | Built on the newest standard web stack with sub-second HMR and optimized production bundles. |

---

## 💎 Key Features

### 1. 🤖 24/7 Live AI Beauty Concierge
- **Dual-Intelligence Architecture**:
  - **Cloud Mode**: Integrated with **Google Gemini 2.5 Flash** (`@google/genai`) for conversational intelligence.
  - **Offline Fallback Mode**: Built-in natural language knowledge engine guaranteeing **100% 24/7 uptime** with zero external API dependencies.
- **Embedded Salon Knowledge**: Pre-trained on all 14+ services, pricing, durations, artist bios, operational hours, and address details.
- **Actionable Chat Chips**: Quick buttons for instant questions (`"Pricing Menu 💎"`, `"Hair Artistry ✂️"`, `"Facial Rituals 🌸"`, `"Bridal Packages 👰"`).
- **Direct Chat Reservation**: Recommends personalized rituals and launches the booking engine with one click.
- **Client Key Customizer**: In-chat modal enabling recruiters or clients to test custom Gemini API keys on the fly.

### 2. 📅 Bespoke Multi-Step Booking System
- **Service Catalog**: Dynamically browse Hair Artistry, Skin Rituals, Nail Couture, and Bridal Packages.
- **Artist Matching**: Reserve appointments with specific master stylists (Camille Laurent, Elena Rostova, Aria Thorne, Kai Nakamura).
- **Date & Slot Selection**: Real-time date constraint validation with curated salon time slots.
- **Instant Reservation Codes**: Generates unique tracking tokens (e.g. `#AURA-782914`) with formatted confirmation summaries.

### 3. 🖼️ Curated Portfolio & Lightbox
- High-res photo gallery showcasing balayage transformations, bridal beauty, and Japanese nail sculpting.
- Clickable modal inspection with editorial design notes and one-click *"Book This Look"* call to action.

### 4. 📱 Seamless Cross-Device Responsiveness
- Engineered from mobile-first viewport up to 4K ultra-wide monitors.
- Mobile drawer navigation, floating concierge launcher, and tactile touch interactions powered by `motion/react`.

---

## 🛠️ Tech Stack & Architecture

```
Aura_Atelier_Beaty_Parlours/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Responsive glassmorphism header & mobile menu
│   │   ├── Hero.tsx           # Luxury hero with metrics counter & primary CTAs
│   │   ├── About.tsx          # Atelier heritage, philosophy, and salon metrics
│   │   ├── Services.tsx       # Interactive signature rituals with hover states
│   │   ├── Pricing.tsx        # Transparent pricing guide with duration badges
│   │   ├── Gallery.tsx        # High-fashion visual portfolio grid
│   │   ├── GalleryModal.tsx   # Detailed lightbox modal for portfolio pieces
│   │   ├── Testimonials.tsx   # Client reviews & editorial recommendations
│   │   ├── Contact.tsx        # Location, hours, and interactive inquiry form
│   │   ├── BookingModal.tsx   # 4-Step luxury appointment reservation system
│   │   └── Chatbot.tsx        # 24/7 live AI concierge drawer with quick chips
│   ├── data/
│   │   └── salonData.ts       # Unified data source (services, pricing, artists, FAQs)
│   ├── services/
│   │   └── aiChatService.ts   # Gemini AI & offline intelligence engine
│   ├── lib/
│   │   └── utils.ts           # Class merge utility (clsx + tailwind-merge)
│   ├── App.tsx                # Master state & modal management
│   ├── main.tsx               # Application entry point
│   └── index.css              # Custom themes, typography, & glassmorphism
├── SPECS.md                   # Full technical specifications & system design
├── package.json               # Dependencies and scripts
└── vite.config.ts             # Vite configuration with Tailwind CSS v4
```

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18+ or 20+ recommended)
- `npm` or `yarn` / `pnpm`

### 1. Clone the Repository
```bash
git clone https://github.com/SainBux-HadiSeelro/Aura_Atelier_Beaty_Parlours.git
cd Aura_Atelier_Beaty_Parlours
```

### 2. Install Dependencies
```bash
npm install
```

### 3. (Optional) Configure Gemini AI API Key
Aura Concierge runs **100% out-of-the-box** using its built-in offline intelligence engine!  
If you want to enable live cloud Gemini API responses:
```bash
cp .env.example .env.local
```
Add your key to `.env.local`:
```env
GEMINI_API_KEY="your-google-gemini-api-key"
```
*(You can also simply paste your API key inside the live chatbot UI via the key icon!)*

### 4. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to experience Aura Atelier.

### 5. Build for Production
```bash
npm run build
npm run preview
```

---

## 📋 Technical Specs & Quality Assurance

- **Type Safety**: 100% TypeScript compliance verified with `tsc --noEmit`.
- **CSS Architecture**: Modern Tailwind CSS v4 `@theme` tokens and zero CSS bloat.
- **Production Bundle**: Minified and optimized for sub-second first-contentful-paint (FCP).
- **Accessibility**: Semantic HTML5 landmark tags, clean ARIA attributes, and accessible color contrast.

*For in-depth architecture diagrams, data models, and API pipeline details, refer to [SPECS.md](SPECS.md).*

---

## 👨‍💻 About the Developer

This project was developed by **SainBux Hadi Seelro** as a flagship portfolio piece showcasing modern full-stack frontend engineering, luxury brand UI/UX design, and AI agent integration.

- **GitHub**: [@SainBux-HadiSeelro](https://github.com/SainBux-HadiSeelro)
- **Repository**: [Aura Atelier Beauty Parlours](https://github.com/SainBux-HadiSeelro/Aura_Atelier_Beaty_Parlours.git)

---

<div align="center">

*Aura Atelier Beauty Parlours © 2024–2026. Designed with passion & precision.*

</div>
