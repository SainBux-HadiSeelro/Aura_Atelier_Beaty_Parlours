import { motion } from "motion/react";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[30px] overflow-hidden shadow-2xl shadow-brand-editorial-ink/5 border border-brand-editorial-ink/5">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1000"
              alt="Salon Vibe"
              className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-48 h-24 glass rounded-2xl p-6 hidden md:flex flex-col justify-center border-brand-editorial-ink/10">
            <p className="font-serif text-3xl text-brand-editorial-ink font-light mb-1 italic">15+</p>
            <p className="text-[9px] text-brand-editorial-ink/60 uppercase tracking-widest font-bold">Years of Excellence</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Our Story</span>
          <h2 className="font-serif text-5xl md:text-6xl text-brand-editorial-ink mb-8 leading-tight font-light">
            Nurturing Your <br />
            <span className="italic">Radiance</span>
          </h2>
          <p className="text-brand-editorial-ink/70 text-lg leading-relaxed mb-6 font-light italic">
            Founded on the principle that beauty is a feeling as much as it is an appearance, Aura Atelier provides a haven for modern luxury. Our space is more than a salon; it's a sanctuary for the soul.
          </p>
          <p className="text-brand-editorial-ink/70 text-lg leading-relaxed mb-10 font-light">
            We combine ancient therapeutic techniques with modern dermatological science to bring you the best of both worlds. Every service is curated, every product is premium, and every client is royalty.
          </p>
          
          <div className="grid grid-cols-2 gap-8 py-8 border-t border-brand-editorial-ink/10">
            <div>
              <h4 className="font-serif text-xl text-brand-editorial-accent mb-2 italic">Our Mission</h4>
              <p className="text-[11px] text-brand-editorial-ink/60 leading-relaxed uppercase tracking-wide">To provide unparalleled aesthetic excellence with a touch of warmth and personalized care.</p>
            </div>
            <div>
              <h4 className="font-serif text-xl text-brand-editorial-accent mb-2 italic">The Vibe</h4>
              <p className="text-[11px] text-brand-editorial-ink/60 leading-relaxed uppercase tracking-wide">Minimalist sophistication meets soulful serenity. A place where time slows down.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
