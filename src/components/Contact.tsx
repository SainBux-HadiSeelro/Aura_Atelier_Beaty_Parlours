import React, { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, CheckCircle2, Send, Sparkles } from "lucide-react";
import { SALON_INFO } from "../data/salonData";

interface ContactProps {
  onOpenBooking: () => void;
}

export default function Contact({ onOpenBooking }: ContactProps) {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState("Signature Rituals");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4">
            Connect & Visit
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-brand-editorial-ink mb-8 leading-tight font-light">
            Reserve Your <br />
            <span className="italic">Sanctuary</span>
          </h2>

          <p className="text-brand-editorial-ink/70 text-base mb-10 max-w-lg font-light italic">
            Whether inquiring about bridal curation, bespoke color artistry, or private salon events, our concierge team is at your disposal.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border border-brand-editorial-ink/10 shadow-xs">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Studio Location</h4>
                <p className="text-brand-editorial-ink/60 text-sm italic">{SALON_INFO.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border border-brand-editorial-ink/10 shadow-xs">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Direct Line</h4>
                <a href={`tel:${SALON_INFO.phone}`} className="text-brand-editorial-ink/80 text-sm hover:text-brand-editorial-accent transition-colors font-semibold">
                  {SALON_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border border-brand-editorial-ink/10 shadow-xs">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Concierge Email</h4>
                <a href={`mailto:${SALON_INFO.email}`} className="text-brand-editorial-ink/80 text-sm hover:text-brand-editorial-accent transition-colors font-semibold">
                  {SALON_INFO.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5">
              <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-brand-editorial-ink shrink-0 border border-brand-editorial-ink/10 shadow-xs">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-brand-editorial-ink font-bold mb-1 uppercase text-xs tracking-wide">Sanctuary Hours</h4>
                <p className="text-brand-editorial-ink/60 text-xs leading-relaxed italic">
                  {SALON_INFO.hours.weekdays}<br />
                  {SALON_INFO.hours.sunday}<br />
                  <span className="text-brand-editorial-ink/40">{SALON_INFO.hours.monday}</span>
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass p-8 md:p-12 rounded-[36px] border border-brand-editorial-ink/10 relative shadow-2xl shadow-brand-editorial-ink/5"
        >
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-editorial-blush/30 rounded-full blur-3xl -z-10" />
          
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-brand-editorial-blush/40 text-brand-editorial-ink rounded-full flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <h3 className="font-serif text-3xl text-brand-editorial-ink">Inquiry Received</h3>
              <p className="text-sm text-brand-editorial-ink/70 max-w-sm mx-auto font-light italic">
                Thank you, {name || "esteemed guest"}. Our atelier concierge has received your request regarding <strong>{inquiryType}</strong> and will reach out to you within 2 hours.
              </p>
              <div className="pt-6 flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  onClick={onOpenBooking}
                  className="px-6 py-3 bg-brand-editorial-ink text-white font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-brand-editorial-accent transition-colors"
                >
                  Direct Calendar Reservation
                </button>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="px-6 py-3 border border-brand-editorial-ink/20 text-brand-editorial-ink font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-white transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-brand-editorial-accent" />
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-brand-editorial-ink">
                  Personal Concierge Dispatch
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">
                    Your Name *
                  </label>
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Eleanor Vance"
                    className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-2xl px-5 py-3.5 text-xs text-brand-editorial-ink placeholder:text-brand-editorial-ink/30 focus:outline-none focus:border-brand-editorial-ink transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="eleanor@vogue.com"
                    className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-2xl px-5 py-3.5 text-xs text-brand-editorial-ink placeholder:text-brand-editorial-ink/30 focus:outline-none focus:border-brand-editorial-ink transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">
                  Service of Interest
                </label>
                <select 
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-2xl px-5 py-3.5 text-xs text-brand-editorial-ink focus:outline-none focus:border-brand-editorial-ink transition-colors"
                >
                  <option>Signature Rituals (Hair & Color)</option>
                  <option>Clinical Skin Therapies</option>
                  <option>Bridal Couture Consultation</option>
                  <option>Nail Sculpting & Spa Retreat</option>
                  <option>Private Atelier VIP Buyout</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[9px] uppercase tracking-widest text-brand-editorial-ink font-bold ml-1">
                  Message / Special Goals
                </label>
                <textarea 
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your upcoming occasion, desired treatment, or timing preferences..."
                  className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-2xl px-5 py-3.5 text-xs text-brand-editorial-ink placeholder:text-brand-editorial-ink/30 focus:outline-none focus:border-brand-editorial-ink transition-colors resize-none"
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-brand-editorial-ink text-white font-bold uppercase tracking-[0.2em] text-[10px] rounded-xl hover:bg-brand-editorial-accent transition-all shadow-xl shadow-brand-editorial-ink/10 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Transmit Inquiry to Concierge</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
