import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Calendar,
  Clock,
  Key,
  Check,
  ChevronDown,
  RotateCcw
} from "lucide-react";
import { askAuraConcierge, ChatMessage } from "../services/aiChatService";

interface ChatbotProps {
  onOpenBooking: (serviceName?: string) => void;
}

export default function Chatbot({ onOpenBooking }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: "Bonjour & welcome to Aura Atelier. I am your 24/7 luxury beauty concierge. How may I curate your experience today?",
      timestamp: "Just now",
      suggestedAction: {
        type: "open_booking",
        label: "📅 Book an Appointment",
      },
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [customKey, setCustomKey] = useState("");
  const [hasCustomKey, setHasCustomKey] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("aura_gemini_api_key");
    if (saved) {
      setCustomKey(saved);
      setHasCustomKey(true);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
    setIsLoading(true);

    try {
      const response = await askAuraConcierge(query, messages);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestedAction: response.suggestedAction,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `bot-err-${Date.now()}`,
        sender: "bot",
        text: "I am temporarily experiencing a connection hiccup, but our sanctuary remains open! Would you like to reserve directly?",
        timestamp: "Now",
        suggestedAction: {
          type: "open_booking",
          label: "📅 Open Booking System",
        },
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  const handleQuickPrompt = (prompt: string) => {
    handleSendMessage(prompt);
  };

  const handleSaveKey = () => {
    if (customKey.trim()) {
      localStorage.setItem("aura_gemini_api_key", customKey.trim());
      setHasCustomKey(true);
      setShowKeyModal(false);
      setMessages(prev => [
        ...prev,
        {
          id: `key-confirm-${Date.now()}`,
          sender: "bot",
          text: "✨ Custom Gemini AI key connected! Aura Concierge is now elevated with live multimodal intelligence.",
          timestamp: "Just now",
        }
      ]);
    } else {
      localStorage.removeItem("aura_gemini_api_key");
      setHasCustomKey(false);
      setShowKeyModal(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        {!isOpen && hasUnread && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="hidden sm:flex items-center gap-2 bg-brand-editorial-ink text-white px-4 py-2 rounded-full text-xs shadow-xl cursor-pointer border border-brand-editorial-blush/20"
            onClick={() => setIsOpen(true)}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-semibold tracking-wide">Concierge Online 24/7</span>
            <span className="text-[10px] text-brand-editorial-blush">Ask anything</span>
          </motion.div>
        )}

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-brand-editorial-ink text-white shadow-2xl flex items-center justify-center border-2 border-brand-editorial-blush/30 hover:border-brand-editorial-blush transition-all group"
          aria-label="Toggle Aura AI Concierge Chat"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <Sparkles className="w-6 h-6 text-brand-editorial-blush group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500" />
              </span>
            </>
          )}
        </motion.button>
      </div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[410px] h-[580px] max-h-[80vh] bg-brand-editorial-bg border border-brand-editorial-ink/15 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden glass"
          >
            {/* Header */}
            <div className="p-4 bg-brand-editorial-ink text-white flex items-center justify-between border-b border-brand-editorial-ink/20">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-editorial-accent to-brand-editorial-blush flex items-center justify-center text-brand-editorial-ink font-serif font-bold text-lg shadow-md">
                    A
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-brand-editorial-ink rounded-full" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-serif text-lg font-bold tracking-wide">Aura Concierge</h4>
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Live 24/7
                    </span>
                  </div>
                  <p className="text-[10px] text-brand-editorial-blush/80 font-medium tracking-wide">
                    {hasCustomKey ? "Gemini Pro Connected" : "Luxury AI Advisor"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => setShowKeyModal(true)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-brand-editorial-blush/70 hover:text-white transition-colors"
                  title="Configure Gemini API Key"
                >
                  <Key className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setMessages([
                      {
                        id: `reset-${Date.now()}`,
                        sender: "bot",
                        text: "Conversation refreshed. How can I assist you with your beauty rituals today?",
                        timestamp: "Now",
                        suggestedAction: {
                          type: "open_booking",
                          label: "📅 Book an Appointment",
                        },
                      },
                    ]);
                  }}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-brand-editorial-blush/70 hover:text-white transition-colors"
                  title="Reset conversation"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-white transition-colors"
                  title="Close chat"
                >
                  <ChevronDown className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Suggestions Chips */}
            <div className="px-4 py-2.5 bg-brand-editorial-blush/20 border-b border-brand-editorial-ink/5 overflow-x-auto flex gap-2 no-scrollbar">
              {[
                "Book Appointment 📅",
                "Pricing Menu 💎",
                "Hair Artistry ✂️",
                "Facial Rituals 🌸",
                "Bridal Packages 👰",
                "Hours & Location 📍",
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => handleQuickPrompt(chip)}
                  className="shrink-0 text-[10px] font-semibold uppercase tracking-wider px-3 py-1 bg-white/70 hover:bg-white text-brand-editorial-ink rounded-full border border-brand-editorial-ink/10 transition-all shadow-xs"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Chat Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3.5 leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-brand-editorial-ink text-white rounded-br-xs shadow-md"
                        : "bg-white/80 text-brand-editorial-ink rounded-bl-xs border border-brand-editorial-ink/10 shadow-xs"
                    }`}
                  >
                    <div className="whitespace-pre-line text-[13px]">{msg.text}</div>

                    {msg.suggestedAction && (
                      <div className="mt-2.5 pt-2 border-t border-brand-editorial-ink/10">
                        {msg.suggestedAction.type === "open_booking" && (
                          <button
                            onClick={() => onOpenBooking(msg.suggestedAction?.payload)}
                            className="w-full py-2 px-3 bg-brand-editorial-ink text-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-brand-editorial-accent transition-colors flex items-center justify-center gap-1.5 shadow-sm"
                          >
                            <Calendar className="w-3.5 h-3.5" />
                            {msg.suggestedAction.label}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="text-[9px] text-brand-editorial-ink/40 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2 bg-white/60 p-3 rounded-2xl w-fit border border-brand-editorial-ink/10 text-brand-editorial-ink/60 text-xs">
                  <Sparkles className="w-3.5 h-3.5 animate-spin text-brand-editorial-accent" />
                  <span>Aura Concierge is writing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Footer Input */}
            <div className="p-3 bg-white/70 border-t border-brand-editorial-ink/10">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Ask about rituals, bookings, prices..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isLoading}
                  className="flex-1 bg-white border border-brand-editorial-ink/15 rounded-full px-4 py-2.5 text-xs text-brand-editorial-ink placeholder:text-brand-editorial-ink/40 focus:outline-none focus:border-brand-editorial-ink"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim() || isLoading}
                  className="w-9 h-9 rounded-full bg-brand-editorial-ink text-white disabled:opacity-40 flex items-center justify-center hover:bg-brand-editorial-accent transition-colors shrink-0 shadow-sm"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2 px-2 text-[9px] text-brand-editorial-ink/40">
                <span>Instant responses • Always Live</span>
                <button
                  onClick={() => onOpenBooking()}
                  className="text-brand-editorial-accent font-bold hover:underline"
                >
                  Direct Booking Form
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gemini API Key Modal (Optional Configuration) */}
      <AnimatePresence>
        {showKeyModal && (
          <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowKeyModal(false)}
              className="fixed inset-0 bg-brand-editorial-ink/50 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-brand-editorial-bg p-6 rounded-3xl border border-brand-editorial-ink/15 shadow-2xl z-10 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Key className="w-5 h-5 text-brand-editorial-accent" />
                  <h4 className="font-serif text-xl text-brand-editorial-ink font-bold">
                    Gemini AI Integration
                  </h4>
                </div>
                <button
                  onClick={() => setShowKeyModal(false)}
                  className="text-brand-editorial-ink/50 hover:text-brand-editorial-ink"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-xs text-brand-editorial-ink/70 leading-relaxed">
                Aura Concierge runs <strong>24/7 seamlessly</strong> with its built-in offline intelligence engine. If you'd like to power it with a live Google Gemini API key for advanced natural language reasoning, paste it below:
              </p>

              <input
                type="password"
                placeholder="AIzaSy..."
                value={customKey}
                onChange={(e) => setCustomKey(e.target.value)}
                className="w-full bg-white border border-brand-editorial-ink/20 rounded-xl px-4 py-2.5 text-xs text-brand-editorial-ink focus:outline-none focus:border-brand-editorial-ink"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowKeyModal(false)}
                  className="px-4 py-2 text-xs text-brand-editorial-ink/70 hover:text-brand-editorial-ink font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveKey}
                  className="px-5 py-2 bg-brand-editorial-ink text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:bg-brand-editorial-accent transition-colors"
                >
                  Save Configuration
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
