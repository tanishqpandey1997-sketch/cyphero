"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Bot, 
  Send, 
  Sliders, 
  Disc3, 
  CheckCircle2, 
  RotateCcw, 
  Music, 
  SlidersHorizontal,
  Flame,
  Radio,
  FileAudio,
  Activity,
  Layers,
  Check
} from "lucide-react";
import { cn } from "@/lib/utils";

// --- Types & Helper Data ---

interface Message {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  tags?: string[];
  tips?: string[];
}

const QUICK_PROMPTS = [
  {
    label: "Kick & 808 Low-End Glue",
    prompt: "How do I make my kick punch through a heavy 808 without muddying the low end?",
    category: "lowend",
  },
  {
    label: "Radio-Ready Vocal Chain",
    prompt: "Give me the ideal vocal chain for clean, crisp rap vocals that sit forward in the mix.",
    category: "vocals",
  },
  {
    label: "Mastering for -8 LUFS",
    prompt: "What mastering chain will get my track to -8 LUFS without audible distortion or squashing dynamics?",
    category: "mastering",
  },
  {
    label: "Stereo Width & Mono Check",
    prompt: "How do I get maximum stereo width on pads and synths without causing mono phase cancellation?",
    category: "stereo",
  },
];

const MIXING_PRESETS = [
  {
    id: "p1",
    name: "Drill 808 & Kick Lock",
    focus: "Sidechain & Soft Clipping",
    target: "50Hz Kick / 35Hz Sub",
    icon: Flame,
  },
  {
    id: "p2",
    name: "Warm Neo-Soul Master",
    focus: "Analog Tape & 250Hz Warmth",
    target: "-12 LUFS Dynamic",
    icon: Music,
  },
  {
    id: "p3",
    name: "Boom Bap 12-Bit Crunch",
    focus: "SP1200 Drive & Fast Glue",
    target: "MPC Mid Presence",
    icon: SlidersHorizontal,
  },
  {
    id: "p4",
    name: "Crisp Modern Vocal Air",
    focus: "12kHz+ Shelf & Optical Opto",
    target: "3:1 Ratio / 2dB GR",
    icon: Radio,
  },
];

const LUFS_TARGETS = [
  { platform: "Spotify / Apple Music", target: "-14 LUFS", truePeak: "-1.0 dB TP", range: "Wide Dynamic" },
  { platform: "Club / Trap / Drill", target: "-8 to -7 LUFS", truePeak: "-0.2 dB TP", range: "Hard Clamped" },
  { platform: "YouTube / Video", target: "-13 LUFS", truePeak: "-1.0 dB TP", range: "Standard" },
  { platform: "SoundCloud Free", target: "-9 LUFS", truePeak: "-0.3 dB TP", range: "Punchy" },
];

