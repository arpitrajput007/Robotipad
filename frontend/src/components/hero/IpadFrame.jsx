import React from "react";

/**
 * Pure-CSS iPad / tablet shell.
 * Renders a realistic dark tablet frame with a screen area.
 * Children render INSIDE the screen (the full screen area, already clipped).
 */
export default function IpadFrame({ children, className = "" }) {
  return (
    <div
      className={`ipad-shell ${className}`}
      data-testid="ipad-frame"
      style={{ width: "100%" }}
    >
      <span className="ipad-camera" aria-hidden />
      <div className="ipad-screen">
        {/* status bar */}
        <div className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-4 pt-2 text-[9px] font-mono text-white/60">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 live-dot" />
            LIVE · profitcontrol.app
          </span>
          <span>100%</span>
        </div>
        {children}
      </div>
    </div>
  );
}
