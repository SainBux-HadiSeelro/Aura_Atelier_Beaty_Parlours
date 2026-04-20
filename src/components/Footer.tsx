import { Sparkles, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-editorial-bg py-20 px-6 border-t border-brand-editorial-ink/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="text-brand-editorial-ink w-6 h-6" />
              <span className="font-serif text-2xl font-bold tracking-widest text-brand-editorial-ink uppercase">Aura<span className="font-light italic">Atelier</span></span>
            </div>
            <p className="text-brand-editorial-ink/40 text-[11px] uppercase tracking-widest leading-relaxed mb-8 font-bold">
              Experience the intersection of high-fashion aesthetics and holistic wellness in our sanctuary.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-brand-editorial-ink/10 flex items-center justify-center text-brand-editorial-ink hover:bg-brand-editorial-ink hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-editorial-ink/10 flex items-center justify-center text-brand-editorial-ink hover:bg-brand-editorial-ink hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-brand-editorial-ink/10 flex items-center justify-center text-brand-editorial-ink hover:bg-brand-editorial-ink hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl text-brand-editorial-ink mb-6 italic">Journal</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-widest font-bold text-brand-editorial-ink/50">
              <li><a href="#home" className="hover:text-brand-editorial-accent transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-brand-editorial-accent transition-colors">The Studio</a></li>
              <li><a href="#services" className="hover:text-brand-editorial-accent transition-colors">Rituals</a></li>
              <li><a href="#pricing" className="hover:text-brand-editorial-accent transition-colors">Portfolio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl text-brand-editorial-ink mb-6 italic">Inquiries</h4>
            <ul className="space-y-4 text-[10px] uppercase tracking-widest font-bold text-brand-editorial-ink/50">
              <li><a href="#" className="hover:text-brand-editorial-accent transition-colors">Collaborations</a></li>
              <li><a href="#" className="hover:text-brand-editorial-accent transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-brand-editorial-accent transition-colors">Press</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl text-brand-editorial-ink mb-6 italic">Atelier Post</h4>
            <p className="text-brand-editorial-ink/40 text-[10px] uppercase tracking-widest font-bold mb-6">Join our circle for exclusive editorial updates.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS"
                className="w-full bg-brand-editorial-ink/5 border border-brand-editorial-ink/10 rounded-none px-6 py-3 text-[10px] text-brand-editorial-ink placeholder:text-brand-editorial-ink/30 focus:outline-none focus:border-brand-editorial-ink transition-colors font-bold tracking-widest"
              />
              <button className="absolute right-2 top-1.5 px-4 py-1.5 bg-brand-editorial-ink text-white text-[9px] font-bold uppercase tracking-widest hover:bg-brand-editorial-accent transition-all">
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-editorial-ink/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-brand-editorial-ink/20 text-[9px] uppercase tracking-[0.2em] font-bold">
            © 2024 Aura Atelier Salon. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[9px] uppercase tracking-[0.2em] text-brand-editorial-ink/20 font-bold">
            <a href="#" className="hover:text-brand-editorial-ink transition-colors">Instagram</a>
            <a href="#" className="hover:text-brand-editorial-ink transition-colors">Pinterest</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
