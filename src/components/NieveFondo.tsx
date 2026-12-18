import type { CSSProperties } from "react";

interface CopoConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  drift: string;
  soloEscritorio?: boolean;
}

const COPOS: CopoConfig[] = [
  { left: "4%", size: 5, duration: "15s", delay: "-3s", opacity: 0.7, drift: "12px" },
  { left: "10%", size: 4, duration: "19s", delay: "-11s", opacity: 0.55, drift: "-10px", soloEscritorio: true },
  { left: "16%", size: 6, duration: "14s", delay: "-6s", opacity: 0.65, drift: "14px" },
  { left: "22%", size: 4, duration: "21s", delay: "-15s", opacity: 0.5, drift: "-12px", soloEscritorio: true },
  { left: "28%", size: 5, duration: "16s", delay: "-9s", opacity: 0.68, drift: "10px" },
  { left: "34%", size: 7, duration: "18s", delay: "-2s", opacity: 0.55, drift: "-14px", soloEscritorio: true },
  { left: "40%", size: 4, duration: "13s", delay: "-8s", opacity: 0.65, drift: "11px" },
  { left: "46%", size: 5, duration: "20s", delay: "-14s", opacity: 0.5, drift: "-9px", soloEscritorio: true },
  { left: "52%", size: 6, duration: "15s", delay: "-4s", opacity: 0.68, drift: "13px" },
  { left: "58%", size: 4, duration: "17s", delay: "-12s", opacity: 0.55, drift: "-11px", soloEscritorio: true },
  { left: "64%", size: 5, duration: "14s", delay: "-7s", opacity: 0.65, drift: "12px" },
  { left: "70%", size: 6, duration: "22s", delay: "-16s", opacity: 0.48, drift: "-15px", soloEscritorio: true },
  { left: "76%", size: 4, duration: "16s", delay: "-5s", opacity: 0.7, drift: "9px" },
  { left: "82%", size: 5, duration: "19s", delay: "-13s", opacity: 0.52, drift: "-12px", soloEscritorio: true },
  { left: "88%", size: 6, duration: "15s", delay: "-1s", opacity: 0.68, drift: "14px" },
  { left: "93%", size: 4, duration: "18s", delay: "-10s", opacity: 0.58, drift: "-10px", soloEscritorio: true },
  { left: "96%", size: 5, duration: "17s", delay: "-8s", opacity: 0.64, drift: "8px" },
  { left: "7%", size: 7, duration: "21s", delay: "-17s", opacity: 0.5, drift: "-13px", soloEscritorio: true },
];

export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="capa-nieve pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COPOS.map((copo, idx) => {
        const estilo = {
          left: copo.left,
          width: `${copo.size}px`,
          height: `${copo.size}px`,
          opacity: copo.opacity,
          animationDuration: copo.duration,
          animationDelay: copo.delay,
          "--deriva": copo.drift,
        } as CSSProperties;

        return (
          <span
            key={idx}
            style={estilo}
            className={`copo-nieve ${copo.soloEscritorio ? "hidden sm:block" : ""}`}
          />
        );
      })}
    </div>
  );
}
