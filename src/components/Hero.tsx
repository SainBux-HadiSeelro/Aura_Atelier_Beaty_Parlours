import { motion } from "motion/react";
import { ArrowRight, Sparkles, Calendar } from "lucide-react";
import { SALON_INFO } from "../data/salonData";

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Background with luxury mood overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Salon Background"
          className="w-full h-full object-cover opacity-15 scale-105 filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-radial from-transparent via-brand-editorial-bg/60 to-brand-editorial-bg" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 border border-brand-editorial-ink/15 bg-white/40 backdrop-blur-md rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-brand-editorial-accent" />
            <span className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase">
              Est. {SALON_INFO.established} • Haute Coiffure & Aesthetics
            </span>
          </div>

          <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[110px] font-light tracking-tight text-brand-editorial-ink mb-8 leading-[0.9]">
            Timeless <br />
            <span className="italic font-light">Radiance</span>
          </h1>

          <p className="text-brand-editorial-ink/75 text-base sm:text-lg md:text-xl max-w-xl mx-auto mb-10 font-light italic leading-relaxed">
            Experience the intersection of high-fashion aesthetics and holistic wellness in our Manhattan sanctuary of curated beauty.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-10 py-4 bg-brand-editorial-ink text-white font-bold tracking-widest uppercase text-xs rounded-full hover:bg-brand-editorial-accent transition-all shadow-xl shadow-brand-editorial-ink/10 flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              Reserve Appointment
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={scrollToServices}
              className="w-full sm:w-auto px-10 py-4 border border-brand-editorial-ink/25 text-brand-editorial-ink font-bold tracking-widest uppercase text-xs rounded-full hover:bg-white/70 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              View Services
              <ArrowRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Floating Salon Highlights */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-full max-w-xl px-6 flex items-center justify-around font-serif text-brand-editorial-ink/60">
        <div className="text-center">
          <div className="text-2xl sm:text-3xl font-light text-brand-editorial-ink">{SALON_INFO.stats.satisfaction}</div>
          <div className="text-[9px] uppercase tracking-widest font-bold text-brand-editorial-ink/60">Client Satisfaction</div>
        </div>
        <div className="w-px h-8 bg-brand-editorial-ink/10" />
        <div className="text-center">
          <div className="text-2xl sm:text-3xl font-light text-brand-editorial-ink">{SALON_INFO.stats.artists}</div>
          <div className="text-[9px] uppercase tracking-widest font-bold text-brand-editorial-ink/60">Master Artists</div>
        </div>
        <div className="w-px h-8 bg-brand-editorial-ink/10" />
        <div className="text-center">
          <div className="text-2xl sm:text-3xl font-light text-brand-editorial-ink">0{SALON_INFO.stats.awards}</div>
          <div className="text-[9px] uppercase tracking-widest font-bold text-brand-editorial-ink/60">Editorial Awards</div>
        </div>
      </div>
    </section>
  );
}
