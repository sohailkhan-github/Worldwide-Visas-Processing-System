import React from "react";
import { 
  Home, 
  Compass, 
  Ticket, 
  Sparkles, 
  UserRound,
  Zap
} from "lucide-react";
import { ActiveTab } from "../types";

interface BottomNavProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  activeVisasCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onTabChange,
  activeVisasCount,
}) => {
  const tabs = [
    { id: "home" as ActiveTab, label: "Home", icon: Home },
    { id: "explore" as ActiveTab, label: "Explore", icon: Compass },
    { 
      id: "my-visas" as ActiveTab, 
      label: "My Visas", 
      icon: Ticket, 
      badge: activeVisasCount > 0 ? activeVisasCount : undefined 
    },
    { id: "tools" as ActiveTab, label: "AI & Tools", icon: Sparkles, highlight: true },
    { id: "account" as ActiveTab, label: "Account", icon: UserRound },
  ];

  return (
    <nav aria-label="Main Navigation" className="w-full bg-zinc-950/95 backdrop-blur-lg border-t border-zinc-800/80 px-2 py-1.5 flex items-center justify-around shrink-0 z-20 shadow-2xl">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`nav-tab-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`relative flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all duration-200 ${
              isActive
                ? "text-emerald-400 font-semibold"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            {/* Active Pill Glow */}
            {isActive && (
              <span className="absolute -top-1.5 w-8 h-1 bg-emerald-400 rounded-full shadow-[0_0_8px_#10b981]"></span>
            )}

            <div className="relative">
              <Icon
                className={`w-5 h-5 transition-transform ${
                  isActive ? "scale-110 stroke-[2.4]" : "stroke-[1.8]"
                }`}
              />

              {tab.badge !== undefined && (
                <span className="absolute -top-1.5 -right-2 px-1.5 py-0.2 min-w-4 h-4 bg-emerald-500 text-black text-[10px] font-extrabold rounded-full flex items-center justify-center ring-2 ring-zinc-950">
                  {tab.badge}
                </span>
              )}

              {tab.highlight && !isActive && (
                <span className="absolute -top-0.5 -right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
              )}
            </div>

            <span className="text-[11px] mt-1 tracking-tight">{tab.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
