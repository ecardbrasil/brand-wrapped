import React from "react";
import { useCurrentFrame } from "remotion";
import { brand } from "./brand";
import { color, type } from "./theme";
import { Wordmark } from "./ui";

const Round: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: 999,
      background: "rgba(0,0,0,0.45)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {children}
  </div>
);

// Story interface: progress bars, back button, brand, sound and "Next".
export const StoryChrome: React.FC<{ starts: number[]; durations: number[]; visible: (i: number) => boolean }> = ({
  starts,
  durations,
  visible,
}) => {
  const frame = useCurrentFrame();
  const current = starts.findIndex((s, i) => frame >= s && frame < s + durations[i]);
  if (current < 0 || !visible(current)) return null;

  return (
    <>
      <div style={{ position: "absolute", left: 30, right: 30, top: 34, display: "flex", gap: 8 }}>
        {starts.map((s, i) => {
          const p = i < current ? 1 : i > current ? 0 : (frame - s) / durations[i];
          return (
            <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.3)", overflow: "hidden" }}>
              <div style={{ width: `${p * 100}%`, height: "100%", background: color.white }} />
            </div>
          );
        })}
      </div>

      <div style={{ position: "absolute", left: 40, right: 40, top: 70, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Round size={76}>
          <svg width={28} height={28} viewBox="0 0 28 28">
            <path d="M18 4L8 14l10 10" stroke={color.white} strokeWidth={3.5} fill="none" />
          </svg>
        </Round>
        <Wordmark tone="white" width={170} />
        <Round size={76}>
          <svg width={34} height={30} viewBox="0 0 34 30">
            <path d="M3 10h6l8-7v24l-8-7H3z" fill={color.white} />
            <path d="M22 9c3 3 3 9 0 12M26 5c5 5 5 15 0 20" stroke={color.white} strokeWidth={2.6} fill="none" />
          </svg>
        </Round>
      </div>

      <div style={{ position: "absolute", left: 50, bottom: 60, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
        <div style={{ ...type.body, fontSize: 28, color: color.white }}>{brand.ui.next}</div>
        <Round size={64}>
          <svg width={24} height={28} viewBox="0 0 24 28">
            <path d="M12 2v22M3 15l9 9 9-9" stroke={color.white} strokeWidth={3} fill="none" />
          </svg>
        </Round>
      </div>
    </>
  );
};
