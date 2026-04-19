import React, { useEffect, useRef, useState } from "react";
import IpadFrame from "./IpadFrame";
import ProfitScene from "./dashboards/ProfitScene";
import OrdersScene from "./dashboards/OrdersScene";
import CopilotScene from "./dashboards/CopilotScene";

/**
 * Inside the iPad:
 * - auto-scrolling loop of a stacked dashboard
 * - scene-swap driven by `sceneIndex` (0..2) from parent scroll-pinning
 */
const scenes = [ProfitScene, OrdersScene, CopilotScene];

export default function DashboardScroller({ sceneIndex = 0 }) {
  const [active, setActive] = useState(sceneIndex);
  const [prev, setPrev] = useState(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (sceneIndex === active) return;
    setPrev(active);
    setActive(sceneIndex);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setPrev(null), 650);
    return () => clearTimeout(timerRef.current);
  }, [sceneIndex, active]);

  const Active = scenes[active];
  const Prev = prev !== null ? scenes[prev] : null;

  return (
    <IpadFrame>
      <div className="absolute inset-0 pt-6 scroll-mask">
        <div className="relative h-full w-full overflow-hidden">
          {/* Auto-scrolling track of the active scene (duplicated for loop) */}
          <div className="auto-scroll-track">
            <div className="w-full">
              <Active />
            </div>
            <div className="w-full" aria-hidden>
              <Active />
            </div>
          </div>

          {/* Outgoing scene fade */}
          {Prev && (
            <div
              key={`prev-${prev}`}
              className="absolute inset-0 pointer-events-none"
              style={{
                animation: "fadeOut 600ms ease forwards",
              }}
            >
              <div className="auto-scroll-track">
                <div className="w-full">
                  <Prev />
                </div>
                <div className="w-full" aria-hidden>
                  <Prev />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Scene indicator dots */}
      <div className="absolute bottom-3 left-0 right-0 z-30 flex justify-center gap-1.5">
        {scenes.map((_, i) => (
          <span
            key={i}
            data-testid={`ipad-scene-dot-${i}`}
            className={`h-1 rounded-full transition-all duration-500 ${
              i === active ? "w-6 bg-white" : "w-1.5 bg-white/30"
            }`}
          />
        ))}
      </div>

      <style>{`
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
      `}</style>
    </IpadFrame>
  );
}
