export type VisaType = "eVisa" | "Visa on Arrival" | "Visa Free" | "Sticker Visa" | "eTA / Arrival Card";

export interface VisaRequirementItem {
  id: string;
  name: string;
  description: string;
  icon: "passport" | "photo" | "flight" | "hotel" | "bank" | "idcard";
  required: boolean;
}

export interface VisaPlanOption {
  id: string;
  title: string;
  entryType: "Single Entry" | "Multiple Entry";
  validityDays: number;
  maxStayDays: number;
  processingTime: string;
  guaranteedHours: number;
  costGovernment: number;
  costService: number;
  currency: string;
  isPopular?: boolean;
}

export interface CountryVisaInfo {
  id: string;
  name: string;
  code: string;
  flag: string;
  capital: string;
  continent: "Asia" | "Europe" | "Middle East" | "Americas" | "Africa" | "Oceania";
  coverImg: string;
  visaType: VisaType;
  primaryProcessingTime: string;
  guaranteedDeliveryDays: number;
  zeroRejectionRate: number; // e.g. 99.4%
  entryType: string;
  validity: string;
  maxStay: string;
  governmentFee: number;
  atlysFee: number;
  currency: string;
  description: string;
  tags: string[];
  plans: VisaPlanOption[];
  requirements: VisaRequirementItem[];
  tips: string[];
  faqs: { question: string; answer: string }[];
}

export interface Traveler {
  id: string;
  givenNames: string;
  surname: string;
  passportNumber: string;
  nationality: string;
  countryCode: string;
  dateOfBirth: string;
  expiryDate: string;
  gender: "M" | "F" | "X";
  passportPhotoUrl?: string;
  selfiePhotoUrl?: string;
  isSaved?: boolean;
}

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "VERIFYING_DOCUMENTS"
  | "GOVERNMENT_PROCESSING"
  | "APPROVED"
  | "REJECTED";

export interface TimelineStep {
  id: string;
  title: string;
  description: string;
  time: string;
  status: "completed" | "in_progress" | "pending";
}

export interface VisaApplication {
  id: string;
  applicationNumber: string;
  destinationCountry: CountryVisaInfo;
  citizenship: string;
  plan: VisaPlanOption;
  status: ApplicationStatus;
  createdAt: string;
  guaranteedDeliveryDate: string;
  actualIssuedDate?: string;
  travelers: Traveler[];
  travelDates: {
    entry: string;
    exit: string;
  };
  flightNumber?: string;
  hotelDetails?: string;
  payment: {
    total: number;
    govtFee: number;
    atlysFee: number;
    protectionFee: number;
    currency: string;
    paidAt: string;
    paymentMethod: "Google Pay" | "Credit Card" | "Apple Pay" | "Instant UPI";
    transactionId: string;
  };
  visaPermitNumber?: string;
  qrCodeToken?: string;
  barcodeData?: string;
  timeline: TimelineStep[];
  expressProtection: boolean;
}

export type ActiveTab = "home" | "explore" | "my-visas" | "tools" | "account";
export type ViewMode = "mobile-frame" | "fullscreen";
