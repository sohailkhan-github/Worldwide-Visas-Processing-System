import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ChevronRight, 
  X,
  SlidersHorizontal,
  ArrowUpDown,
  ShieldCheck
} from "lucide-react";
import { CountryVisaInfo } from "../types";
import { COUNTRIES_DATA } from "../data/countries";

interface ExploreTabProps {
  onSelectCountry: (country: CountryVisaInfo) => void;
  selectedCitizenship: string;
}

export const ExploreTab: React.FC<ExploreTabProps> = ({
  onSelectCountry,
  selectedCitizenship,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContinent, setSelectedContinent] = useState<string>("All");
  const [selectedVisaType, setSelectedVisaType] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"popular" | "fastest" | "price">("popular");

  const continents = ["All", "Asia", "Europe", "Middle East", "Africa", "Americas", "Oceania"];
  const visaTypes = ["All", "eVisa", "Visa on Arrival", "Sticker Visa", "eTA / Arrival Card"];

  const filtered = COUNTRIES_DATA.filter((country) => {
    const matchesSearch =
      country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
      country.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesContinent =
      selectedContinent === "All" || country.continent === selectedContinent;

    const matchesVisaType =
      selectedVisaType === "All" ||
      country.visaType.toLowerCase().includes(selectedVisaType.toLowerCase());

    return matchesSearch && matchesContinent && matchesVisaType;
  }).sort((a, b) => {
    if (sortBy === "fastest") {
      return a.guaranteedDeliveryDays - b.guaranteedDeliveryDays;
    }
    if (sortBy === "price") {
      return a.governmentFee + a.atlysFee - (b.governmentFee + b.atlysFee);
    }
    return b.zeroRejectionRate - a.zeroRejectionRate;
  });

  return (
    <div className="flex-1 flex flex-col pb-6 text-zinc-100">
      {/* Top Sticky Header */}
      <div className="px-5 pt-4 pb-3 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20 border-b border-zinc-900">
        <h1 className="text-xl font-bold tracking-tight text-white">Explore Visa Directory</h1>
        <p className="text-xs text-zinc-400">150+ countries with 100% on-time delivery</p>

        {/* Search */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-400" />
          <input
            id="input-explore-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search country, continent or tags..."
            className="w-full pl-10 pr-10 py-2.5 bg-zinc-900 border border-zinc-800 focus:border-emerald-500 rounded-xl text-sm text-zinc-100 placeholder:text-zinc-500 outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-3 text-zinc-400 hover:text-zinc-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Continents Pill Scroll */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mt-3 pt-1">
          {continents.map((continent) => (
            <button
              key={continent}
              onClick={() => setSelectedContinent(continent)}
              className={`px-3 py-1 rounded-full text-xs whitespace-nowrap transition ${
                selectedContinent === continent
                  ? "bg-emerald-500 text-black font-bold shadow-sm"
                  : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
              }`}
            >
              {continent}
            </button>
          ))}
        </div>
      </div>

      {/* Filter and Sort bar */}
      <div className="px-5 py-2.5 flex items-center justify-between text-xs text-zinc-400 border-b border-zinc-900">
        <div className="flex items-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
          <span>Showing {filtered.length} destinations</span>
        </div>

        {/* Sort Select */}
        <div className="flex items-center gap-1">
          <ArrowUpDown className="w-3.5 h-3.5" />
          <select
            id="select-sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            aria-label="Sort destinations by"
            className="bg-transparent text-xs text-emerald-400 font-medium outline-none cursor-pointer"
          >
            <option value="popular" className="bg-zinc-900 text-zinc-100">Top Approval Rate</option>
            <option value="fastest" className="bg-zinc-900 text-zinc-100">Fastest Delivery</option>
            <option value="price" className="bg-zinc-900 text-zinc-100">Lowest Price</option>
          </select>
        </div>
      </div>

      {/* Countries List */}
      <div className="px-5 py-3 space-y-3">
        {filtered.map((country) => (
          <div
            key={country.id}
            id={`explore-item-${country.id}`}
            onClick={() => onSelectCountry(country)}
            className="p-4 bg-zinc-900/80 hover:bg-zinc-850 border border-zinc-800 hover:border-emerald-500/50 rounded-2xl cursor-pointer transition active:scale-[0.99] group shadow-sm flex flex-col gap-3"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden relative shrink-0 bg-zinc-800 border border-zinc-700/50">
                  <img
                    src={country.coverImg}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/20"></div>
                  <span className="absolute bottom-0.5 right-0.5 text-xs drop-shadow">{country.flag}</span>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-zinc-100 group-hover:text-emerald-300 transition flex items-center gap-1.5">
                    {country.name}
                  </h3>
                  <p className="text-[11px] text-zinc-400">{country.capital} • {country.continent}</p>
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm font-extrabold text-emerald-400">
                  ${country.governmentFee + country.atlysFee}
                </div>
                <span className="text-[10px] text-zinc-400">All-in total</span>
              </div>
            </div>

            {/* Badges and Features */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="px-2 py-0.5 bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-[10px] font-semibold rounded-md flex items-center gap-1">
                <Clock className="w-2.5 h-2.5" />
                Guaranteed {country.primaryProcessingTime}
              </span>
              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 text-[10px] rounded-md font-medium">
                {country.visaType}
              </span>
              <span className="px-2 py-0.5 bg-zinc-800 text-zinc-300 text-[10px] rounded-md font-medium">
                Stay: {country.maxStay}
              </span>
              <span className="px-2 py-0.5 bg-teal-950/50 border border-teal-500/20 text-teal-300 text-[10px] rounded-md font-medium">
                {country.zeroRejectionRate}% Approval
              </span>
            </div>

            {/* Quick description */}
            <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
              {country.description}
            </p>

            <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
              <span className="text-[11px] text-zinc-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" /> Atlys On-Time Guarantee
              </span>
              <span className="text-emerald-400 font-semibold flex items-center gap-0.5 group-hover:translate-x-1 transition">
                View Requirements <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
