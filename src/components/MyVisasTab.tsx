import React, { useState } from "react";
import { 
  Ticket, 
  CheckCircle2, 
  Clock, 
  Download, 
  Share2, 
  QrCode, 
  ShieldCheck, 
  ChevronRight, 
  AlertCircle, 
  Plane, 
  FileText, 
  Calendar, 
  ExternalLink,
  Sparkles,
  Printer,
  X
} from "lucide-react";
import { VisaApplication } from "../types";

interface MyVisasTabProps {
  applications: VisaApplication[];
  onSelectApplication: (app: VisaApplication) => void;
  onExploreClick: () => void;
}

export const MyVisasTab: React.FC<MyVisasTabProps> = ({
  applications,
  onSelectApplication,
  onExploreClick,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<"all" | "approved" | "processing">("all");
  const [selectedAppForPdf, setSelectedAppForPdf] = useState<VisaApplication | null>(null);

  const filteredApps = applications.filter((app) => {
    if (activeSubTab === "approved") return app.status === "APPROVED";
    if (activeSubTab === "processing") return app.status !== "APPROVED";
    return true;
  });

  return (
    <div className="flex-1 flex flex-col pb-6 text-zinc-100">
      {/* Top Header */}
      <div className="px-5 pt-4 pb-3 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20 border-b border-zinc-900">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <Ticket className="w-5 h-5 text-emerald-400" />
              <span>My Visas & Passes</span>
            </h1>
            <p className="text-xs text-zinc-400">Manage and track your official electronic visas</p>
          </div>
          <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-mono text-emerald-400 font-bold">
            {applications.length} Visas
          </span>
        </div>

        {/* Sub-tabs */}
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => setActiveSubTab("all")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              activeSubTab === "all"
                ? "bg-emerald-500 text-black font-bold"
                : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
            }`}
          >
            All ({applications.length})
          </button>
          <button
            onClick={() => setActiveSubTab("approved")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              activeSubTab === "approved"
                ? "bg-emerald-500 text-black font-bold"
                : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
            }`}
          >
            Ready to Travel ({applications.filter((a) => a.status === "APPROVED").length})
          </button>
          <button
            onClick={() => setActiveSubTab("processing")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition ${
              activeSubTab === "processing"
                ? "bg-emerald-500 text-black font-bold"
                : "bg-zinc-900 text-zinc-400 hover:text-zinc-200 border border-zinc-800"
            }`}
          >
            In Processing ({applications.filter((a) => a.status !== "APPROVED").length})
          </button>
        </div>
      </div>

      {/* Applications List */}
      <div className="px-5 py-4 space-y-4">
        {filteredApps.length === 0 ? (
          <div className="text-center py-12 px-4 bg-zinc-900/40 rounded-3xl border border-zinc-800/80">
            <Ticket className="w-10 h-10 text-zinc-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-zinc-200">No visas found in this tab</h3>
            <p className="text-xs text-zinc-500 mt-1 mb-4">
              Apply for your next destination in under 3 minutes with guaranteed delivery.
            </p>
            <button
              onClick={onExploreClick}
              className="py-2.5 px-5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs rounded-xl shadow-lg transition"
            >
              Explore Destinations
            </button>
          </div>
        ) : (
          filteredApps.map((app) => {
            const isApproved = app.status === "APPROVED";
            const traveler = app.travelers[0] || {
              givenNames: "ALEXANDER",
              surname: "MORGAN",
              passportNumber: "Z8492019",
            };

            return (
              <div
                key={app.id}
                id={`visa-card-${app.id}`}
                className={`rounded-3xl border overflow-hidden shadow-lg transition duration-200 ${
                  isApproved
                    ? "bg-gradient-to-b from-zinc-900 via-zinc-950 to-zinc-900 border-emerald-500/40 ring-1 ring-emerald-500/20"
                    : "bg-zinc-900/90 border-zinc-800"
                }`}
              >
                {/* Card Top Banner */}
                <div
                  className={`p-4 flex items-center justify-between border-b ${
                    isApproved
                      ? "bg-gradient-to-r from-emerald-950/40 via-zinc-900 to-teal-950/30 border-emerald-500/20"
                      : "bg-zinc-900/60 border-zinc-800"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{app.destinationCountry.flag}</span>
                    <div>
                      <h2 className="text-sm font-extrabold text-white flex items-center gap-1.5">
                        <span>{app.destinationCountry.name}</span>
                        {isApproved && (
                          <span className="px-1.5 py-0.2 bg-emerald-500 text-black text-[9px] font-black rounded uppercase">
                            VALID
                          </span>
                        )}
                      </h2>
                      <span className="text-[10px] text-zinc-400 font-mono">
                        {app.applicationNumber}
                      </span>
                    </div>
                  </div>

                  <div className="text-right">
                    {isApproved ? (
                      <span className="px-2.5 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold rounded-full flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Issued & Ready</span>
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-bold rounded-full flex items-center gap-1">
                        <Clock className="w-3 h-3 text-amber-400 animate-spin" />
                        <span>In Review</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Digital Visa Pass Body */}
                <div className="p-4 space-y-3">
                  {/* Hologram Pass in approved state */}
                  {isApproved && (
                    <div className="p-3.5 rounded-2xl hologram-shimmer border border-white/10 relative overflow-hidden">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-white">
                          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Official Digital Entry Pass</span>
                        </div>
                        <span className="text-[9px] font-mono text-zinc-300">
                          {app.visaPermitNumber}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[9px] text-zinc-400 block font-mono">PASSPORT HOLDER</span>
                          <span className="font-bold text-white uppercase font-mono">
                            {traveler.givenNames} {traveler.surname}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-zinc-400 block font-mono">PASSPORT NO</span>
                          <span className="font-bold text-white uppercase font-mono">
                            {traveler.passportNumber}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-zinc-400 block font-mono">VALIDITY</span>
                          <span className="font-bold text-emerald-400">
                            {app.plan.validityDays} Days ({app.plan.entryType})
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] text-zinc-400 block font-mono">MAX STAY</span>
                          <span className="font-bold text-white">
                            {app.plan.maxStayDays} Days per visit
                          </span>
                        </div>
                      </div>

                      {/* Barcode Strip */}
                      <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between">
                        <div className="font-mono text-xs tracking-widest text-zinc-400 opacity-70">
                          |||| ||||| || |||||| ||| |||||
                        </div>
                        <span className="text-[10px] text-emerald-400 font-mono font-bold flex items-center gap-1">
                          <QrCode className="w-3.5 h-3.5" /> e-Gate Verified
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Processing Status Timeline (for in-progress visas) */}
                  {!isApproved && (
                    <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-zinc-800 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-zinc-200">Government Status Timeline</span>
                        <span className="text-[10px] text-emerald-400 font-mono">
                          Guaranteed Delivery: {new Date(app.guaranteedDeliveryDate).toLocaleDateString()}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {app.timeline.map((step, idx) => (
                          <div key={step.id} className="flex items-start gap-2.5 text-xs">
                            <div className="mt-0.5">
                              {step.status === "completed" ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                              ) : step.status === "in_progress" ? (
                                <div className="w-4 h-4 rounded-full border-2 border-amber-400 border-t-transparent animate-spin"></div>
                              ) : (
                                <div className="w-4 h-4 rounded-full border border-zinc-700 bg-zinc-800"></div>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span
                                  className={`font-semibold ${
                                    step.status === "completed"
                                      ? "text-zinc-200"
                                      : step.status === "in_progress"
                                      ? "text-amber-300 font-bold"
                                      : "text-zinc-500"
                                  }`}
                                >
                                  {step.title}
                                </span>
                                <span className="text-[10px] text-zinc-500 font-mono">{step.time}</span>
                              </div>
                              <p className="text-[11px] text-zinc-400 mt-0.5">{step.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-2 flex items-center gap-2">
                    {isApproved ? (
                      <>
                        <button
                          id={`btn-download-pdf-${app.id}`}
                          onClick={() => setSelectedAppForPdf(app)}
                          className="flex-1 py-2.5 px-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition active:scale-95 shadow-md"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Official PDF</span>
                        </button>

                        <button
                          id={`btn-share-visa-${app.id}`}
                          onClick={() => {
                            navigator.clipboard?.writeText(
                              `Official Visa Permit for ${app.destinationCountry.name}: ${app.visaPermitNumber}`
                            );
                            alert("Visa permit copied to clipboard & ready to share!");
                          }}
                          className="p-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-xl transition border border-zinc-700"
                          title="Share visa with airlines"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <div className="w-full py-2 px-3 bg-zinc-950 border border-zinc-800/80 rounded-xl flex items-center justify-between text-xs text-zinc-400">
                        <span className="flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-emerald-400" />
                          <span>Atlys 100% On-Time Guarantee Active</span>
                        </span>
                        <span className="text-emerald-400 font-mono font-bold">$0 Late Fee</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Official PDF eVisa Certificate Viewer Modal */}
      {selectedAppForPdf && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl p-5 max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Official eVisa Permit Certificate</h3>
              </div>
              <button
                onClick={() => setSelectedAppForPdf(null)}
                className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Printable Document Preview */}
            <div className="flex-1 overflow-y-auto no-scrollbar py-4">
              <div className="bg-white text-zinc-900 rounded-2xl p-5 shadow-2xl border-4 border-emerald-950/20 relative space-y-4">
                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none select-none">
                  <span className="text-7xl font-black rotate-[-30deg]">OFFICIAL EVISA</span>
                </div>

                {/* Government Header */}
                <div className="flex items-center justify-between border-b-2 border-zinc-800 pb-3">
                  <div>
                    <div className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">
                      IMMIGRATION & BORDER CONTROL AUTHORITY
                    </div>
                    <div className="text-base font-black text-zinc-950">
                      {selectedAppForPdf.destinationCountry.name.toUpperCase()} ELECTRONIC VISA
                    </div>
                    <div className="text-[10px] text-zinc-500 font-mono">
                      ENTRY PERMIT NO: {selectedAppForPdf.visaPermitNumber}
                    </div>
                  </div>
                  <div className="text-3xl">{selectedAppForPdf.destinationCountry.flag}</div>
                </div>

                {/* Traveler & Permit Details */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[9px] text-zinc-500 block font-mono">FULL NAME</span>
                    <span className="font-extrabold text-zinc-900 font-mono">
                      {selectedAppForPdf.travelers[0]?.givenNames} {selectedAppForPdf.travelers[0]?.surname}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block font-mono">PASSPORT NUMBER</span>
                    <span className="font-extrabold text-zinc-900 font-mono">
                      {selectedAppForPdf.travelers[0]?.passportNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block font-mono">NATIONALITY</span>
                    <span className="font-bold text-zinc-900 font-mono">
                      {selectedAppForPdf.citizenship.toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block font-mono">VISA TYPE</span>
                    <span className="font-bold text-zinc-900">
                      {selectedAppForPdf.plan.title}
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block font-mono">ALLOWED STAY</span>
                    <span className="font-bold text-zinc-900">
                      {selectedAppForPdf.plan.maxStayDays} Days ({selectedAppForPdf.plan.entryType})
                    </span>
                  </div>
                  <div>
                    <span className="text-[9px] text-zinc-500 block font-mono">DATE OF ISSUE</span>
                    <span className="font-bold text-zinc-900 font-mono">
                      {new Date(selectedAppForPdf.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                {/* QR Code and Stamp */}
                <div className="pt-3 border-t border-zinc-200 flex items-center justify-between">
                  <div className="w-16 h-16 bg-zinc-100 border border-zinc-300 p-1 flex items-center justify-center">
                    <QrCode className="w-14 h-14 text-zinc-900" />
                  </div>

                  <div className="text-right border border-emerald-600 rounded-lg p-2 bg-emerald-50">
                    <span className="text-[9px] text-emerald-800 font-bold block uppercase font-mono">
                      VERIFIED VIA ATLYS GUARANTEE
                    </span>
                    <span className="text-xs font-black text-emerald-900 font-mono">
                      OFFICIALLY ISSUED
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-3 border-t border-zinc-800 flex items-center gap-3">
              <button
                onClick={() => {
                  window.print?.();
                }}
                className="flex-1 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs rounded-xl flex items-center justify-center gap-2 transition active:scale-95"
              >
                <Printer className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
