import { motion } from "motion/react";

const images = [
  "https://images.unsplash.com/photo-1596433809252-260c2745df52?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4">Portfolio</span>
            <h2 className="font-serif text-5xl md:text-6xl text-brand-editorial-ink">
              Moments of <span className="italic">Radiance</span>
            </h2>
          </div>
          <button className="text-brand-editorial-ink text-[10px] font-bold uppercase tracking-widest border-b border-brand-editorial-ink pb-1 transition-all">
            View Journal
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-square rounded-[30px] overflow-hidden cursor-pointer group shadow-2xl shadow-brand-editorial-ink/5 border border-brand-editorial-ink/5"
            >
              <img
                src={src}
                alt={`Gallery ${i}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-editorial-ink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="px-6 py-2 glass rounded-full text-brand-editorial-ink text-[10px] font-bold uppercase tracking-widest scale-90 group-hover:scale-100 transition-transform">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
