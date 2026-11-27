"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, 
  Send, 
  X, 
  RotateCcw, 
  CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

// Global event helpers
export const toggleCypherBot = () => {
  window.dispatchEvent(new Event("toggle-cypherbot"));
};

export const openCypherBot = () => {
  window.dispatchEvent(new Event("open-cypherbot"));
};

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  tags?: string[];
  tips?: string[];
}

const QUICK_PROMPTS = [
  { label: "Kick & 808 Glue", text: "How do I make my kick punch through a heavy 808 without low-end mud?" },
  { label: "Vocal Chain", text: "Give me the ideal vocal chain for clean, modern rap vocals." },
  { label: "-8 LUFS Master", text: "What mastering chain will get my track to -8 LUFS without distortion?" },
  { label: "Stereo Width", text: "How do I get wide synths and pads without phase cancellation?" },
];

function getBotResponse(userText: string): { text: string; tags: string[]; tips: string[] } {
  const lower = userText.toLowerCase();

  if (lower.includes("808") || lower.includes("kick") || lower.includes("low end") || lower.includes("muddy") || lower.includes("sub")) {
    return {
      text: "Separating Kick & 808:\n\n• Fundamental: If 808 is at 40Hz, tune kick fundamental to 65Hz–75Hz.\n• Dynamic Sidechain: Duck 808 at 50Hz–75Hz by -3dB on kick hits (5ms attack, 60ms release).\n• Mono Sub: Sum everything below 100Hz to mono.\n• Soft Clip: Shave 1dB–2dB of kick spikes with a soft clipper.",
      tags: ["LowEnd", "Sidechain", "808"],
      tips: [
        "Narrow notch (-2.5dB) at kick frequency on the 808",
        "Add subtle tape drive at 250Hz for phone speakers"
      ]
    };
  }

  if (lower.includes("vocal") || lower.includes("voice") || lower.includes("chain") || lower.includes("harsh")) {
    return {
      text: "Modern Vocal Chain Order:\n\n1. Surgical EQ: High-pass at 85Hz. Dip mud at 400Hz.\n2. Dynamic EQ: Tame harshness at 3.2kHz on loud peaks.\n3. Peak Comp: 1176 fast attack (4:1), 3dB gain reduction.\n4. Opto Comp: LA-2A smooth leveling for 1dB–2dB.\n5. Air Boost: +2dB shelf at 12kHz.\n6. De-Esser: 6.5kHz–8kHz sibilance control.",
      tags: ["VocalChain", "Compression", "DeEss"],
      tips: [
        "Always de-ess after boosting top-end air",
        "Use 35ms pre-delay on plate reverb so vocal stays upfront"
      ]
    };
  }

  if (lower.includes("master") || lower.includes("lufs") || lower.includes("loud") || lower.includes("distort")) {
    return {
      text: "Mastering for -8 LUFS (Club Punch):\n\n1. Headroom: Mix peaking at -6dB True Peak before mastering.\n2. Bus Comp: SSL style (30ms attack, auto release, 2dB reduction).\n3. Mid/Side EQ: Cut subs on Sides (<35Hz). +1dB air on Sides (>10kHz).\n4. Clipper: Soft-clip 1.5dB of drum spikes before the limiter.\n5. Limiter: Ceiling at -0.3dB True Peak with 4x oversampling.",
      tags: ["Mastering", "LUFS", "Clipper"],
      tips: [
        "Loudness comes from controlled dynamics in the mix",
        "A/B against reference tracks at matched volume"
      ]
    };
  }

  if (lower.includes("stereo") || lower.includes("width") || lower.includes("mono") || lower.includes("phase")) {
    return {
      text: "Stereo Width without Mono Loss:\n\n• Lock Lows: 20Hz–120Hz must remain dead center mono.\n• Micro-Pitch: Detune -6 cents left, +6 cents right on background vocals/synths.\n• Haas Caution: If delaying one side by 15ms, EQ sides differently to avoid comb filtering.\n• Check Phase: Keep correlation meter above +0.6.",
      tags: ["Stereo", "Phase", "MonoCheck"],
      tips: [
        "Always toggle master to mono to check lead presence",
        "Pan contrasting elements rather than widening everything"
      ]
    };
  }

  return {
    text: `Studio Engineering Analysis for "${userText}":\n\n1. Gain Staging: Ensure tracks peak at -12dB to -6dBFS before bus processing.\n2. Resonance Sweep: Hunt 300Hz–500Hz for boxiness and 2.5kHz–4kHz for harshness.\n3. Transient Control: Use transient shapers to increase punch without squashing dynamics.`,
    tags: ["GainStaging", "EQ", "Dynamics"],
    tips: [
      "Mix at conversational volume (70dB–75dB SPL) to preserve ear sensitivity",
      "Take 5-minute silence breaks every 40 minutes"
    ]
  };
}

