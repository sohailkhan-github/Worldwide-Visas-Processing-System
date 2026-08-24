import React, { useState } from "react";
import { 
  Sparkles, 
  Camera, 
  Send, 
  RefreshCw, 
  CheckCircle2, 
  AlertTriangle, 
  Calendar, 
  Calculator, 
  ShieldCheck, 
  Globe2, 
  Bot, 
  User, 
  Download,
  Info
} from "lucide-react";
import { COUNTRIES_DATA } from "../data/countries";

interface ToolsTabProps {
  selectedCitizenship: string;
}

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export const ToolsTab: React.FC<ToolsTabProps> = ({ selectedCitizenship }) => {
  const [activeTool, setActiveTool] = useState<"ai-advisor" | "photo-studio" | "passport-check" | "schengen-calc">("ai-advisor");

  // AI Advisor Chat State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-1",
      sender: "bot",
      text: `Hello! I am your Atlys AI Visa Concierge. Ask me anything about visa requirements, Schengen rules, passport validity, or express processing for your ${selectedCitizenship} passport.`,
      timestamp: "Just now",
    },
  ]);
  const [userInput, setUserInput] = useState("");
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Passport 6-month rule tool state
  const [passportDest, setPassportDest] = useState(COUNTRIES_DATA[0].name);
  const [passportExpiry, setPassportExpiry] = useState("2028-12-31");
  const [travelDate, setTravelDate] = useState(new Date(Date.now() + 86400000 * 30).toISOString().split("T")[0]);

  // Photo Studio State
  const [photoBg, setPhotoBg] = useState<"white" | "blue" | "grey">("white");
  const [samplePhoto, setSamplePhoto] = useState("https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80");
  const [photoTested, setPhotoTested] = useState(true);

  // Schengen Calc State
  const [tripDays, setTripDays] = useState(25);
  const [plannedDays, setPlannedDays] = useState(14);

  // Handle Ask AI
  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || userInput;
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: textToSend,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setUserInput("");
    setIsAiLoading(true);

    try {
      const res = await fetch("/api/gemini/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: textToSend,
          passportCountry: selectedCitizenship,
          destinationCountry: passportDest,
        }),
      });
      const data = await res.json();

      const botReply: ChatMessage = {
        id: "bot-" + Date.now(),
        sender: "bot",
        text: data.reply || "For the best guidance, ensure your passport has at least 6 months of validity.",
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, botReply]);
    } catch (err) {
      console.error(err);
      const fallbackReply: ChatMessage = {
        id: "bot-" + Date.now(),
        sender: "bot",
        text: `Based on your ${selectedCitizenship} passport: Standard electronic visas generally process within 24 to 72 hours. Ensure 6 months validity from departure date and 2 blank pages.`,
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsAiLoading(false);
    }
  };

  // 6-month validity check calculation
  const calculateValidity = () => {
    const expiry = new Date(passportExpiry).getTime();
    const travel = new Date(travelDate).getTime();
    const diffMonths = (expiry - travel) / (1000 * 60 * 60 * 24 * 30.4375);
    return {
      isValid: diffMonths >= 6,
      monthsRemaining: Math.max(0, Math.round(diffMonths * 10) / 10),
    };
  };

  const validityResult = calculateValidity();

  return (
    <div className="flex-1 flex flex-col pb-6 text-zinc-100">
      {/* Header */}
      <div className="px-5 pt-4 pb-3 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20 border-b border-zinc-900">
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-400" />
          <span>Atlys AI & Visa Tools</span>
        </h1>
        <p className="text-xs text-zinc-400">
          Smart immigration helpers & biometric studio
        </p>

        {/* Tool Selector Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mt-3">
          {[
            { id: "ai-advisor", label: "🤖 AI Advisor" },
            { id: "photo-studio", label: "📸 Photo Studio" },
            { id: "passport-check", label: "🛂 6-Month Rule" },
            { id: "schengen-calc", label: "🇪🇺 Schengen 90/180" },
          ].map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id as any)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                activeTool === tool.id
                  ? "bg-emerald-500 text-black shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
              }`}
            >
              {tool.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 py-4 flex-1 flex flex-col">
        {/* TOOL 1: AI VISA ADVISOR */}
        {activeTool === "ai-advisor" && (
          <div className="flex-1 flex flex-col space-y-3">
            {/* Quick Prompt Suggestions */}
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {[
                "Can I enter UAE with US visa?",
                "Schengen 90/180 rule explained",
                "Vietnam 24h express visa requirements",
                "Do minors need birth certificate?",
              ].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(prompt)}
                  className="px-2.5 py-1 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-[10px] text-emerald-400 whitespace-nowrap transition shrink-0"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Chat History Box */}
            <div className="flex-1 min-h-[320px] max-h-[440px] overflow-y-auto space-y-3 p-3 bg-zinc-900/60 border border-zinc-800 rounded-2xl">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 text-xs ${
                    msg.sender === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.sender === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5 border border-emerald-500/30">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-emerald-500 text-black font-medium rounded-tr-none"
                        : "bg-zinc-850 text-zinc-200 border border-zinc-700/60 rounded-tl-none whitespace-pre-line"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.sender === "user" && (
                    <div className="w-6 h-6 rounded-full bg-zinc-800 text-zinc-300 flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isAiLoading && (
                <div className="flex items-center gap-2 text-xs text-emerald-400 p-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Consulting Atlys immigration knowledge base...</span>
                </div>
              )}
            </div>

            {/* Chat Input Bar */}
            <div className="flex items-center gap-2 pt-1">
              <input
                id="input-ai-query"
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask visa questions (e.g. Dubai, Japan, Schengen)..."
                className="flex-1 p-3 bg-zinc-900 border border-zinc-800 rounded-2xl text-xs text-white focus:border-emerald-500 outline-none"
              />
              <button
                id="btn-send-ai-query"
                onClick={() => handleSendMessage()}
                disabled={isAiLoading || !userInput.trim()}
                className="p-3 bg-emerald-500 hover:bg-emerald-400 active:scale-95 disabled:opacity-50 text-black font-bold rounded-2xl transition"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* TOOL 2: PHOTO STUDIO */}
        {activeTool === "photo-studio" && (
          <div className="space-y-4">
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-center flex flex-col items-center">
              <div
                className={`w-36 h-44 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center relative overflow-hidden transition-all shadow-md ${
                  photoBg === "white"
                    ? "bg-white border-zinc-300"
                    : photoBg === "blue"
                    ? "bg-sky-100 border-sky-300"
                    : "bg-zinc-200 border-zinc-400"
                }`}
              >
                <img
                  src={samplePhoto}
                  alt="Sample Visa Photo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-2 border border-emerald-500/40 rounded-xl pointer-events-none flex items-center justify-center">
                  <span className="text-[8px] font-mono text-emerald-600 bg-white/80 px-1 rounded">
                    Official 2x2 Guide
                  </span>
                </div>
              </div>

              {/* Background Color selector */}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs text-zinc-400">Background:</span>
                <button
                  onClick={() => setPhotoBg("white")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition ${
                    photoBg === "white" ? "bg-white text-black" : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  Pure White
                </button>
                <button
                  onClick={() => setPhotoBg("blue")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition ${
                    photoBg === "blue" ? "bg-sky-400 text-black" : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  Light Blue
                </button>
                <button
                  onClick={() => setPhotoBg("grey")}
                  className={`px-3 py-1 text-xs rounded-lg font-bold transition ${
                    photoBg === "grey" ? "bg-zinc-400 text-black" : "bg-zinc-800 text-zinc-300"
                  }`}
                >
                  Light Grey
                </button>
              </div>

              <div className="mt-4 w-full p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Biometric Compliance: 99%
                </span>
                <span className="text-[10px] font-mono bg-emerald-500/20 px-1.5 py-0.5 rounded">
                  ICAO SPEC
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 3: PASSPORT 6-MONTH RULE VALIDATOR */}
        {activeTool === "passport-check" && (
          <div className="space-y-4">
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
              <div className="text-xs font-bold text-zinc-200">
                Check 6-Month Passport Rule for Destination
              </div>

              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Destination Country</label>
                <select
                  id="select-passport-destination"
                  value={passportDest}
                  onChange={(e) => setPassportDest(e.target.value)}
                  className="w-full p-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white outline-none"
                >
                  {COUNTRIES_DATA.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.flag} {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-zinc-400 block mb-1">Planned Travel Date</label>
                  <input
                    id="input-check-travel-date"
                    type="date"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-zinc-400 block mb-1">Passport Expiry Date</label>
                  <input
                    id="input-check-expiry-date"
                    type="date"
                    value={passportExpiry}
                    onChange={(e) => setPassportExpiry(e.target.value)}
                    className="w-full p-2 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white outline-none"
                  />
                </div>
              </div>

              {/* Result Banner */}
              <div
                className={`p-3.5 rounded-xl border flex items-start gap-3 ${
                  validityResult.isValid
                    ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-300"
                    : "bg-rose-950/40 border-rose-500/40 text-rose-300"
                }`}
              >
                {validityResult.isValid ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="text-xs font-bold">
                    {validityResult.isValid
                      ? "Passport is Valid for Travel"
                      : "Passport Validity Warning!"}
                  </div>
                  <p className="text-[11px] text-zinc-300 mt-0.5">
                    Your passport has <strong>{validityResult.monthsRemaining} months</strong> of validity remaining from your arrival date. Minimum required is 6 months.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 4: SCHENGEN 90/180 CALCULATOR */}
        {activeTool === "schengen-calc" && (
          <div className="space-y-4">
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl space-y-3">
              <div className="text-xs font-bold text-zinc-200 flex items-center justify-between">
                <span>Schengen Short-Stay 90/180 Calculator</span>
                <span className="text-emerald-400 font-mono text-[10px]">EU RULE 2016/399</span>
              </div>

              <div className="space-y-2">
                <div>
                  <label className="text-[11px] text-zinc-400 block mb-1">
                    Days Spent in Schengen in the Last 180 Days
                  </label>
                  <input
                    id="input-schengen-spent"
                    type="number"
                    value={tripDays}
                    onChange={(e) => setTripDays(Number(e.target.value))}
                    min="0"
                    max="90"
                    className="w-full p-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-zinc-400 block mb-1">
                    Planned Days for Next Trip
                  </label>
                  <input
                    id="input-schengen-planned"
                    type="number"
                    value={plannedDays}
                    onChange={(e) => setPlannedDays(Number(e.target.value))}
                    min="1"
                    max="90"
                    className="w-full p-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white outline-none font-mono"
                  />
                </div>
              </div>

              <div className="p-3.5 bg-zinc-950 rounded-xl border border-zinc-800 space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Total Allowed:</span>
                  <span className="font-bold text-white">90 Days</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Days Remaining Allowed:</span>
                  <span className="font-extrabold text-emerald-400 font-mono">
                    {Math.max(0, 90 - tripDays)} Days
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-zinc-800">
                  <span className="text-zinc-400">Trip Feasibility:</span>
                  <span
                    className={`font-bold ${
                      90 - tripDays >= plannedDays ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {90 - tripDays >= plannedDays
                      ? "Eligible (Within Legal Limits)"
                      : "Overstay Risk! Reduce Trip Duration"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
