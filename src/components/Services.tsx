import { motion } from "motion/react";
import { Scissors, Flower2, Sparkles, Smile, ArrowUpRight } from "lucide-react";
import { SERVICES_CATALOG } from "../data/salonData";

interface ServicesProps {
  onOpenBooking: (serviceName?: string) => void;
}

const serviceCategories = [
  {
    title: "Hair Artistry",
    tagline: "Haute Coiffure",
    description: "Masterful cuts, bespoke hand-painted balayage, and restorative keratin treatments tailored to your unique bone structure.",
    icon: <Scissors className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
    serviceRef: "hair-balayage",
    startingRate: "$85+",
  },
  {
    title: "Skin Rituals",
    tagline: "Clinical Aesthetics",
    description: "Deep vortex hydration, medical diamond microdermabrasion, and pure oxygen therapies for a luminous complexion.",
    icon: <Flower2 className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1570172619244-949826315c26?auto=format&fit=crop&q=80&w=800",
    serviceRef: "skin-hydraglow",
    startingRate: "$95+",
  },
  {
    title: "Bridal Couture",
    tagline: "Wedding Sanctuary",
    description: "Exceptional bridal hair architecture, waterproof HD airbrush makeup, and private champagne suite access.",
    icon: <Sparkles className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
    serviceRef: "bridal-couture",
    startingRate: "$350+",
  },
  {
    title: "Spa Serenity",
    tagline: "Holistic Wellness",
    description: "Immersive hot stone body therapies, lymphatic drainage, and aromatic botanical massages to restore balance.",
    icon: <Smile className="w-7 h-7" />,
    image: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?auto=format&fit=crop&q=80&w=800",
    serviceRef: "spa-serenity",
    startingRate: "$75+",
  },
];

export default function Services({ onOpenBooking }: ServicesProps) {
  return (
    <section id="services" className="py-24 px-6 bg-brand-editorial-blush/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4"
          >
            Curated Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl text-brand-editorial-ink mb-6"
          >
            Signature <span className="italic">Rituals</span>
          </motion.h2>
          <p className="text-sm text-brand-editorial-ink/60 max-w-xl mx-auto italic font-light">
            Every ritual begins with a bespoke aroma-sensory consultation tailored to your individual aesthetic and wellness goals.
          </p>
          <div className="w-24 h-px bg-brand-editorial-ink/15 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {serviceCategories.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative h-[480px] rounded-[36px] overflow-hidden border border-brand-editorial-ink/10 glass flex flex-col justify-end"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-60 group-hover:grayscale-0 group-hover:brightness-90 group-hover:scale-105 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-editorial-ink via-brand-editorial-ink/50 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />
              
              <div className="relative z-10 p-7 flex flex-col justify-end text-white">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-brand-editorial-blush group-hover:scale-110 transition-transform origin-left">
                    {service.icon}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-3 py-1 bg-white/15 backdrop-blur-md rounded-full border border-white/20">
                    From {service.startingRate}
                  </span>
                </div>

                <span className="text-[9px] uppercase tracking-[0.25em] text-brand-editorial-blush font-bold mb-1">
                  {service.tagline}
                </span>
                <h3 className="font-serif text-2xl text-white mb-2 italic tracking-wide">
                  {service.title}
                </h3>
                
                <p className="text-white/80 text-xs leading-relaxed mb-5 font-light">
                  {service.description}
                </p>

                <button
                  onClick={() => onOpenBooking(service.serviceRef)}
                  className="w-full py-3 bg-white text-brand-editorial-ink text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-brand-editorial-blush transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Book This Ritual</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