function getBotResponse(userText: string): { text: string; tags: string[]; tips: string[] } {
  const lower = userText.toLowerCase();

  if (lower.includes("808") || lower.includes("kick") || lower.includes("low end") || lower.includes("muddy") || lower.includes("sub")) {
    return {
      text: "To achieve surgical separation between your Kick and 808:\n\n1. Frequency Allocation: Decide who owns the fundamental. If your 808 lives at 35Hz–55Hz, pitch your kick's fundamental to hit at 65Hz–75Hz.\n2. Dynamic Sidechain: Put a dynamic EQ (like FabFilter Pro-MB or Nova) on the 808, sidechained to the kick. Duck ONLY 50Hz–80Hz by -3dB to -5dB with a 5ms attack and 80ms release.\n3. Mono Below 100Hz: Ensure everything under 100Hz is summed to strict mono to avoid phase smear across playback systems.\n4. Soft Clipping: Run the master or drum bus through a soft clipper with 1dB–2dB of drive to catch transients before your final limiter.",
      tags: ["Low-End", "Sidechain", "808", "Phase-Alignment"],
      tips: [
        "Cut 808 fundamental frequency out of the kick with a narrow bell (-3dB)",
        "Use tape saturation on the 808's 200Hz–400Hz harmonics for phone-speaker audibility",
        "Keep kick release short so the 808 sustain has breathing room"
      ]
    };
  }

  if (lower.includes("vocal") || lower.includes("voice") || lower.includes("harsh") || lower.includes("de-ess") || lower.includes("chain")) {
    return {
      text: "Here is the industry-standard modern Rap & Vocal chain for clarity, presence, and punch:\n\n1. Surgical Clean-Up: High-pass at 80Hz–100Hz (18dB/oct). Dip out boxiness at 350Hz–500Hz with a narrow Q.\n2. Dynamic EQ: Tame harsh resonances at 2.8kHz–4.2kHz dynamically so they only suppress when the artist belts.\n3. Serial Compression:\n   • Fast peak compressor (1176 style): 4:1 ratio, fastest attack, fast release, 2dB–4dB gain reduction.\n   • Slow opto compressor (LA-2A style): 2:1 ratio, smooth 1dB–2dB reduction for consistent leveling.\n4. Tone Shaping: Pultec-style high shelf boost at 12kHz or 16kHz for expensive 'air'.\n5. De-Esser: Placed right after the high boost to control sibilance between 6kHz–9kHz.\n6. Spatial Effects: Route to parallel aux tracks — 1/8d stereo delay with 30% feedback and a Plate reverb with 35ms pre-delay.",
      tags: ["Vocal-Chain", "Serial-Compression", "Air-Shelf", "De-Essing"],
      tips: [
        "Always de-ess after boosting high frequencies, never before",
        "Use 30ms-40ms pre-delay on reverb so dry vocals remain in front of the listener",
        "Use parallel saturation (Decapitator / Saturn) blended at 15% for analog warmth"
      ]
    };
  }

  if (lower.includes("master") || lower.includes("lufs") || lower.includes("loud") || lower.includes("limiter") || lower.includes("distort")) {
    return {
      text: "To hit competitive club loudness (-8 LUFS) while keeping your transients crisp:\n\n1. Headroom in the Mix: Make sure your unmastered mix peaks around -6dB True Peak with zero red-lining on individual tracks.\n2. Bus Compression: SSL G-Master Buss Compressor — 2:1 or 4:1 ratio, 30ms attack (preserves drum punch), auto release, aim for only 1.5dB to 2.5dB needle bounce.\n3. Mid/Side Equalization: Cut sub lows (<30Hz) on the Sides. Boost 10kHz+ subtly on the Sides for panoramic width.\n4. Clipping Before Limiting: Insert a transparent soft clipper (StandardCLIP or K-Clip) to shave off the top 1.5dB of drum spikes before the limiter has to work.\n5. True Peak Limiting: Set ceiling to -0.3 dB True Peak with 4x oversampling engaged to eliminate inter-sample peaks upon MP3/AAC compression.",
      tags: ["Mastering", "LUFS", "Soft-Clipping", "True-Peak"],
      tips: [
        "Loudness happens in the mix, not just the master limiter",
        "Check your crest factor: 8dB–10dB dynamic range is ideal for modern punchy masters",
        "A/B test against a volume-matched reference track at the exact same LUFS"
      ]
    };
  }

  if (lower.includes("stereo") || lower.includes("width") || lower.includes("mono") || lower.includes("phase")) {
    return {
      text: "Achieving deep stereo panorama without ruining mono translation:\n\n1. Keep Bass in Mono: Center 20Hz–120Hz 100% in the phantom center. Bass frequencies out of phase cause total cancellation in clubs and phones.\n2. Haas Effect Caution: If delaying one channel by 10ms–25ms for width, EQ both sides slightly differently (e.g. +1dB at 3kHz on left, +1dB at 5kHz on right) to prevent comb filtering.\n3. Micro-Pitch Shifting: Detune Left by -6 cents and Right by +6 cents on background vocals, synths, and guitar layers for massive stereo space without phase loss.\n4. Correlation Meter: Keep your phase meter consistently between +0.5 and +1.0. If it drops near 0 or into negative, mute widened elements and inspect.",
      tags: ["Stereo-Imaging", "Phase-Correlation", "Mid-Side", "Mono-Check"],
      tips: [
        "Always toggle your master output to mono to verify the lead vocal and snare don't disappear",
        "Pan contrasting elements instead of widening everything (e.g. hi-hats left, shaker right)",
        "Use stereo delay sends rather than insert stereo wideners"
      ]
    };
  }

  // Default intelligent music engineering response
  return {
    text: `Here is the audio engineering breakdown for "${userText}":\n\n1. Dynamic Balance: Check your Gain Staging first. Ensure your instrument busses leave -6dBFS of headroom before hitting the mix bus.\n2. Spectral Carving: Sweep with an EQ (high Q, +6dB) to hunt down ringing resonances between 300Hz–600Hz (mud) and 2.5kHz–4kHz (ear fatigue). Notch out problem spots with -2.5dB.\n3. Transients vs. Sustain: Use transient shapers to increase attack on percussive elements rather than over-compressing.\n4. Space & Dimension: Keep dry signals intimate in the center, and use aux stereo sends for plates, halls, and ping-pong delays to avoid washing out the lead rhythm.`,
    tags: ["Gain-Staging", "Frequency-Carving", "Dynamics", "Mix-Presence"],
    tips: [
      "Mix at low volumes (70-75dB SPL) to prevent your ears from fatiguing prematurely",
      "Listen through laptop or smartphone speakers before calling any mix finished",
      "Take a 10-minute silence break every 45 minutes of critical listening"
    ]
  };
}