export function CypherBotDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-0",
      sender: "bot",
      text: "Yo! I'm CypherBot. Ask me about 808/kick separation, vocal chains, stereo imaging, or hitting -8 LUFS club loudness.",
      timestamp: "Just now",
      tags: ["MixReady", "Mastering"],
      tips: ["Tap a quick prompt below or type your mix question"]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleToggle = () => setIsOpen((prev) => !prev);
    const handleOpen = () => setIsOpen(true);

    window.addEventListener("toggle-cypherbot", handleToggle);
    window.addEventListener("open-cypherbot", handleOpen);
    return () => {
      window.removeEventListener("toggle-cypherbot", handleToggle);
      window.removeEventListener("open-cypherbot", handleOpen);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `usr-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      timestamp: "Now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue("");
    setIsTyping(true);

    setTimeout(() => {
      const response = getBotResponse(text);
      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: response.text,
        timestamp: "Now",
        tags: response.tags,
        tips: response.tips,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
  };

  const handleReset = () => {
    setMessages([
      {
        id: `init-${Date.now()}`,
        sender: "bot",
        text: "Chat cleared. What stem, EQ dilemma, or master problem are you working through?",
        timestamp: "Just now",
        tags: ["FreshMix"],
      }
    ]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-void/80"
          />

          {/* Slide-over Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-[380px] bg-raised border-l border-line flex flex-col font-secondary"
          >
              {/* Drawer Header */}
              <div className="p-4 px-5 border-b border-line flex items-center justify-between bg-void/80">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-8 h-8 rounded-lg bg-white text-black flex items-center justify-center font-medium shadow-md">
                      <Bot size={16} />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-white ring-2 ring-black" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-caption font-medium font-primary text-white">
                        CypherBot
                      </h4>
                      <CheckCircle2 size={12} className="text-signal" />
                    </div>
                    <span className="text-caption text-fg-2 font-medium block">
                      Mix & Master AI
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={handleReset}
                    className="p-2 rounded-full hover:bg-raised-2 text-fg-2 hover:text-white transition-colors"
                    title="Clear Chat"
                  >
                    <RotateCcw size={14} />
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-full hover:bg-raised-2 text-fg-2 hover:text-white transition-colors"
                    title="Close"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Quick Idea Starters */}
              <div className="p-2.5 px-4 border-b border-line bg-void/80 flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
                {QUICK_PROMPTS.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(p.text)}
                    className="px-2.5 py-1 rounded-full bg-raised-2 hover:bg-white hover:text-black border border-line text-caption font-medium whitespace-nowrap transition-all text-fg-2"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* Message List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar text-caption">
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "flex flex-col max-w-[90%]",
                      msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                    )}
                  >
                    <div
                      className={cn(
                        "p-3.5 rounded-card leading-relaxed space-y-2",
                        msg.sender === "user"
                          ? "bg-white text-black font-semibold rounded-tr-xs shadow-md"
                          : "bg-raised-2 border border-line text-zinc-200 rounded-tl-xs"
                      )}
                    >
                      <p className="whitespace-pre-line text-caption leading-relaxed">{msg.text}</p>

                      {/* Tips */}
                      {msg.tips && msg.tips.length > 0 && (
                        <div className="pt-2 border-t border-line space-y-1">
                          <span className="text-caption font-medium text-fg-2 block font-primary">
                            Pro Tips:
                          </span>
                          <ul className="space-y-0.5 text-caption text-fg-2 font-medium">
                            {msg.tips.map((t, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <span className="text-white">•</span>
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Tags */}
                      {msg.tags && msg.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-1">
                          {msg.tags.map((t) => (
                            <span
                              key={t}
                              className="text-caption px-2 py-0.5 rounded-md bg-white/10 text-fg-2 font-medium"
                            >
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <span className="text-caption text-fg-3 font-medium mt-1 px-1">
                      {msg.sender === "user" ? "You" : "CypherBot"} • {msg.timestamp}
                    </span>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-1.5 p-3 rounded-lg bg-raised-2 border border-line w-fit"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-bounce" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-bounce [animation-delay:0.4s]" />
                    <span className="text-caption text-fg-2 font-medium ml-1">
                      Analyzing Mix...
                    </span>
                  </motion.div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Input Footer */}
              <div className="p-3.5 border-t border-line bg-void/80">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about 808s, vocal EQ, LUFS..."
                    className="flex-1 bg-raised-2 border border-line rounded-lg py-2.5 px-3 text-caption font-medium focus:outline-none focus:ring-1 focus:ring-white/20 text-white placeholder:text-fg-3"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    className="p-2.5 rounded-lg bg-white text-black font-medium hover:bg-zinc-200 transition-all disabled:opacity-30 disabled:hover:bg-white"
                  >
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    );
  }
