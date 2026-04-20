import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with parallax-like effect */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Salon Background"
          className="w-full h-full object-cover opacity-10 scale-110 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-editorial-bg/80" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="inline-block px-4 py-1 mb-6 border border-brand-editorial-ink/10 text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase">
            Est. 2024 • Luxury Concept Studio
          </span>
          <h1 className="font-serif text-7xl md:text-8xl lg:text-[110px] font-light tracking-tight text-brand-editorial-ink mb-8 leading-[0.85]">
            Timeless <br />
            <span className="italic font-light">Radiance</span>
          </h1>
          <p className="text-brand-editorial-ink/70 text-lg md:text-xl max-w-xl mx-auto mb-10 font-light italic leading-relaxed">
            Experience the intersection of high-fashion aesthetics and holistic wellness in our sanctuary of curated beauty.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-brand-editorial-ink text-white font-bold tracking-widest uppercase text-xs transition-all"
            >
              Reserve Appointment
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 border border-brand-editorial-ink/20 text-brand-editorial-ink font-bold tracking-widest uppercase text-xs transition-all hover:bg-white/50"
            >
              View Services
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements removed for editorial clean look */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center justify-center gap-12 font-serif text-brand-editorial-ink/40">
        <div className="text-center">
          <div className="text-3xl">98%</div>
          <div className="text-[9px] uppercase tracking-widest font-bold text-brand-editorial-ink/60">Satisfaction</div>
        </div>
        <div className="w-px h-8 bg-brand-editorial-ink/10"></div>
        <div className="text-center">
          <div className="text-3xl">12</div>
          <div className="text-[9px] uppercase tracking-widest font-bold text-brand-editorial-ink/60">Expert Artists</div>
        </div>
        <div className="w-px h-8 bg-brand-editorial-ink/10"></div>
        <div className="text-center">
          <div className="text-3xl">04</div>
          <div className="text-[9px] uppercase tracking-widest font-bold text-brand-editorial-ink/60">Awards</div>
        </div>
      </div>
    </section>
  );
}
