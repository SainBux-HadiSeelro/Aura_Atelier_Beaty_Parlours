import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4">Connect</span>
          <h2 className="font-serif text-5xl md:text-6xl text-brand-editorial-ink mb-10 leading-tight">
            Reserve Your <br />
            <span className="italic">Sanctuary</span>
          </h2>
          
          <div className="space-y-8">
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border-brand-editorial-ink/10">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Our Studio</h4>
                <p className="text-brand-editorial-ink/60 text-sm italic">123 Atelier Square, Design District<br />New York, NY 10001</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border-brand-editorial-ink/10">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Call Us</h4>
                <p className="text-brand-editorial-ink/60 text-sm italic">+1 (234) 567-8910</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border-brand-editorial-ink/10">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Email</h4>
                <p className="text-brand-editorial-ink/60 text-sm italic">concierge@aura-atelier.com</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border-brand-editorial-ink/10">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Hours</h4>
                <p className="text-brand-editorial-ink/60 text-sm italic">Tue - Sat: 11:00 AM - 8:00 PM<br />Sun: 10:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-10 md:p-12 rounded-[40px] border-brand-editorial-ink/5 relative"
        >
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-brand-editorial-blush/20 rounded-full blur-3xl -z-10" />
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-brand-editorial-ink/5 border border-brand-editorial-ink/10 rounded-2xl px-6 py-4 text-brand-editorial-ink placeholder:text-brand-editorial-ink/30 focus:outline-none focus:border-brand-editorial-accent/50 transition-colors"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-brand-editorial-ink/5 border border-brand-editorial-ink/10 rounded-2xl px-6 py-4 text-brand-editorial-ink placeholder:text-brand-editorial-ink/30 focus:outline-none focus:border-brand-editorial-accent/50 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">Inquiry</label>
              <select className="w-full bg-brand-editorial-ink/5 border border-brand-editorial-ink/10 rounded-2xl px-6 py-4 text-brand-editorial-ink focus:outline-none focus:border-brand-editorial-accent/50 transition-colors appearance-none">
                <option className="bg-brand-editorial-bg">Signature Rituals</option>
                <option className="bg-brand-editorial-bg">Aesthetic Consultation</option>
                <option className="bg-brand-editorial-bg">Bridal Curation</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">Message</label>
              <textarea 
                rows={4}
                placeholder="How can we curate your beauty?"
                className="w-full bg-brand-editorial-ink/5 border border-brand-editorial-ink/10 rounded-2xl px-6 py-4 text-brand-editorial-ink placeholder:text-brand-editorial-ink/30 focus:outline-none focus:border-brand-editorial-accent/50 transition-colors resize-none"
              ></textarea>
            </div>

            <button className="w-full py-5 bg-brand-editorial-ink text-white font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-brand-editorial-accent transition-all shadow-xl shadow-brand-editorial-ink/5">
              Request Space
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
