import React, { useState } from "react";
import { 
  Search, 
  Sparkles, 
  ShieldCheck, 
  Clock, 
  ChevronRight, 
  Camera, 
  ScanLine, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Globe2, 
  Flame, 
  Zap, 
  Plane,
  X,
  Building2,
  Lock
} from "lucide-react";
import { CountryVisaInfo } from "../types";
import { COUNTRIES_DATA, POPULAR_CITIZENSHIPS } from "../data/countries";

interface HomeTabProps {
  onSelectCountry: (country: CountryVisaInfo) => void;
  onOpenPassportScanner: () => void;
  onOpenPhotoStudio: () => void;
  onOpenAiAdvisor: () => void;
  selectedCitizenship: string;
  onChangeCitizenship: (citizenship: string) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  onSelectCountry,
  onOpenPassportScanner,
  onOpenPhotoStudio,
  onOpenAiAdvisor,
  selectedCitizenship,
  onChangeCitizenship,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showCitizenshipModal, setShowCitizenshipModal] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"all" | "express" | "popular" | "asia" | "europe">("all");

  const currentCitizenshipObj = POPULAR_CITIZENSHIPS.find(
    (c) => c.name.toLowerCase() === selectedCitizenship.toLowerCase()
  ) || POPULAR_CITIZENSHIPS[0];

  // Filter countries based on search and selected category
  const filteredCountries = COUNTRIES_DATA.filter((country) => {
    const matchesSearch =
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (activeCategory === "express") {
      return country.guaranteedDeliveryDays <= 1 || country.primaryProcessingTime.includes("Hour");
    }
    if (activeCategory === "popular") {
      return country.tags.includes("Most Popular") || country.zeroRejectionRate >= 99.5;
    }
    if (activeCategory === "asia") {
      return country.continent === "Asia" || country.continent === "Middle East";
    }
    if (activeCategory === "europe") {
      return country.continent === "Europe";
    }
    return true;
  });

  const expressCountries = COUNTRIES_DATA.filter(
    (c) => c.guaranteedDeliveryDays <= 1 || c.primaryProcessingTime.includes("Hour")
  );

  return (
    <div className="flex-1 flex flex-col pb-6 text-zinc-100">
      {/* Top Atlys Header */}
      <div className="px-5 pt-3 pb-2 flex items-center justify-between border-b border-zinc-900/60 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-[0_0_12px_rgba(16,185,129,0.3)]">
            <span className="text-black font-black text-lg tracking-tighter">A</span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg tracking-tight text-white">atlys</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            </div>
          </div>
        </div>

        {/* Citizenship Selector Pill */}
        <button
          id="btn-select-citizenship"
          onClick={() => setShowCitizenshipModal(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-full text-xs text-zinc-200 transition active:scale-95 shadow-sm"
        >
          <span className="text-sm">{currentCitizenshipObj.flag}</span>
          <span className="font-medium truncate max-w-[90px]">{currentCitizenshipObj.name}</span>
          <ChevronRight className="w-3.5 h-3.5 text-zinc-400 rotate-90" />
        </button>
      </div>

      {/* Hero Headline & Search */}
      <div className="px-5 pt-4 pb-3">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400 mb-1">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>ON-TIME GUARANTEE • 99.4% APPROVAL</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight">
          Visas on time. <br />
          <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
            Guaranteed.
          </span>
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Get official e-visas in minutes. 100% refund if your visa is delayed.
        </p>

        {/* Search Bar */}
        <div className="mt-4 relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            id="input-search-destination"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 150+ countries (e.g. Dubai, Vietnam, Japan)..."
            className="w-full pl-10 pr-10 py-3 bg-zinc-900/90 border border-zinc-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-2xl text-sm placeholder:text-zinc-500 text-zinc-100 outline-none shadow-inner transition"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Action Tools Cards */}
      <div className="px-5 py-2 grid grid-cols-3 gap-2.5">
        <button
          id="quick-action-scan-passport"
          onClick={onOpenPassportScanner}
          className="flex flex-col items-center text-center p-3 bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800/90 rounded-2xl transition active:scale-95 group shadow-sm"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mb-1.5 group-hover:scale-105 transition">
            <ScanLine className="w-4.5 h-4.5" />
          </div>
          <span className="text-[11px] font-semibold text-zinc-200">Scan Passport</span>
          <span className="text-[9px] text-zinc-400">Auto-fill in 3s</span>
        </button>

        <button
          id="quick-action-photo-maker"
          onClick={onOpenPhotoStudio}
          className="flex flex-col items-center text-center p-3 bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800/90 rounded-2xl transition active:scale-95 group shadow-sm"
        >
          <div className="w-9 h-9 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center mb-1.5 group-hover:scale-105 transition">
            <Camera className="w-4.5 h-4.5" />
          </div>
          <span className="text-[11px] font-semibold text-zinc-200">Visa Photo</span>
          <span className="text-[9px] text-zinc-400">AI Background</span>
        </button>

        <button
          id="quick-action-ai-advisor"
          onClick={onOpenAiAdvisor}
          className="flex flex-col items-center text-center p-3 bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800/90 rounded-2xl transition active:scale-95 group shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-1 right-1">
            <span className="flex h-1.5 w-1.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-1.5 group-hover:scale-105 transition">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
          <span className="text-[11px] font-semibold text-zinc-200">AI Advisor</span>
          <span className="text-[9px] text-zinc-400">Check Eligibility</span>
        </button>
      </div>

      {/* Guarantee Trust Banner */}
      <div className="mx-5 my-2.5 p-3 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-zinc-900 to-teal-950/30 border border-emerald-500/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-emerald-300 flex items-center gap-1">
              Atlys Guarantee
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.2 rounded font-mono">100% REFUND</span>
            </div>
            <p className="text-[11px] text-zinc-400 leading-tight mt-0.5">
              If your visa isn't issued by the guaranteed date, we refund your full fee.
            </p>
          </div>
        </div>
      </div>

      {/* Category Pills */}
      <div className="px-5 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: "all", label: "All Visas", icon: Globe2 },
          { id: "express", label: "⚡ Under 24h", icon: Zap },
          { id: "popular", label: "🔥 Most Popular", icon: Flame },
          { id: "asia", label: "🌏 Asia & ME", icon: Plane },
          { id: "europe", label: "🏰 Europe", icon: Building2 },
        ].map((tab) => {
          const isSelected = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition flex items-center gap-1.5 ${
                isSelected
                  ? "bg-emerald-500 text-black font-semibold shadow-md shadow-emerald-950"
                  : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800 border border-zinc-800"
              }`}
            >
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Fast Track / Express Carousel */}
      {activeCategory === "all" && !searchQuery && (
        <div className="mt-3">
          <div className="px-5 flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-bold text-zinc-100">Super Fast Visas (Under 24h)</h2>
            </div>
            <span className="text-[11px] font-medium text-emerald-400">Guaranteed</span>
          </div>

          <div className="px-5 flex gap-3 overflow-x-auto no-scrollbar pb-2">
            {expressCountries.map((country) => (
              <div
                key={`express-${country.id}`}
                id={`card-express-${country.id}`}
                onClick={() => onSelectCountry(country)}
                className="w-48 shrink-0 bg-zinc-900/90 hover:bg-zinc-850 border border-zinc-800/90 rounded-2xl overflow-hidden cursor-pointer group transition duration-200 active:scale-95 shadow-md flex flex-col"
              >
                <div className="h-24 w-full relative overflow-hidden bg-zinc-800">
                  <img
                    src={country.coverImg}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent"></div>
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-bold text-emerald-400 flex items-center gap-1 border border-emerald-500/30">
                    <Clock className="w-2.5 h-2.5" />
                    <span>{country.primaryProcessingTime}</span>
                  </div>
                  <div className="absolute bottom-1.5 left-2 flex items-center gap-1.5">
                    <span className="text-lg">{country.flag}</span>
                    <span className="text-xs font-bold text-white drop-shadow truncate max-w-[130px]">
                      {country.name}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 flex-1 flex flex-col justify-between">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>{country.visaType}</span>
                    <span className="text-emerald-400 font-semibold">{country.zeroRejectionRate}% Pass</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between pt-1.5 border-t border-zinc-800/80">
                    <span className="text-[10px] text-zinc-400">From</span>
                    <div className="text-xs font-bold text-zinc-100">
                      ${country.governmentFee + country.atlysFee}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Visa Directory Grid */}
      <div className="px-5 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-1.5">
            <span>Explore Destinations</span>
            <span className="text-[11px] font-normal text-zinc-400">({filteredCountries.length})</span>
          </h2>
          <span className="text-[11px] text-zinc-400">Selected: {currentCitizenshipObj.name} Passport</span>
        </div>

        {filteredCountries.length === 0 ? (
          <div className="text-center py-10 px-4 bg-zinc-900/40 rounded-2xl border border-zinc-800">
            <Globe2 className="w-8 h-8 text-zinc-500 mx-auto mb-2" />
            <p className="text-sm font-semibold text-zinc-300">No destinations found</p>
            <p className="text-xs text-zinc-500 mt-1">Try searching for "Dubai", "Vietnam", or "Japan"</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredCountries.map((country) => (
              <div
                key={country.id}
                id={`card-country-${country.id}`}
                onClick={() => onSelectCountry(country)}
                className="p-3.5 bg-zinc-900/80 hover:bg-zinc-850 border border-zinc-800/80 hover:border-emerald-500/40 rounded-2xl flex items-center gap-3.5 cursor-pointer transition active:scale-[0.98] group shadow-sm"
              >
                <div className="w-16 h-16 rounded-xl overflow-hidden relative shrink-0 bg-zinc-800">
                  <img
                    src={country.coverImg}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-1 left-1 text-sm">{country.flag}</div>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-zinc-100 group-hover:text-emerald-300 transition truncate">
                      {country.name}
                    </h3>
                    <div className="text-right">
                      <div className="text-xs font-extrabold text-emerald-400">
                        ${country.governmentFee + country.atlysFee}
                      </div>
                      <span className="text-[9px] text-zinc-400 block">Total all-in</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] px-2 py-0.5 bg-zinc-800 text-zinc-300 rounded-md font-medium">
                      {country.visaType}
                    </span>
                    <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      {country.primaryProcessingTime}
                    </span>
                  </div>

                  <div className="mt-1.5 flex items-center justify-between text-[10px] text-zinc-400">
                    <span className="truncate max-w-[170px]">{country.plans[0]?.title}</span>
                    <span className="flex items-center gap-0.5 text-zinc-400 group-hover:text-emerald-400 font-medium transition">
                      Apply <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Trust & Rating Badges */}
      <div className="mx-5 mt-6 p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 text-center">
        <div className="flex items-center justify-center gap-1 text-amber-400 mb-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
          ))}
          <span className="text-xs font-bold text-zinc-200 ml-1">4.9 / 5</span>
        </div>
        <p className="text-xs text-zinc-300 font-medium">
          Trusted by over 1.2 Million travelers worldwide
        </p>
        <div className="mt-2.5 flex items-center justify-center gap-4 text-[10px] text-zinc-400 font-mono">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" /> 100% On-Time
          </span>
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3 text-emerald-400" /> ISO 27001 Secure
          </span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-emerald-400" /> Zero Hidden Fees
          </span>
        </div>
      </div>

      {/* Citizenship Selection Bottom Sheet Modal */}
      {showCitizenshipModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end justify-center p-0">
          <div className="w-full max-w-lg bg-zinc-900 border-t border-zinc-800 rounded-t-3xl p-5 max-h-[80vh] flex flex-col animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div>
                <h3 className="text-base font-bold text-zinc-100">Select Your Passport</h3>
                <p className="text-xs text-zinc-400">Visa requirements vary by nationality</p>
              </div>
              <button
                onClick={() => setShowCitizenshipModal(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto py-3 space-y-1.5 flex-1">
              {POPULAR_CITIZENSHIPS.map((citizen) => {
                const isCurrent = citizen.name.toLowerCase() === selectedCitizenship.toLowerCase();
                return (
                  <button
                    key={citizen.code}
                    onClick={() => {
                      onChangeCitizenship(citizen.name);
                      setShowCitizenshipModal(false);
                    }}
                    className={`w-full p-3 rounded-xl flex items-center justify-between transition ${
                      isCurrent
                        ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-semibold"
                        : "hover:bg-zinc-800 text-zinc-200"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{citizen.flag}</span>
                      <span className="text-sm">{citizen.name}</span>
                    </div>
                    {isCurrent && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