export function CypherBotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-0",
      sender: "bot",
      text: "Yo! I'm CypherBot, your AI audio engineer & mastering assistant. Ask me anything about mixing 808s, vocal chains, stereo widening, or hitting clean LUFS targets for streaming and club systems.",
      timestamp: "Just now",
      tags: ["Mix-Ready", "Mastering", "Acoustics"],
      tips: [
        "Select a quick prompt below or type your track problem",
        "Ask about specific plugin chains, EQ cuts, or compressor settings",
        "Reference your genre: Trap, Boom Bap, Drill, R&B, or Lo-Fi"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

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
    }, 800);
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: "m-init",
        sender: "bot",
        text: "Chat cleared. What stem, mix dilemma, or mastering question are you working through right now?",
        timestamp: "Just now",
        tags: ["Fresh-Session", "Studio-Ready"],
      }
    ]);
  };

  return (
    <div className="flex flex-col">

      <div className="page-container !max-w-[1280px] pt-6 md:pt-10 flex gap-12 items-start">
        {/* Left Sidebar (Mixing Presets & Quick Guides) */}
        <div className="w-80 hidden xl:block sticky top-24 h-fit space-y-8 font-secondary">
          {/* Engineering Presets */}
          <div className="p-8 bg-raised border border-line rounded-card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-caption font-medium font-primary flex items-center gap-2">
                <Sliders size={14} />
                Studio Presets
              </h2>
              <span className="text-caption text-fg-3 font-medium">
                Quick Load
              </span>
            </div>

            <div className="space-y-3">
              {MIXING_PRESETS.map((preset) => (
                <div
                  key={preset.id}
                  onClick={() => handleSendMessage(`Break down the recommended chain and settings for "${preset.name}". Focus on ${preset.focus}.`)}
                  className="p-3.5 rounded-card bg-raised-2 border border-line hover:border-line-strong hover:bg-raised-2 transition-all cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-raised-2 flex items-center justify-center border border-line group-hover:bg-white group-hover:text-black transition-colors text-fg-2">
                      <preset.icon size={16} />
                    </div>
                    <div className="overflow-hidden">
                      <h4 className="text-caption font-medium font-primary text-white truncate">
                        {preset.name}
                      </h4>
                      <span className="text-caption text-fg-2 block font-medium truncate">
                        {preset.focus}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Pre-Flight Mix Checklist */}
          <div className="p-8 bg-raised border border-line rounded-card space-y-4">
            <h3 className="text-caption font-medium font-primary flex items-center gap-2">
              <Activity size={14} />
              Mix Pre-Flight
            </h3>
            <ul className="text-caption space-y-2.5 text-fg-2 font-medium leading-relaxed">
              <li className="flex items-center gap-2">
                <Check size={12} className="text-white shrink-0" />
                <span>Headroom: -6dB True Peak before master bus</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={12} className="text-white shrink-0" />
                <span>Sub Frequencies: 100% Mono below 100Hz</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={12} className="text-white shrink-0" />
                <span>Vocal Sibilance: Controlled between 6k-8kHz</span>
              </li>
              <li className="flex items-center gap-2">
                <Check size={12} className="text-white shrink-0" />
                <span>Phase: Correlation stays between +0.5 & +1.0</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Center Chatbot Workspace */}
        <div className="flex-1 flex flex-col h-[750px] bg-raised border border-line rounded-card overflow-hidden group hover:border-line transition-colors">
          {/* Header Bar */}
          <div className="p-6 md:px-8 border-b border-line flex items-center justify-between bg-void/80 font-secondary">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-card bg-white text-black flex items-center justify-center font-medium">
                  <Bot size={22} />
                </div>
                <div className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-white ring-2 ring-black" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-body font-medium font-primary">
                    CypherBot
                  </h3>
                  <CheckCircle2 size={14} className="text-signal" />
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-caption font-medium text-fg-2">
                    AI Studio Engine
                  </span>
                </div>
                <span className="text-caption text-fg-2 font-medium">
                  Mix & Master Specialist • Active Studio Mode
                </span>
              </div>
            </div>

            <button
              onClick={handleResetChat}
              className="p-2.5 rounded-full bg-raised-2 hover:bg-white hover:text-black border border-line transition-all text-fg-2"
              title="Reset Conversation"
            >
              <RotateCcw size={16} />
            </button>
          </div>

          {/* Quick Idea Starters */}
          <div className="px-6 md:px-8 py-3 border-b border-line bg-void/80 flex items-center gap-2 overflow-x-auto custom-scrollbar font-secondary">
            <span className="text-caption font-medium text-fg-3 whitespace-nowrap">
              Quick Ideas:
            </span>
            {QUICK_PROMPTS.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(item.prompt)}
                className="px-3 py-1.5 rounded-full bg-raised-2 hover:bg-white hover:text-black border border-line text-caption font-medium whitespace-nowrap transition-all text-fg-2"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Message Thread */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 custom-scrollbar font-secondary">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "flex flex-col max-w-[85%]",
                  msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
                )}
              >
                <div
                  className={cn(
                    "p-5 rounded-card text-caption leading-relaxed space-y-3",
                    msg.sender === "user"
                      ? "bg-white text-black font-semibold rounded-tr-sm shadow-xl"
                      : "bg-raised-2 border border-line text-zinc-200 rounded-tl-sm "
                  )}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {/* Tips Box if available */}
                  {msg.tips && msg.tips.length > 0 && (
                    <div className="pt-3 border-t border-line space-y-1.5">
                      <span className="text-caption font-medium text-fg-2 block font-primary">
                        Pro Engineering Tips:
                      </span>
                      <ul className="space-y-1 text-caption text-fg-2 font-medium">
                        {msg.tips.map((tip, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-white">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tags */}
                  {msg.tags && msg.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {msg.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-caption px-2.5 py-0.5 rounded-md bg-white/10 text-fg-2 font-medium"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <span className="text-caption text-fg-3 font-medium mt-1.5 px-2">
                  {msg.sender === "user" ? "You" : "CypherBot"} • {msg.timestamp}
                </span>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-2 p-4 rounded-card bg-raised-2 border border-line w-fit"
              >
                <div className="w-2 h-2 rounded-full bg-white animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.2s]" />
                <div className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.4s]" />
                <span className="text-caption text-fg-2 font-medium ml-2">
                  Analyzing Audio Stems...
                </span>
              </motion.div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Input Bar */}
          <div className="p-4 md:p-6 border-t border-line bg-void/80 font-secondary">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-3"
            >
              <div className="relative flex-1">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask CypherBot about kick punch, vocal chains, mastering targets, or stereo imaging..."
                  className="w-full bg-raised-2 border border-line rounded-card py-3.5 pl-4 pr-12 text-caption font-medium focus:outline-none focus:ring-1 focus:ring-white/20 focus:bg-white/10 transition-all text-white placeholder:text-fg-3"
                />
                <button
                  type="button"
                  onClick={() => handleSendMessage("Analyze my frequency balance: Kick at 60Hz, 808 at 40Hz, Vocals peaking at 3kHz. What should I tweak?")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-fg-3 hover:text-white transition-colors"
                  title="Simulate Stem Input"
                >
                  <FileAudio size={16} />
                </button>
              </div>

              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="p-3.5 rounded-card bg-white text-black font-medium hover:bg-zinc-200 active:scale-95 transition-all disabled:opacity-40 disabled:hover:bg-white"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Right Sidebar (LUFS Targets & Frequency Cheat Sheet) */}
        <div className="w-80 hidden lg:block sticky top-24 h-fit space-y-8 font-secondary">
          {/* Target Streaming LUFS */}
          <div className="p-8 bg-raised border border-line rounded-card space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-caption font-medium font-primary flex items-center gap-2">
                <Disc3 size={14} />
                Loudness Targets
              </h2>
              <span className="text-caption text-fg-3 font-medium">
                LUFS Guide
              </span>
            </div>

            <div className="space-y-4">
              {LUFS_TARGETS.map((t, idx) => (
                <div key={idx} className="p-3.5 rounded-card bg-raised-2 border border-line space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-caption font-medium text-white font-primary">
                      {t.platform}
                    </span>
                    <span className="text-caption font-medium text-white px-2 py-0.5 rounded-md bg-white/10">
                      {t.target}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-caption text-fg-2 font-medium">
                    <span>True Peak: {t.truePeak}</span>
                    <span>{t.range}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Master Bus Processing Order */}
          <div className="relative p-8 rounded-card border border-line bg-raised space-y-4">
            <h3 className="text-caption font-medium font-primary flex items-center gap-2">
              <Layers size={14} />
              Mastering Signal Path
            </h3>
            <ol className="text-caption space-y-2 text-fg-2 font-medium leading-relaxed">
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-white text-caption">1</span>
                <span>Subtractive EQ (Cut sub &lt;25Hz)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-white text-caption">2</span>
                <span>Glue Compression (SSL 2:1, 30ms attack)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-white text-caption">3</span>
                <span>Analog Tape / Harmonic Saturation</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-white text-caption">4</span>
                <span>Soft Clipper (Catch top 1.5dB peaks)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-white text-caption">5</span>
                <span>True Peak Limiter (-0.3dB Ceiling)</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
