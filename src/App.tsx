import React, { useState } from "react";
import { AndroidFrame } from "./components/AndroidFrame";
import { BottomNav } from "./components/BottomNav";
import { HomeTab } from "./components/HomeTab";
import { ExploreTab } from "./components/ExploreTab";
import { MyVisasTab } from "./components/MyVisasTab";
import { ToolsTab } from "./components/ToolsTab";
import { AccountTab } from "./components/AccountTab";
import { CountryDetailsModal } from "./components/CountryDetailsModal";
import { ApplicationFlowModal } from "./components/ApplicationFlowModal";
import { CountryVisaInfo, VisaPlanOption, VisaApplication, ActiveTab, ViewMode } from "./types";
import { COUNTRIES_DATA, INITIAL_SAVED_VISAS } from "./data/countries";

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("mobile-frame");
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [selectedCitizenship, setSelectedCitizenship] = useState("India");
  const [applications, setApplications] = useState<VisaApplication[]>(INITIAL_SAVED_VISAS);

  // Modal States
  const [selectedCountryForDetails, setSelectedCountryForDetails] = useState<CountryVisaInfo | null>(null);
  const [applicationTarget, setApplicationTarget] = useState<{
    country: CountryVisaInfo;
    plan: VisaPlanOption;
  } | null>(null);

  const activeVisasCount = applications.filter((a) => a.status === "APPROVED").length;

  const handleSelectCountry = (country: CountryVisaInfo) => {
    setSelectedCountryForDetails(country);
  };

  const handleStartApplication = (country: CountryVisaInfo, plan: VisaPlanOption) => {
    setSelectedCountryForDetails(null);
    setApplicationTarget({ country, plan });
  };

  const handleApplicationCompleted = (newApp: VisaApplication) => {
    setApplications((prev) => [newApp, ...prev]);
    setApplicationTarget(null);
    setActiveTab("my-visas");
  };

  return (
    <AndroidFrame
      viewMode={viewMode}
      onToggleViewMode={() =>
        setViewMode((prev) => (prev === "mobile-frame" ? "fullscreen" : "mobile-frame"))
      }
      activeTab={activeTab}
    >
      {/* Tab Screen Router */}
      <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar relative">
        {activeTab === "home" && (
          <HomeTab
            onSelectCountry={handleSelectCountry}
            onOpenPassportScanner={() => {
              const uae = COUNTRIES_DATA[0];
              handleStartApplication(uae, uae.plans[0]);
            }}
            onOpenPhotoStudio={() => setActiveTab("tools")}
            onOpenAiAdvisor={() => setActiveTab("tools")}
            selectedCitizenship={selectedCitizenship}
            onChangeCitizenship={setSelectedCitizenship}
          />
        )}

        {activeTab === "explore" && (
          <ExploreTab
            onSelectCountry={handleSelectCountry}
            selectedCitizenship={selectedCitizenship}
          />
        )}

        {activeTab === "my-visas" && (
          <MyVisasTab
            applications={applications}
            onSelectApplication={(app) => {}}
            onExploreClick={() => setActiveTab("explore")}
          />
        )}

        {activeTab === "tools" && (
          <ToolsTab selectedCitizenship={selectedCitizenship} />
        )}

        {activeTab === "account" && (
          <AccountTab
            selectedCitizenship={selectedCitizenship}
            onChangeCitizenship={setSelectedCitizenship}
          />
        )}
      </div>

      {/* Persistent Bottom Android Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        activeVisasCount={activeVisasCount}
      />

      {/* Country Detail & Plan Selector Modal */}
      {selectedCountryForDetails && (
        <CountryDetailsModal
          country={selectedCountryForDetails}
          onClose={() => setSelectedCountryForDetails(null)}
          onStartApplication={handleStartApplication}
          selectedCitizenship={selectedCitizenship}
        />
      )}

      {/* Step-by-Step Visa Application Flow Modal */}
      {applicationTarget && (
        <ApplicationFlowModal
          country={applicationTarget.country}
          plan={applicationTarget.plan}
          selectedCitizenship={selectedCitizenship}
          onClose={() => setApplicationTarget(null)}
          onApplicationCompleted={handleApplicationCompleted}
        />
      )}
    </AndroidFrame>
  );
}
