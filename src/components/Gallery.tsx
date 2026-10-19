import { useState } from "react";
import { motion } from "motion/react";
import GalleryModal, { GalleryItem } from "./GalleryModal";

const galleryData: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1596433809252-260c2745df52?auto=format&fit=crop&q=80&w=800",
    title: "Editorial Sunlit Balayage",
    category: "Hair Artistry",
    description: "Multi-dimensional honey tones crafted with our free-hand painting technique and high-gloss glaze.",
  },
  {
    src: "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=800",
    title: "Couture Bridal Glow",
    category: "Bridal Styling",
    description: "Flawless airbrushed complexion paired with ethereal pearl hairpins for our luxury bride.",
  },
  {
    src: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800",
    title: "HydraGlow Complexion Therapy",
    category: "Skin Rituals",
    description: "Post-treatment radiant skin achieved through our non-invasive hydro-dermabrasion and pure oxygen bath.",
  },
  {
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
    title: "Glass Finish Nail Sculpture",
    category: "Nail Couture",
    description: "Ultra-precise Japanese gel extensions styled with subtle champagne chrome glaze.",
  },
  {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800",
    title: "Herbal Botanical Spa Retreat",
    category: "Spa Serenity",
    description: "Warm Himalayan salt stone massage designed for deep muscular release and mental relaxation.",
  },
  {
    src: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800",
    title: "Velvet Matte Artistry",
    category: "Aesthetic Makeup",
    description: "Sculpted cheekbones and editorial lip definition crafted for evening gala celebrations.",
  },
];

interface GalleryProps {
  onOpenBooking: () => void;
}

export default function Gallery({ onOpenBooking }: GalleryProps) {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4">
              Curated Portfolio
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-brand-editorial-ink">
              Moments of <span className="italic">Radiance</span>
            </h2>
          </div>
          <button
            onClick={() => onOpenBooking()}
            className="text-brand-editorial-ink text-[10px] font-bold uppercase tracking-widest border-b border-brand-editorial-ink pb-1 hover:text-brand-editorial-accent hover:border-brand-editorial-accent transition-all cursor-pointer"
          >
            Reserve a Transformation
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryData.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedItem(item)}
              className="relative aspect-square rounded-[30px] overflow-hidden cursor-pointer group shadow-2xl shadow-brand-editorial-ink/5 border border-brand-editorial-ink/5"
            >
              <img
                src={item.src}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-editorial-ink/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center text-white">
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-editorial-blush mb-1">
                  {item.category}
                </span>
                <h4 className="font-serif text-2xl font-light italic mb-3">
                  {item.title}
                </h4>
                <span className="px-5 py-2 glass rounded-full text-brand-editorial-ink text-[10px] font-bold uppercase tracking-widest scale-90 group-hover:scale-100 transition-transform">
                  View Detail
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <GalleryModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onBookNow={() => {
          setSelectedItem(null);
          onOpenBooking();
        }}
      />
    </section>
  );
}
