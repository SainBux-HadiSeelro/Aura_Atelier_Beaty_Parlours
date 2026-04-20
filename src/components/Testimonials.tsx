import { motion } from "motion/react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Eleanor Vance",
    role: "Regular Client",
    text: "The ambiance at Aura is unmatched. It's the only place where I feel truly pampered and understood. Their attention to detail in hair artistry is simply poetic.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Julianna Ross",
    role: "Fashion Stylist",
    text: "As a stylist, I have high standards. Aura exceeds them every single time. Their technical skill combined with their luxury products creates results that last.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Sophia Martinez",
    role: "Bride",
    text: "They made me feel like the most beautiful version of myself on my wedding day. The bridal ritual was so calming, and the makeup was flawless even after 12 hours.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-brand-editorial-blush/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4"
          >
            Client Experiences
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl text-brand-editorial-ink mb-6"
          >
            The <span className="italic">Atelier Journey</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass p-10 rounded-[40px] relative group border-brand-editorial-ink/10"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-brand-editorial-accent/10 group-hover:text-brand-editorial-accent/20 transition-colors" />
              
              <div className="flex items-center gap-4 mb-8">
                <div className="relative">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className="w-16 h-16 rounded-full object-cover grayscale"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 rounded-full border border-brand-editorial-ink/10" />
                </div>
                <div>
                  <h4 className="text-brand-editorial-ink font-bold uppercase text-xs tracking-tight">{t.name}</h4>
                  <p className="text-brand-editorial-accent text-[9px] uppercase tracking-widest font-bold">{t.role}</p>
                </div>
              </div>
              
              <p className="text-brand-editorial-ink/70 italic leading-relaxed text-lg font-light">
                "{t.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
