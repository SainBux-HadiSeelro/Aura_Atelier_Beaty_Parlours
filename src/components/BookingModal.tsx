import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Calendar, Clock, User, CheckCircle2, Sparkles, Scissors, ShieldCheck } from "lucide-react";
import { SERVICES_CATALOG, ARTISTS, SALON_INFO, ServiceItem } from "../data/salonData";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
}

export default function BookingModal({ isOpen, onClose, initialServiceId }: BookingModalProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || SERVICES_CATALOG[0]?.id || ""
  );
  const [selectedArtist, setSelectedArtist] = useState<string>("Any Master Artist");
  const [bookingDate, setBookingDate] = useState<string>("");
  const [bookingTime, setBookingTime] = useState<string>("11:00 AM");
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSuccess, setIsSuccess] = useState<boolean>(false);
  const [bookingRef, setBookingRef] = useState<string>("");

  if (!isOpen) return null;

  const timeSlots = [
    "11:00 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM", "6:00 PM", "7:00 PM"
  ];

  const selectedService = SERVICES_CATALOG.find(s => s.id === selectedServiceId) || SERVICES_CATALOG[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `AURA-${Math.floor(100000 + Math.random() * 900000)}`;
    setBookingRef(ref);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-brand-editorial-ink/60 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-2xl bg-brand-editorial-bg border border-brand-editorial-ink/10 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
        >
          {/* Header */}
          <div className="p-6 md:p-8 bg-brand-editorial-ink text-white flex items-center justify-between relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-brand-editorial-blush" />
                <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-brand-editorial-blush">
                  Bespoke Sanctuary Reservation
                </span>
              </div>
              <h3 className="font-serif text-3xl font-light italic">Reserve Your Aura Experience</h3>
            </div>
            <button
              onClick={onClose}
              className="relative z-10 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute -right-8 -bottom-8 w-36 h-36 bg-brand-editorial-accent/20 rounded-full blur-2xl" />
          </div>

          {/* Body */}
          <div className="p-6 md:p-8 overflow-y-auto space-y-6">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto bg-green-100 text-green-700 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="font-serif text-3xl text-brand-editorial-ink">Reservation Confirmed</h4>
                <p className="text-xs uppercase tracking-widest text-brand-editorial-accent font-bold">
                  Reference: #{bookingRef}
                </p>
                <div className="max-w-md mx-auto p-5 glass rounded-2xl border border-brand-editorial-ink/10 text-left text-sm space-y-2 mt-4">
                  <div className="flex justify-between">
                    <span className="text-brand-editorial-ink/60">Guest Name:</span>
                    <span className="font-semibold text-brand-editorial-ink">{name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-editorial-ink/60">Service:</span>
                    <span className="font-semibold text-brand-editorial-ink">{selectedService.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-editorial-ink/60">Artist:</span>
                    <span className="font-semibold text-brand-editorial-ink">{selectedArtist}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-editorial-ink/60">Scheduled:</span>
                    <span className="font-semibold text-brand-editorial-ink">{bookingDate || "Upcoming Day"} at {bookingTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-brand-editorial-ink/60">Price Estimate:</span>
                    <span className="font-semibold text-brand-editorial-ink">{selectedService.price}</span>
                  </div>
                </div>

                <p className="text-xs text-brand-editorial-ink/60 max-w-md mx-auto pt-2 italic">
                  A confirmation invitation has been prepared for {email || phone}. Our concierge will welcome you at 123 Atelier Square.
                </p>

                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="px-8 py-3 bg-brand-editorial-ink text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:bg-brand-editorial-accent transition-colors"
                  >
                    Done & Return to Atelier
                  </button>
                </div>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Select Service */}
                <div>
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-brand-editorial-ink mb-2">
                    1. Select Signature Service
                  </label>
                  <select
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-4 py-3 text-sm text-brand-editorial-ink focus:outline-none focus:border-brand-editorial-ink"
                    required
                  >
                    {SERVICES_CATALOG.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.category}) — {s.price} ({s.duration})
                      </option>
                    ))}
                  </select>
                  {selectedService && (
                    <p className="text-xs text-brand-editorial-ink/60 mt-2 italic px-1">
                      {selectedService.description}
                    </p>
                  )}
                </div>

                {/* 2. Select Stylist */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-brand-editorial-ink mb-2">
                      2. Master Artist Preference
                    </label>
                    <select
                      value={selectedArtist}
                      onChange={(e) => setSelectedArtist(e.target.value)}
                      className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-4 py-3 text-sm text-brand-editorial-ink focus:outline-none focus:border-brand-editorial-ink"
                    >
                      <option value="Any Master Artist">Any Available Master Artist</option>
                      {ARTISTS.map((a) => (
                        <option key={a.name} value={a.name}>
                          {a.name} — {a.role.split("&")[0]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-brand-editorial-ink mb-2">
                      3. Date & Time
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-3 py-3 text-xs text-brand-editorial-ink focus:outline-none focus:border-brand-editorial-ink"
                      />
                      <select
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-3 py-3 text-xs text-brand-editorial-ink focus:outline-none focus:border-brand-editorial-ink"
                      >
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* 3. Guest Details */}
                <div className="border-t border-brand-editorial-ink/10 pt-4 space-y-4">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-brand-editorial-ink">
                    4. Guest Information
                  </label>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name *"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-4 py-3 text-sm text-brand-editorial-ink placeholder:text-brand-editorial-ink/40 focus:outline-none focus:border-brand-editorial-ink"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number *"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-4 py-3 text-sm text-brand-editorial-ink placeholder:text-brand-editorial-ink/40 focus:outline-none focus:border-brand-editorial-ink"
                    />
                  </div>

                  <input
                    type="email"
                    placeholder="Email Address (for confirmation) *"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-4 py-3 text-sm text-brand-editorial-ink placeholder:text-brand-editorial-ink/40 focus:outline-none focus:border-brand-editorial-ink"
                  />

                  <textarea
                    rows={2}
                    placeholder="Special requests or beauty goals (e.g. sensitive skin, balayage consultation)"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-white/70 border border-brand-editorial-ink/15 rounded-xl px-4 py-3 text-sm text-brand-editorial-ink placeholder:text-brand-editorial-ink/40 focus:outline-none focus:border-brand-editorial-ink resize-none"
                  />
                </div>

                {/* Footer notes */}
                <div className="flex items-center gap-2 text-[10px] text-brand-editorial-ink/50 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-brand-editorial-accent shrink-0" />
                  <span>No payment required now. Pay securely upon completion of your ritual.</span>
                </div>

                {/* Submit */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-editorial-ink text-white font-bold uppercase tracking-[0.2em] text-xs rounded-xl hover:bg-brand-editorial-accent transition-all shadow-lg shadow-brand-editorial-ink/10"
                  >
                    Confirm My Reservation
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
