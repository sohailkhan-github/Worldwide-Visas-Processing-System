import React, { useState } from "react";
import { 
  X, 
  ArrowLeft, 
  Camera, 
  Upload, 
  ScanLine, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Calendar, 
  Plane, 
  Building, 
  CreditCard, 
  Lock, 
  Sparkles, 
  ChevronRight, 
  Trash2, 
  UserPlus, 
  RefreshCw,
  Clock
} from "lucide-react";
import confetti from "canvas-confetti";
import { CountryVisaInfo, VisaPlanOption, Traveler, VisaApplication } from "../types";

interface ApplicationFlowModalProps {
  country: CountryVisaInfo;
  plan: VisaPlanOption;
  selectedCitizenship: string;
  onClose: () => void;
  onApplicationCompleted: (application: VisaApplication) => void;
}

export const ApplicationFlowModal: React.FC<ApplicationFlowModalProps> = ({
  country,
  plan,
  selectedCitizenship,
  onClose,
  onApplicationCompleted,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Traveler State
  const [traveler, setTraveler] = useState<Traveler>({
    id: "trv-" + Date.now(),
    givenNames: "",
    surname: "",
    passportNumber: "",
    nationality: selectedCitizenship,
    countryCode: selectedCitizenship === "India" ? "IND" : selectedCitizenship === "United States" ? "USA" : "GBR",
    dateOfBirth: "1994-06-15",
    expiryDate: "2033-10-15",
    gender: "M",
    passportPhotoUrl: "",
    selfiePhotoUrl: "",
  });

  const [isScanningPassport, setIsScanningPassport] = useState(false);
  const [passportScanSuccess, setPassportScanSuccess] = useState(false);

  // Photo studio state
  const [photoBackground, setPhotoBackground] = useState<"white" | "blue" | "grey">("white");
  const [isCheckingPhoto, setIsCheckingPhoto] = useState(false);
  const [photoScore, setPhotoScore] = useState<number | null>(null);

  // Travel Dates
  const tomorrow = new Date(Date.now() + 86400000 * 7).toISOString().split("T")[0];
  const nextWeek = new Date(Date.now() + 86400000 * 21).toISOString().split("T")[0];
  const [entryDate, setEntryDate] = useState(tomorrow);
  const [exitDate, setExitDate] = useState(nextWeek);
  const [flightNumber, setFlightNumber] = useState("EK 204");
  const [hotelDetails, setHotelDetails] = useState(`Grand Hyatt ${country.capital}`);
  const [expressProtection, setExpressProtection] = useState(true);

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<"Google Pay" | "Credit Card" | "Apple Pay" | "Instant UPI">("Google Pay");
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);

  // Auto-Fill sample passport data (Simulating OCR extraction)
  const handleAutoFillSamplePassport = () => {
    setIsScanningPassport(true);
    setTimeout(() => {
      setTraveler((prev) => ({
        ...prev,
        givenNames: "ALEXANDER",
        surname: "MORGAN",
        passportNumber: "Z" + Math.floor(1000000 + Math.random() * 9000000),
        nationality: selectedCitizenship,
        dateOfBirth: "1994-06-15",
        expiryDate: "2033-08-20",
        gender: "M",
        passportPhotoUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80",
      }));
      setIsScanningPassport(false);
      setPassportScanSuccess(true);
    }, 1200);
  };

  // Check Photo
  const handleVerifyPhoto = () => {
    setIsCheckingPhoto(true);
    setTimeout(() => {
      setTraveler((prev) => ({
        ...prev,
        selfiePhotoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      }));
      setPhotoScore(98);
      setIsCheckingPhoto(false);
    }, 1000);
  };

  // Submit and Pay
  const handleCompleteApplication = () => {
    setIsProcessingPayment(true);

    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#3b82f6", "#f59e0b", "#14b8a6"],
      });

      const now = new Date();
      const guaranteedDate = new Date(now.getTime() + plan.guaranteedHours * 3600 * 1000).toISOString();

      const newApp: VisaApplication = {
        id: "app-atlys-" + Math.floor(10000 + Math.random() * 90000),
        applicationNumber: `ATLYS-${country.code}-${Math.floor(10000 + Math.random() * 90000)}`,
        destinationCountry: country,
        citizenship: selectedCitizenship,
        plan: plan,
        status: "SUBMITTED",
        createdAt: now.toISOString(),
        guaranteedDeliveryDate: guaranteedDate,
        travelers: [traveler],
        travelDates: {
          entry: entryDate,
          exit: exitDate,
        },
        flightNumber,
        hotelDetails,
        payment: {
          total: plan.costGovernment + plan.costService + (expressProtection ? 5 : 0),
          govtFee: plan.costGovernment,
          atlysFee: plan.costService,
          protectionFee: expressProtection ? 5 : 0,
          currency: "USD",
          paidAt: now.toISOString(),
          paymentMethod: paymentMethod,
          transactionId: "TXN-" + Math.floor(100000 + Math.random() * 900000) + "-ATL",
        },
        visaPermitNumber: `${country.code}-EV-${now.getFullYear()}-PND`,
        qrCodeToken: `https://atlys.com/tracking/ATLYS-${country.code}`,
        barcodeData: "||| || |||| | |||| |||||",
        expressProtection,
        timeline: [
          {
            id: "t1",
            title: "Application Received & Paid",
            description: `Payment of $${plan.costGovernment + plan.costService + (expressProtection ? 5 : 0)} confirmed via ${paymentMethod}.`,
            time: "Just now",
            status: "completed",
          },
          {
            id: "t2",
            title: "Atlys AI & Immigration Specialist Audit",
            description: "Passport details and biometric photo passed zero-rejection audit.",
            time: "In progress",
            status: "in_progress",
          },
          {
            id: "t3",
            title: `Transmission to ${country.name} Immigration Portal`,
            description: "Government submission queue reference pending.",
            time: "Queued",
            status: "pending",
          },
          {
            id: "t4",
            title: "Visa Grant & PDF Available",
            description: `Guaranteed delivery by ${new Date(guaranteedDate).toLocaleDateString()}`,
            time: "Pending",
            status: "pending",
          },
        ],
      };

      setIsProcessingPayment(false);
      onApplicationCompleted(newApp);
    }, 1800);
  };

  const isStep1Valid = traveler.givenNames && traveler.surname && traveler.passportNumber;

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="w-full max-w-lg bg-zinc-950 border-t sm:border border-zinc-800 rounded-t-3xl sm:rounded-3xl max-h-[95vh] flex flex-col overflow-hidden shadow-2xl animate-in slide-in-from-bottom duration-200">
        
        {/* Header & Step Indicator */}
        <div className="p-4 bg-zinc-950 border-b border-zinc-900 sticky top-0 z-20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {currentStep > 1 && (
                <button
                  id="btn-back-step"
                  onClick={() => setCurrentStep((prev) => (prev - 1) as any)}
                  className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-300 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              <div>
                <h2 className="text-sm font-bold text-zinc-100 flex items-center gap-1.5">
                  <span>{country.flag}</span>
                  <span>{country.name} Visa Application</span>
                </h2>
                <span className="text-[10px] text-emerald-400 font-medium">
                  Step {currentStep} of 5 • {plan.title}
                </span>
              </div>
            </div>

            <button
              id="btn-close-application-flow"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-1.5 bg-zinc-900 rounded-full mt-3 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-300 rounded-full"
              style={{ width: `${(currentStep / 5) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Dynamic Step Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-4">
          
          {/* STEP 1: Traveler Details & Passport Scanner */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-white">Traveler & Passport Details</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Scan your passport or enter details exactly as they appear in your travel document.
                </p>
              </div>

              {/* Passport Auto-Scanner Card */}
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 relative overflow-hidden">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-200">
                    <ScanLine className="w-4 h-4 text-emerald-400" />
                    <span>3-Second Passport Scanner</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded-full font-mono">
                    AI OCR
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    id="btn-auto-fill-passport"
                    type="button"
                    onClick={handleAutoFillSamplePassport}
                    disabled={isScanningPassport}
                    className="flex-1 py-2.5 px-3 bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition disabled:opacity-50"
                  >
                    {isScanningPassport ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Extracting MRZ Details...</span>
                      </>
                    ) : (
                      <>
                        <Camera className="w-3.5 h-3.5" />
                        <span>Scan / Auto-Fill Passport</span>
                      </>
                    )}
                  </button>
                </div>

                {passportScanSuccess && (
                  <div className="mt-2.5 p-2 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-center gap-2 text-xs text-emerald-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Passport successfully scanned & 6-month validity verified!</span>
                  </div>
                )}
              </div>

              {/* Form Input Fields */}
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Given Name(s) *
                    </label>
                    <input
                      id="input-given-names"
                      type="text"
                      value={traveler.givenNames}
                      onChange={(e) =>
                        setTraveler({ ...traveler, givenNames: e.target.value.toUpperCase() })
                      }
                      placeholder="e.g. ALEXANDER"
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none uppercase font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Surname / Last Name *
                    </label>
                    <input
                      id="input-surname"
                      type="text"
                      value={traveler.surname}
                      onChange={(e) =>
                        setTraveler({ ...traveler, surname: e.target.value.toUpperCase() })
                      }
                      placeholder="e.g. MORGAN"
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none uppercase font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Passport Number *
                    </label>
                    <input
                      id="input-passport-number"
                      type="text"
                      value={traveler.passportNumber}
                      onChange={(e) =>
                        setTraveler({ ...traveler, passportNumber: e.target.value.toUpperCase() })
                      }
                      placeholder="e.g. Z8492019"
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none uppercase font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Gender
                    </label>
                    <select
                      id="select-gender"
                      value={traveler.gender}
                      onChange={(e) =>
                        setTraveler({ ...traveler, gender: e.target.value as any })
                      }
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none"
                    >
                      <option value="M">Male (M)</option>
                      <option value="F">Female (F)</option>
                      <option value="X">Non-binary / Other (X)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Date of Birth
                    </label>
                    <input
                      id="input-dob"
                      type="date"
                      value={traveler.dateOfBirth}
                      onChange={(e) =>
                        setTraveler({ ...traveler, dateOfBirth: e.target.value })
                      }
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Passport Expiry Date
                    </label>
                    <input
                      id="input-expiry-date"
                      type="date"
                      value={traveler.expiryDate}
                      onChange={(e) =>
                        setTraveler({ ...traveler, expiryDate: e.target.value })
                      }
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Biometric Visa Photo Studio */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-white">Biometric Visa Photo</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Atlys AI automatically whitens backgrounds & checks compliance with {country.name} immigration standards.
                </p>
              </div>

              {/* Photo Box Preview */}
              <div className="p-4 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col items-center justify-center text-center">
                <div
                  className={`w-36 h-44 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center relative overflow-hidden transition-all shadow-md ${
                    photoBackground === "white"
                      ? "bg-white border-zinc-300"
                      : photoBackground === "blue"
                      ? "bg-sky-100 border-sky-300"
                      : "bg-zinc-200 border-zinc-400"
                  }`}
                >
                  {traveler.selfiePhotoUrl ? (
                    <img
                      src={traveler.selfiePhotoUrl}
                      alt="Traveler Selfie"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center p-3 text-zinc-500">
                      <Camera className="w-8 h-8 mb-1 text-zinc-400" />
                      <span className="text-[10px] font-bold text-zinc-600">2x2 Visa Photo</span>
                    </div>
                  )}

                  {/* 2x2 Biometric Guide Overlay */}
                  <div className="absolute inset-2 border border-emerald-500/40 rounded-xl pointer-events-none flex items-center justify-center">
                    <span className="text-[8px] font-mono text-emerald-600 bg-white/80 px-1 rounded">
                      Face Area
                    </span>
                  </div>
                </div>

                {/* Background color toggle */}
                <div className="mt-3 flex items-center gap-2">
                  <span className="text-[11px] text-zinc-400">Background:</span>
                  <button
                    onClick={() => setPhotoBackground("white")}
                    className={`px-2.5 py-1 text-[10px] rounded-lg font-medium transition ${
                      photoBackground === "white"
                        ? "bg-white text-black font-bold"
                        : "bg-zinc-800 text-zinc-300"
                    }`}
                  >
                    Pure White
                  </button>
                  <button
                    onClick={() => setPhotoBackground("blue")}
                    className={`px-2.5 py-1 text-[10px] rounded-lg font-medium transition ${
                      photoBackground === "blue"
                        ? "bg-sky-400 text-black font-bold"
                        : "bg-zinc-800 text-zinc-300"
                    }`}
                  >
                    Light Blue
                  </button>
                </div>

                {/* Take / Generate Photo Button */}
                <button
                  id="btn-verify-selfie-photo"
                  onClick={handleVerifyPhoto}
                  disabled={isCheckingPhoto}
                  className="mt-3.5 w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-black font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition"
                >
                  {isCheckingPhoto ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Checking Biometric Compliance...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Capture & Auto-Clean Photo</span>
                    </>
                  )}
                </button>
              </div>

              {/* Compliance Checklist Box */}
              <div className="p-3 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-1.5 text-xs">
                <div className="font-bold text-zinc-200 flex items-center justify-between">
                  <span>Atlys Photo Studio Audit</span>
                  {photoScore && (
                    <span className="text-emerald-400 font-mono font-bold">
                      {photoScore}% Compliant
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-zinc-400 pt-1">
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" /> Face centered
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" /> Neutral expression
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" /> Plain backdrop
                  </span>
                  <span className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3 h-3" /> No glare or shadows
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Travel Dates & Accommodation */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-white">Travel Itinerary</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Provide your estimated dates and stay details for {country.name}.
                </p>
              </div>

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Entry / Arrival Date *
                    </label>
                    <input
                      id="input-entry-date"
                      type="date"
                      value={entryDate}
                      onChange={(e) => setEntryDate(e.target.value)}
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                      Exit / Departure Date *
                    </label>
                    <input
                      id="input-exit-date"
                      type="date"
                      value={exitDate}
                      onChange={(e) => setExitDate(e.target.value)}
                      className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                    Flight Number (Optional)
                  </label>
                  <input
                    id="input-flight-number"
                    type="text"
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value.toUpperCase())}
                    placeholder="e.g. EK 204 or VN 11"
                    className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none uppercase font-mono"
                  />
                </div>

                <div>
                  <label className="text-[11px] font-semibold text-zinc-300 block mb-1">
                    Hotel or Accommodation Address
                  </label>
                  <input
                    id="input-hotel-details"
                    type="text"
                    value={hotelDetails}
                    onChange={(e) => setHotelDetails(e.target.value)}
                    placeholder={`e.g. Downtown Hotel, ${country.capital}`}
                    className="w-full p-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white focus:border-emerald-500 outline-none"
                  />
                </div>

                {/* Express Guarantee Protection Addon */}
                <div
                  id="toggle-express-protection"
                  onClick={() => setExpressProtection(!expressProtection)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    expressProtection
                      ? "bg-emerald-950/30 border-emerald-500 ring-1 ring-emerald-500/40"
                      : "bg-zinc-900 border-zinc-800 text-zinc-400"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center ${
                        expressProtection ? "bg-emerald-500 text-black" : "border border-zinc-600"
                      }`}
                    >
                      {expressProtection && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white flex items-center gap-1.5">
                        <span>Atlys On-Time Guarantee & Express Expedite</span>
                        <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 rounded font-mono">
                          RECOMMENDED
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 mt-0.5">
                        Free re-application + 100% money back if visa is not delivered on time.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400">+$5</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Review & Transparent Price Breakdown */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-white">Review Application</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Confirm your details before proceeding to guaranteed submission.
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{country.flag}</span>
                    <div>
                      <div className="text-xs font-bold text-white">{country.name}</div>
                      <div className="text-[10px] text-zinc-400">{plan.title}</div>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 text-[10px] font-bold rounded-full">
                    {plan.processingTime}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Traveler</span>
                    <span className="font-semibold text-zinc-200 uppercase font-mono">
                      {traveler.givenNames} {traveler.surname}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Passport No.</span>
                    <span className="font-semibold text-zinc-200 uppercase font-mono">
                      {traveler.passportNumber}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Entry Date</span>
                    <span className="font-semibold text-zinc-200">{entryDate}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 block">Exit Date</span>
                    <span className="font-semibold text-zinc-200">{exitDate}</span>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2">
                <div className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">
                  Transparent Price Breakdown
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-300">
                  <span>Official Government Fee</span>
                  <span className="font-mono">${plan.costGovernment}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-zinc-300">
                  <span>Atlys Processing & Verification</span>
                  <span className="font-mono">${plan.costService}</span>
                </div>
                {expressProtection && (
                  <div className="flex items-center justify-between text-xs text-zinc-300">
                    <span>On-Time Guarantee Protection</span>
                    <span className="font-mono">$5</span>
                  </div>
                )}
                <div className="pt-2 border-t border-zinc-800 flex items-center justify-between text-sm font-extrabold text-white">
                  <span>Total Amount</span>
                  <span className="text-emerald-400 font-mono">
                    ${plan.costGovernment + plan.costService + (expressProtection ? 5 : 0)} USD
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Payment & Instant Submission */}
          {currentStep === 5 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-white">Instant Payment</h3>
                <p className="text-xs text-zinc-400 mt-0.5">
                  Select your preferred payment method. Encrypted with 256-bit SSL.
                </p>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                {[
                  { id: "Google Pay", label: "Google Pay (1-Tap)", icon: Sparkles },
                  { id: "Apple Pay", label: "Apple Pay", icon: Sparkles },
                  { id: "Credit Card", label: "Credit / Debit Card (Visa, MC, Amex)", icon: CreditCard },
                  { id: "Instant UPI", label: "Instant UPI / QR Code", icon: Lock },
                ].map((m) => {
                  const isSelected = paymentMethod === m.id;
                  return (
                    <div
                      key={m.id}
                      id={`pay-method-${m.id.replace(/\s+/g, "-")}`}
                      onClick={() => setPaymentMethod(m.id as any)}
                      className={`p-3.5 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                        isSelected
                          ? "bg-emerald-950/40 border-emerald-500 text-white ring-1 ring-emerald-500"
                          : "bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-850"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected ? "border-emerald-400 bg-emerald-400" : "border-zinc-600"
                          }`}
                        >
                          {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-black"></div>}
                        </div>
                        <span className="text-xs font-bold">{m.label}</span>
                      </div>
                      <m.icon className="w-4 h-4 text-emerald-400" />
                    </div>
                  );
                })}
              </div>

              {/* Security Seal */}
              <div className="p-3 bg-zinc-900/60 rounded-xl border border-zinc-800 flex items-center gap-2.5 text-[11px] text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  100% On-Time Guarantee active. If not delivered by guaranteed date, full amount is refunded automatically.
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Sticky Action Bar */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800/90 flex items-center justify-between gap-4 sticky bottom-0 z-20 shadow-2xl">
          <div>
            <span className="text-[10px] text-zinc-500 uppercase font-mono block">Total Due</span>
            <span className="text-base font-extrabold text-emerald-400 font-mono">
              ${plan.costGovernment + plan.costService + (expressProtection ? 5 : 0)} USD
            </span>
          </div>

          {currentStep < 5 ? (
            <button
              id="btn-next-step"
              onClick={() => {
                if (currentStep === 1 && !isStep1Valid) {
                  handleAutoFillSamplePassport();
                  return;
                }
                setCurrentStep((prev) => (prev + 1) as any);
              }}
              className="flex-1 py-3.5 px-5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-black font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-950 flex items-center justify-center gap-2 active:scale-95 transition"
            >
              <span>{currentStep === 1 && !isStep1Valid ? "Scan & Continue" : "Continue"}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              id="btn-pay-and-submit"
              onClick={handleCompleteApplication}
              disabled={isProcessingPayment}
              className="flex-1 py-3.5 px-5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-black font-black text-sm rounded-2xl shadow-xl shadow-emerald-950 flex items-center justify-center gap-2 active:scale-95 transition disabled:opacity-50"
            >
              {isProcessingPayment ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Processing Guarantee...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Pay & Submit Application</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
