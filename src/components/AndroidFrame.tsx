import React, { useState, useEffect } from "react";
import { 
  Wifi, 
  BatteryMedium, 
  Smartphone, 
  Maximize2, 
  ShieldCheck, 
  Sparkles,
  SignalHigh
} from "lucide-react";
import { ViewMode } from "../types";

interface AndroidFrameProps {
  children: React.ReactNode;
  viewMode: ViewMode;
  onToggleViewMode: () => void;
  activeTab: string;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({
  children,
  viewMode,
  onToggleViewMode,
  activeTab,
}) => {
  const [currentTime, setCurrentTime] = useState("9:41");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes();
      const formattedMins = minutes < 10 ? `0${minutes}` : minutes;
      setCurrentTime(`${hours}:${formattedMins}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-black text-zinc-100 flex flex-col items-center justify-start p-0 sm:py-6 sm:px-4">
      {/* Top Banner Toolbar */}
      <header className="w-full max-w-5xl flex items-center justify-between px-4 py-2.5 mb-2 bg-zinc-900/80 backdrop-blur-md rounded-2xl border border-zinc-800/80 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-semibold text-emerald-400 tracking-wide uppercase">
              Atlys Android App
            </span>
          </div>
          <span className="hidden md:inline-flex items-center gap-1 text-xs text-zinc-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Visas on time. Guaranteed.
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-toggle-view-mode"
            onClick={onToggleViewMode}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-medium bg-zinc-800 hover:bg-zinc-700 active:scale-95 text-zinc-200 rounded-xl border border-zinc-700 transition"
            title="Toggle between Android phone frame and fullscreen mode"
          >
            {viewMode === "mobile-frame" ? (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Fullscreen View</span>
              </>
            ) : (
              <>
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">Android Phone Frame</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main
        className={`w-full transition-all duration-300 ${
          viewMode === "mobile-frame"
            ? "max-w-[430px] sm:h-[880px] h-screen sm:rounded-[44px] sm:border-[10px] sm:border-zinc-800 sm:shadow-2xl sm:shadow-emerald-950/20 relative flex flex-col bg-zinc-950 overflow-hidden"
            : "max-w-3xl min-h-[850px] rounded-2xl border border-zinc-800 bg-zinc-950 relative flex flex-col shadow-2xl overflow-hidden"
        }`}
      >
        {/* Android Status Bar */}
        <div className="w-full h-11 px-6 bg-zinc-950 text-zinc-300 flex items-center justify-between text-xs font-medium select-none z-30 shrink-0 border-b border-zinc-900/60">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-zinc-100">{currentTime}</span>
            <div className="hidden sm:flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-950/40 px-1.5 py-0.5 rounded font-mono">
              <Sparkles className="w-2.5 h-2.5" />
              <span>ATLYS</span>
            </div>
          </div>

          {/* Camera Punch Hole in Mobile Frame Mode */}
          {viewMode === "mobile-frame" && (
            <div className="w-4 h-4 rounded-full bg-zinc-900 border border-zinc-800/80 shadow-inner flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-zinc-950 ring-1 ring-zinc-800"></div>
            </div>
          )}

          <div className="flex items-center gap-2 text-zinc-300">
            <SignalHigh className="w-3.5 h-3.5 text-zinc-300" />
            <span className="text-[10px] font-bold text-zinc-300">5G</span>
            <Wifi className="w-3.5 h-3.5 text-zinc-300" />
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] font-medium text-zinc-300">98%</span>
              <BatteryMedium className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>

        {/* Dynamic App Content */}
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar relative bg-zinc-950">
          {children}
        </div>

        {/* Android Gesture Bar at Bottom */}
        {viewMode === "mobile-frame" && (
          <div className="w-full h-4 bg-zinc-950 flex items-center justify-center shrink-0 z-30">
            <div className="w-32 h-1 bg-zinc-600/80 rounded-full"></div>
          </div>
        )}
      </main>
    </div>
  );
};
