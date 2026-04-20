import { motion } from "motion/react";
import { Scissors, Flower2, Sparkles, Smile } from "lucide-react";

const services = [
  {
    title: "Hair Artistry",
    description: "Masterful cuts, bespoke coloring, and revolutionary treatments tailored to your unique style.",
    icon: <Scissors className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Skin Rituals",
    description: "Deep cleansing, advanced hydration, and rejuvenation therapies for a luminous complexion.",
    icon: <Flower2 className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1570172619244-949826315c26?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Bridal Couture",
    description: "Exceptional makeup and styling services for your most precious moments and celebrations.",
    icon: <Sparkles className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Spa Serenity",
    description: "Immersive body treatments and massages designed to melt away stress and restore balance.",
    icon: <Smile className="w-8 h-8" />,
    image: "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?auto=format&fit=crop&q=80&w=800",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-brand-editorial-blush/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4"
          >
            Signature Rituals
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl text-brand-editorial-ink mb-6"
          >
            Curated <span className="italic">Experiences</span>
          </motion.h2>
          <div className="w-24 h-px bg-brand-editorial-ink/10 mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative h-[450px] rounded-[40px] overflow-hidden border border-brand-editorial-ink/5 glass"
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-brand-editorial-ink via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="text-white mb-4 group-hover:scale-110 transition-transform origin-left">
                  {service.icon}
                </div>
                <h3 className="font-serif text-2xl text-white mb-3 tracking-wide italic">{service.title}</h3>
                <p className="text-white/80 text-[11px] uppercase tracking-wide leading-relaxed transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 font-bold">
                  {service.description}
                </p>
                <button className="mt-6 text-white text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 group/btn border-b border-white/20 pb-1 w-fit">
                  Read More
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
