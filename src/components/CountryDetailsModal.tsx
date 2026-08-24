import React, { useState } from "react";
import { 
  X, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  Camera, 
  Plane, 
  Building, 
  HelpCircle, 
  ChevronDown, 
  ChevronRight, 
  Sparkles, 
  Calendar,
  AlertCircle,
  Share2,
  Lock
} from "lucide-react";
import { CountryVisaInfo, VisaPlanOption } from "../types";

interface CountryDetailsModalProps {
  country: CountryVisaInfo;
  onClose: () => void;
  onStartApplication: (country: CountryVisaInfo, plan: VisaPlanOption) => void;
  selectedCitizenship: string;
}

export const CountryDetailsModal: React.FC<CountryDetailsModalProps> = ({
  country,
  onClose,
  onStartApplication,
  selectedCitizenship,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<VisaPlanOption>(
    country.plans[0] || {
      id: "default",
      title: "Standard Tourist Visa",
      entryType: "Single Entry",
      validityDays: 60,
      maxStayDays: 30,
      processingTime: country.primaryProcessingTime,
      guaranteedHours: country.guaranteedDeliveryDays * 24,
      costGovernment: country.governmentFee,
      costService: country.atlysFee,
      currency: "USD",
    }
  );

  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Calculate guaranteed date
  const now = new Date();
  const guaranteedDate = new Date(now.getTime() + selectedPlan.guaranteedHours * 3600 * 1000);
  const formattedGuaranteed = guaranteedDate.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-lg bg-zinc-950 border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-200">
        
        {/* Top Floating App Bar */}
        <div className="p-4 flex items-center justify-between border-b border-zinc-900 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl">{country.flag}</span>
            <div>
              <h2 className="text-base font-extrabold text-zinc-100 leading-tight">
                {country.name} Visa
              </h2>
              <span className="text-[11px] text-zinc-400">
                For {selectedCitizenship} Passport Holders
              </span>
            </div>
          </div>
          <button
            id="btn-close-country-modal"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Modal Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-5">
          {/* Hero Image Banner */}
          <div className="h-44 w-full rounded-2xl overflow-hidden relative border border-zinc-800 shadow-md">
            <img
              src={country.coverImg}
              alt={country.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/30 to-transparent"></div>
            
            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
              <div>
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="px-2 py-0.5 bg-emerald-500 text-black text-[10px] font-black rounded-full uppercase tracking-wider">
                    {country.visaType}
                  </span>
                  <span className="px-2 py-0.5 bg-black/60 backdrop-blur-md text-emerald-300 text-[10px] font-bold rounded-full border border-emerald-500/30">
                    {country.zeroRejectionRate}% Approval
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white drop-shadow">
                  {country.capital} • {country.continent}
                </h3>
              </div>

              <div className="text-right bg-zinc-950/80 backdrop-blur-md p-2 rounded-xl border border-zinc-800">
                <span className="text-[9px] text-zinc-400 block uppercase font-mono">From</span>
                <span className="text-sm font-extrabold text-emerald-400">
                  ${selectedPlan.costGovernment + selectedPlan.costService}
                </span>
              </div>
            </div>
          </div>

          {/* On-Time Delivery Guarantee Box */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/60 via-zinc-900 to-teal-950/40 border border-emerald-500/40 shadow-inner">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Atlys Guaranteed Delivery</span>
              </div>
              <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold rounded-full">
                100% REFUND
              </span>
            </div>

            <div className="mt-2.5 flex items-baseline gap-2">
              <Clock className="w-5 h-5 text-emerald-400 self-center" />
              <div>
                <div className="text-sm font-extrabold text-white">
                  Guaranteed by {formattedGuaranteed}
                </div>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Apply right now and receive your official visa within {selectedPlan.processingTime}.
                </p>
              </div>
            </div>
          </div>

          {/* Visa Plan Selection Options */}
          <div>
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2.5">
              1. Choose Visa Type
            </h4>
            <div className="space-y-2">
              {country.plans.map((plan) => {
                const isSelected = selectedPlan.id === plan.id;
                return (
                  <div
                    key={plan.id}
                    id={`plan-option-${plan.id}`}
                    onClick={() => setSelectedPlan(plan)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                      isSelected
                        ? "bg-emerald-950/30 border-emerald-500 text-zinc-100 ring-1 ring-emerald-500/50 shadow-md"
                        : "bg-zinc-900/70 border-zinc-800 text-zinc-300 hover:bg-zinc-850"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "border-emerald-400 bg-emerald-400"
                            : "border-zinc-600 bg-transparent"
                        }`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white flex items-center gap-2">
                          <span>{plan.title}</span>
                          {plan.isPopular && (
                            <span className="text-[9px] bg-emerald-500 text-black px-1.5 py-0.2 rounded font-black uppercase">
                              Popular
                            </span>
                          )}
                        </div>
                        <div className="text-[11px] text-zinc-400 mt-0.5 flex items-center gap-2">
                          <span>Stay: {plan.maxStayDays} Days</span>
                          <span>•</span>
                          <span>Valid: {plan.validityDays} Days</span>
                          <span>•</span>
                          <span className="text-emerald-400 font-medium">{plan.processingTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-sm font-extrabold text-emerald-400">
                        ${plan.costGovernment + plan.costService}
                      </div>
                      <span className="text-[9px] text-zinc-400">All fees inc.</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Required Documents Checklist */}
          <div>
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2.5">
              2. Required Documents Checklist
            </h4>
            <div className="space-y-2 bg-zinc-900/50 p-3 rounded-2xl border border-zinc-800/80">
              {country.requirements.map((req) => (
                <div key={req.id} className="flex items-start gap-3 p-1.5">
                  <div className="w-7 h-7 rounded-lg bg-zinc-800 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
                    {req.icon === "passport" && <FileText className="w-3.5 h-3.5" />}
                    {req.icon === "photo" && <Camera className="w-3.5 h-3.5" />}
                    {req.icon === "flight" && <Plane className="w-3.5 h-3.5" />}
                    {req.icon === "hotel" && <Building className="w-3.5 h-3.5" />}
                    {req.icon === "bank" && <CheckCircle2 className="w-3.5 h-3.5" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-zinc-200">{req.name}</span>
                      {req.required ? (
                        <span className="text-[9px] text-amber-400 bg-amber-950/40 px-1.5 py-0.2 rounded border border-amber-500/20 font-medium">
                          Required
                        </span>
                      ) : (
                        <span className="text-[9px] text-zinc-400 bg-zinc-800 px-1.5 py-0.2 rounded">
                          Optional
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-zinc-400 mt-0.5">{req.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Atlys Superpowers Info */}
          <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-2">
            <div className="text-xs font-bold text-zinc-200 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Why Apply with Atlys?</span>
            </div>
            <ul className="space-y-1.5 text-[11px] text-zinc-400">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>AI Photo Studio fixes lighting & white background automatically.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Passport auto-scan in 3 seconds with zero typing errors.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>Live government status tracking right on your phone.</span>
              </li>
            </ul>
          </div>

          {/* FAQs Accordion */}
          <div>
            <h4 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2.5">
              Frequently Asked Questions
            </h4>
            <div className="space-y-1.5">
              {country.faqs.map((faq, idx) => {
                const isExpanded = expandedFaq === idx;
                return (
                  <div
                    key={idx}
                    onClick={() => setExpandedFaq(isExpanded ? null : idx)}
                    className="p-3 bg-zinc-900/60 border border-zinc-800/80 rounded-xl cursor-pointer transition hover:bg-zinc-850"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-zinc-200">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${
                          isExpanded ? "rotate-180 text-emerald-400" : ""
                        }`}
                      />
                    </div>
                    {isExpanded && (
                      <p className="text-[11px] text-zinc-400 mt-2 pt-2 border-t border-zinc-800 leading-relaxed">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Sticky Action Bar */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800/90 flex items-center justify-between gap-4 sticky bottom-0 z-20 shadow-2xl">
          <div>
            <span className="text-[10px] text-zinc-400 uppercase font-mono block">Total (All Fees Included)</span>
            <div className="flex items-baseline gap-1">
              <span className="text-lg font-extrabold text-emerald-400">
                ${selectedPlan.costGovernment + selectedPlan.costService}
              </span>
              <span className="text-[10px] text-zinc-400 font-mono">USD</span>
            </div>
          </div>

          <button
            id="btn-start-visa-application"
            onClick={() => onStartApplication(country, selectedPlan)}
            className="flex-1 py-3.5 px-5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-black font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 active:scale-95 transition"
          >
            <span>Start Visa Application</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
