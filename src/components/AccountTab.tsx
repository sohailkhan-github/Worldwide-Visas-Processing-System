import React, { useState } from "react";
import { 
  User, 
  ShieldCheck, 
  CreditCard, 
  Globe, 
  Headphones, 
  Lock, 
  ChevronRight, 
  CheckCircle2, 
  Bell, 
  FileText, 
  Users, 
  Plus, 
  Trash2,
  Sparkles,
  X
} from "lucide-react";
import { Traveler } from "../types";
import { POPULAR_CITIZENSHIPS } from "../data/countries";

interface AccountTabProps {
  selectedCitizenship: string;
  onChangeCitizenship: (citizenship: string) => void;
}

export const AccountTab: React.FC<AccountTabProps> = ({
  selectedCitizenship,
  onChangeCitizenship,
}) => {
  const [selectedCurrency, setSelectedCurrency] = useState("USD ($)");
  const [savedTravelers, setSavedTravelers] = useState<Traveler[]>([
    {
      id: "sav-1",
      givenNames: "ALEXANDER",
      surname: "MORGAN",
      passportNumber: "Z8492019",
      nationality: selectedCitizenship,
      countryCode: "USA",
      dateOfBirth: "1994-06-15",
      expiryDate: "2032-08-20",
      gender: "M",
    },
    {
      id: "sav-2",
      givenNames: "SOPHIA",
      surname: "MORGAN",
      passportNumber: "Z9401824",
      nationality: selectedCitizenship,
      countryCode: "USA",
      dateOfBirth: "1996-03-22",
      expiryDate: "2033-11-10",
      gender: "F",
    },
  ]);

  const [showAddTravelerModal, setShowAddTravelerModal] = useState(false);
  const [newGivenNames, setNewGivenNames] = useState("");
  const [newSurname, setNewSurname] = useState("");
  const [newPassportNo, setNewPassportNo] = useState("");

  const handleAddTraveler = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGivenNames || !newSurname || !newPassportNo) return;
    const newTrv: Traveler = {
      id: "sav-" + Date.now(),
      givenNames: newGivenNames.toUpperCase(),
      surname: newSurname.toUpperCase(),
      passportNumber: newPassportNo.toUpperCase(),
      nationality: selectedCitizenship,
      countryCode: "IND",
      dateOfBirth: "1998-05-10",
      expiryDate: "2034-01-15",
      gender: "M",
    };
    setSavedTravelers((prev) => [...prev, newTrv]);
    setNewGivenNames("");
    setNewSurname("");
    setNewPassportNo("");
    setShowAddTravelerModal(false);
  };

  const handleRemoveTraveler = (id: string) => {
    setSavedTravelers((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="flex-1 flex flex-col pb-6 text-zinc-100">
      {/* Top Header */}
      <div className="px-5 pt-4 pb-3 sticky top-0 bg-zinc-950/90 backdrop-blur-md z-20 border-b border-zinc-900">
        <h1 className="text-xl font-bold tracking-tight text-white">Account & Settings</h1>
        <p className="text-xs text-zinc-400">Manage travelers, currency & Atlys guarantees</p>
      </div>

      <div className="px-5 py-4 space-y-4">
        {/* User Card */}
        <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-between shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-400 text-black font-extrabold flex items-center justify-center text-lg shadow-inner">
              AM
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Alexander Morgan</h2>
              <p className="text-[11px] text-zinc-400">alex.morgan@atlys.com</p>
              <span className="text-[10px] text-emerald-400 font-mono font-semibold flex items-center gap-1 mt-0.5">
                <Sparkles className="w-2.5 h-2.5" /> Atlys VIP Traveler
              </span>
            </div>
          </div>
        </div>

        {/* Saved Travelers Passport Vault */}
        <div className="p-4 bg-zinc-900/70 border border-zinc-800 rounded-3xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <h3 className="text-xs font-bold text-zinc-200">Traveler Passport Vault</h3>
            </div>
            <button
              id="btn-add-vault-traveler"
              onClick={() => setShowAddTravelerModal(true)}
              className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold rounded-lg flex items-center gap-1 hover:bg-emerald-500/20 transition"
            >
              <Plus className="w-3 h-3" /> Add Traveler
            </button>
          </div>

          <div className="space-y-2">
            {savedTravelers.map((traveler) => (
              <div
                key={traveler.id}
                className="p-3 bg-zinc-950/80 rounded-2xl border border-zinc-800 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-zinc-200 uppercase font-mono block">
                    {traveler.givenNames} {traveler.surname}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono">
                    Passport: {traveler.passportNumber} • {traveler.nationality}
                  </span>
                </div>

                <button
                  onClick={() => handleRemoveTraveler(traveler.id)}
                  className="w-7 h-7 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-500 hover:text-rose-400 transition"
                  title="Remove traveler"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Preferences Section */}
        <div className="p-4 bg-zinc-900/70 border border-zinc-800 rounded-3xl space-y-3 text-xs">
          <h3 className="font-bold text-zinc-200">App Preferences</h3>

          {/* Citizenship */}
          <div className="flex items-center justify-between py-1 border-b border-zinc-800">
            <span className="text-zinc-400">Primary Citizenship</span>
            <select
              id="select-account-citizenship"
              value={selectedCitizenship}
              onChange={(e) => onChangeCitizenship(e.target.value)}
              className="bg-transparent text-emerald-400 font-semibold outline-none cursor-pointer"
            >
              {POPULAR_CITIZENSHIPS.map((c) => (
                <option key={c.code} value={c.name} className="bg-zinc-900 text-zinc-100">
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* Currency */}
          <div className="flex items-center justify-between py-1 border-b border-zinc-800">
            <span className="text-zinc-400">Display Currency</span>
            <select
              id="select-currency"
              value={selectedCurrency}
              onChange={(e) => setSelectedCurrency(e.target.value)}
              className="bg-transparent text-emerald-400 font-semibold outline-none cursor-pointer"
            >
              <option value="USD ($)" className="bg-zinc-900 text-zinc-100">USD ($)</option>
              <option value="EUR (€)" className="bg-zinc-900 text-zinc-100">EUR (€)</option>
              <option value="GBP (£)" className="bg-zinc-900 text-zinc-100">GBP (£)</option>
              <option value="INR (₹)" className="bg-zinc-900 text-zinc-100">INR (₹)</option>
              <option value="AED (د.إ)" className="bg-zinc-900 text-zinc-100">AED (د.إ)</option>
              <option value="CAD ($)" className="bg-zinc-900 text-zinc-100">CAD ($)</option>
              <option value="AUD ($)" className="bg-zinc-900 text-zinc-100">AUD ($)</option>
            </select>
          </div>
        </div>

        {/* Atlys Guarantee & Security Badges */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/30 via-zinc-900 to-teal-950/20 border border-emerald-500/30 rounded-3xl space-y-2 text-xs">
          <div className="flex items-center gap-2 font-bold text-emerald-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>The Atlys On-Time Guarantee</span>
          </div>
          <p className="text-[11px] text-zinc-400 leading-relaxed">
            We are so confident in our technology and government integrations that if we don't deliver your visa on time, you get a 100% full refund with zero cancellation fees.
          </p>
        </div>

        {/* 24/7 Concierge Support */}
        <div className="p-4 bg-zinc-900/70 border border-zinc-800 rounded-3xl flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs">
            <div className="w-9 h-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Headphones className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-zinc-200 block">24/7 Visa Concierge</span>
              <span className="text-[10px] text-zinc-400">Direct helpline & live chat</span>
            </div>
          </div>
          <button
            onClick={() => alert("Connecting to Atlys Live Immigration Officer...")}
            className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-xs font-semibold text-emerald-400 rounded-xl border border-zinc-700 transition"
          >
            Start Chat
          </button>
        </div>
      </div>

      {/* Add Traveler Bottom Sheet Modal */}
      {showAddTravelerModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end justify-center p-0">
          <div className="w-full max-w-lg bg-zinc-900 border-t border-zinc-800 rounded-t-3xl p-5 animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800 mb-4">
              <h3 className="text-base font-bold text-white">Add Traveler to Vault</h3>
              <button
                onClick={() => setShowAddTravelerModal(false)}
                className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddTraveler} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Given Names</label>
                <input
                  type="text"
                  value={newGivenNames}
                  onChange={(e) => setNewGivenNames(e.target.value.toUpperCase())}
                  placeholder="e.g. DAVID"
                  className="w-full p-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white uppercase outline-none font-mono"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Surname</label>
                <input
                  type="text"
                  value={newSurname}
                  onChange={(e) => setNewSurname(e.target.value.toUpperCase())}
                  placeholder="e.g. MORGAN"
                  className="w-full p-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white uppercase outline-none font-mono"
                  required
                />
              </div>
              <div>
                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Passport Number</label>
                <input
                  type="text"
                  value={newPassportNo}
                  onChange={(e) => setNewPassportNo(e.target.value.toUpperCase())}
                  placeholder="e.g. Z9920194"
                  className="w-full p-2.5 bg-zinc-800 border border-zinc-700 rounded-xl text-xs text-white uppercase outline-none font-mono"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full mt-3 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold text-xs rounded-xl shadow-lg transition"
              >
                Save Traveler to Vault
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
