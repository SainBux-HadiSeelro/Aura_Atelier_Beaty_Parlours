import { motion } from "motion/react";
import { Sparkles, Calendar, ArrowRight } from "lucide-react";

interface PricingProps {
  onOpenBooking: (serviceName?: string) => void;
}

const priceList = [
  {
    category: "Hair Artistry",
    tag: "Cut & Color Specialists",
    items: [
      { name: "Couture Haircut & Style", price: "$85+", duration: "60m", ref: "hair-cut" },
      { name: "Balayage Artistry & Gloss", price: "$210+", duration: "180m", ref: "hair-balayage" },
      { name: "Silk Press & Deep Treatment", price: "$120+", duration: "90m", ref: "hair-silk-press" },
      { name: "Global High-Fashion Color", price: "$150+", duration: "120m", ref: "hair-global-color" },
    ]
  },
  {
    category: "Skin Treatments",
    tag: "Clinical Aesthetics",
    items: [
      { name: "Signature Radiance Facial", price: "$95", duration: "60m", ref: "skin-radiance" },
      { name: "Diamond Microdermabrasion", price: "$140", duration: "75m", ref: "skin-microderm" },
      { name: "HydraGlow Oxygen Ritual", price: "$180", duration: "90m", ref: "skin-hydraglow" },
      { name: "Renewal Botanical Peel", price: "$160", duration: "45m", ref: "skin-peel" },
    ]
  },
  {
    category: "Nail Couture & Spa",
    tag: "Precision Hand & Feet Care",
    items: [
      { name: "Signature Gel Manicure", price: "$55", duration: "45m", ref: "nail-gel" },
      { name: "Luxury Pedicure Spa", price: "$75", duration: "60m", ref: "nail-pedicure" },
      { name: "Acrylic Sculpting Extensions", price: "$110", duration: "90m", ref: "nail-acrylic" },
      { name: "Bridal Couture Day Package", price: "$350+", duration: "240m", ref: "bridal-couture" },
    ]
  }
];

export default function Pricing({ onOpenBooking }: PricingProps) {
  return (
    <section id="pricing" className="py-24 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4"
          >
            Transparent Menu of Artistry
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl text-brand-editorial-ink"
          >
            Pricing <span className="italic">Guide</span>
          </motion.h2>
          <p className="text-sm text-brand-editorial-ink/60 max-w-xl mx-auto italic font-light mt-3">
            Pure ingredients, master technical precision, and dedicated personalized attention.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {priceList.map((section, idx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-3xl glass border border-brand-editorial-ink/10 flex flex-col justify-between"
            >
              <div>
                <div className="border-b border-brand-editorial-ink/10 pb-4 mb-6">
                  <span className="text-[9px] uppercase tracking-widest text-brand-editorial-accent font-bold">
                    {section.tag}
                  </span>
                  <h3 className="font-serif text-2xl text-brand-editorial-ink italic mt-1">
                    {section.category}
                  </h3>
                </div>

                <div className="space-y-5">
                  {section.items.map((item) => (
                    <div
                      key={item.name}
                      onClick={() => onOpenBooking(item.ref)}
                      className="group cursor-pointer p-2 rounded-xl hover:bg-white/60 transition-colors"
                    >
                      <div className="flex justify-between items-baseline">
                        <span className="text-brand-editorial-ink font-bold uppercase text-[11px] tracking-wide group-hover:text-brand-editorial-accent transition-colors">
                          {item.name}
                        </span>
                        <span className="font-serif text-brand-editorial-ink text-xl italic font-semibold ml-2">
                          {item.price}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-1 text-[9px] text-brand-editorial-ink/40">
                        <span className="uppercase tracking-widest">Duration: {item.duration}</span>
                        <span className="text-brand-editorial-accent font-semibold opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                          Book Slot <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-brand-editorial-ink/10">
                <button
                  onClick={() => onOpenBooking()}
                  className="w-full py-2.5 text-center text-xs font-bold uppercase tracking-widest text-brand-editorial-ink hover:text-brand-editorial-accent transition-colors"
                >
                  Reserve In This Category →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
        
        {/* Reservation CTA Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 md:p-10 bg-brand-editorial-blush/25 rounded-3xl text-center border border-brand-editorial-ink/10 shadow-xl shadow-brand-editorial-ink/5 max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-brand-editorial-accent" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-editorial-ink">
              Complimentary Atelier Consultation
            </span>
          </div>
          <p className="text-brand-editorial-ink/75 text-sm max-w-xl mx-auto italic font-light mb-6">
            Unsure which facial or hair treatment suits your goals? Our 24/7 AI Concierge or master artists can curate a personalized regimen.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking()}
              className="px-8 py-3.5 bg-brand-editorial-ink text-white font-bold tracking-widest uppercase text-xs rounded-full hover:bg-brand-editorial-accent transition-colors flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Calendar className="w-4 h-4" />
              Schedule Online Consultation
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
