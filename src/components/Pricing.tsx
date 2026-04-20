import { motion } from "motion/react";

const priceList = [
  {
    category: "Hair Styling",
    items: [
      { name: "Couture Haircut", price: "$85+" },
      { name: "Balayage Artistry", price: "$210+" },
      { name: "Silk Press & Treatment", price: "$120+" },
      { name: "Global Color", price: "$150+" },
    ]
  },
  {
    category: "Skin Treatments",
    items: [
      { name: "Radiance Facial", price: "$95" },
      { name: "Diamond Microdermabrasion", price: "$140" },
      { name: "HydraGlow Ritual", price: "$180" },
      { name: "Renewal Chemical Peel", price: "$160" },
    ]
  },
  {
    category: "Nail Couture",
    items: [
      { name: "Signature Gel Manicure", price: "$55" },
      { name: "Luxury Pedicure Spa", price: "$75" },
      { name: "Acrylic Sculpting", price: "$110" },
      { name: "Advanced Nail Art", price: "$40+" },
    ]
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-brand-editorial-accent text-[10px] font-bold tracking-[0.3em] uppercase block mb-4"
          >
            Menu of Artistry
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl text-brand-editorial-ink"
          >
            Pricing <span className="italic">Guides</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-20">
          {priceList.map((section, idx) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="font-serif text-2xl text-brand-editorial-ink mb-8 italic border-b border-brand-editorial-ink/10 pb-4">
                {section.category}
              </h3>
              <div className="space-y-6">
                {section.items.map((item) => (
                  <div key={item.name} className="flex justify-between items-end group cursor-default">
                    <div className="flex flex-col">
                      <span className="text-brand-editorial-ink font-bold uppercase text-xs tracking-wide group-hover:text-brand-editorial-accent transition-colors">
                        {item.name}
                      </span>
                      <span className="text-[9px] uppercase tracking-widest text-brand-editorial-ink/40">
                        Sanctuary Service
                      </span>
                    </div>
                    <div className="flex-1 mx-4 border-b border-brand-editorial-ink/5 mb-1" />
                    <span className="font-serif text-brand-editorial-ink text-xl italic">
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 p-8 bg-brand-editorial-blush/20 rounded-[40px] text-center border border-brand-editorial-ink/5 shadow-2xl shadow-brand-editorial-ink/5"
        >
          <p className="text-brand-editorial-ink/60 text-sm max-w-2xl mx-auto italic">
            * All prices are starting points and may vary based on product usage and service complexity. 
            Consultations are recommended for chemical services.
          </p>
          <button className="mt-8 px-12 py-4 bg-brand-editorial-ink text-white font-bold tracking-widest uppercase text-[10px] hover:bg-brand-editorial-accent transition-colors">
            Download Full Menu
          </button>
        </motion.div>
      </div>
    </section>
  );
}
