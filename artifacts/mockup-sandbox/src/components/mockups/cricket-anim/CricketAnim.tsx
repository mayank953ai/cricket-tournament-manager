import { useEffect, useRef, useState } from "react";

export default function CricketAnim() {
  const [phase, setPhase] = useState<"idle" | "swing" | "hit" | "fly" | "reset">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const schedule = (fn: () => void, ms: number) => {
    timerRef.current = setTimeout(fn, ms);
  };

  useEffect(() => {
    // Auto-start after a short pause
    schedule(() => setPhase("swing"), 800);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  useEffect(() => {
    if (phase === "swing") {
      schedule(() => setPhase("hit"), 400);
    } else if (phase === "hit") {
      schedule(() => setPhase("fly"), 80);
    } else if (phase === "fly") {
      schedule(() => setPhase("reset"), 1400);
    } else if (phase === "reset") {
      schedule(() => setPhase("idle"), 300);
    } else if (phase === "idle") {
      schedule(() => setPhase("swing"), 1200);
    }
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [phase]);

  // Bat: rotates from rest (~-20deg) → swing (~60deg)
  const batRotation =
    phase === "idle" || phase === "reset" ? -20 :
    phase === "swing" ? 55 :
    phase === "hit" || phase === "fly" ? 65 : -20;

  const batTransition =
    phase === "swing" ? "transform 0.38s cubic-bezier(0.25, 0.1, 0.25, 1.5)" :
    phase === "hit" ? "transform 0.07s ease-out" :
    phase === "reset" ? "transform 0.25s ease-in" :
    "none";

  // Ball: starts near bat, flies off on hit
  const ballX =
    phase === "idle" || phase === "swing" || phase === "hit" ? 210 :
    phase === "fly" ? 520 :
    phase === "reset" ? 220 : 210;

  const ballY =
    phase === "idle" || phase === "swing" || phase === "hit" ? 248 :
    phase === "fly" ? 90 :
    phase === "reset" ? 248 : 248;

  const ballScale =
    phase === "fly" ? 0.55 : 1;

  const ballOpacity =
    phase === "reset" ? 0 : 1;

  const ballTransition =
    phase === "fly" ? "all 1.35s cubic-bezier(0.2, 0.8, 0.4, 1)" :
    phase === "reset" ? "opacity 0.15s ease" :
    phase === "idle" ? "none" :
    "none";

  // Impact burst
  const showBurst = phase === "hit" || phase === "fly";

  // Stumps wobble on hit
  const stumpsAnim = phase === "fly" ? "stumpsShake 0.3s ease-out" : "none";

  // Seam rotation on ball
  const seamRotation = phase === "fly" ? 720 : 0;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        minHeight: 480,
        background: "linear-gradient(180deg, #0a1a0f 0%, #0d2415 40%, #0f2e18 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <style>{`
        @keyframes stumpsShake {
          0%   { transform: rotate(0deg); }
          20%  { transform: rotate(6deg); }
          40%  { transform: rotate(-5deg); }
          60%  { transform: rotate(4deg); }
          80%  { transform: rotate(-2deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes burstFade {
          0%   { opacity: 1; transform: scale(0.6); }
          60%  { opacity: 0.8; transform: scale(1.4); }
          100% { opacity: 0; transform: scale(1.8); }
        }
        @keyframes sparkle {
          0%   { opacity: 1; transform: translate(0, 0) scale(1); }
          100% { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0); }
        }
        @keyframes groundShimmer {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.7; }
        }
        @keyframes pitchLine {
          0%, 100% { opacity: 0.15; }
          50%       { opacity: 0.3; }
        }
        @keyframes floatIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Pitch / ground */}
      <div style={{
        position: "absolute",
        bottom: 60,
        left: "50%",
        transform: "translateX(-50%)",
        width: 420,
        height: 14,
        background: "linear-gradient(90deg, transparent, #2d5a1b 20%, #3a7a24 50%, #2d5a1b 80%, transparent)",
        borderRadius: 8,
        animation: "groundShimmer 3s ease-in-out infinite",
      }} />

      {/* Pitch centre strip */}
      <div style={{
        position: "absolute",
        bottom: 60,
        left: "50%",
        transform: "translateX(-50%)",
        width: 160,
        height: 10,
        background: "linear-gradient(90deg, transparent, #c8a96e 20%, #d4b87a 50%, #c8a96e 80%, transparent)",
        borderRadius: 6,
        animation: "pitchLine 3s ease-in-out infinite",
      }} />

      {/* CricOS wordmark */}
      <div style={{
        position: "absolute",
        top: 28,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: 8,
        animation: "floatIn 0.6s ease-out both",
      }}>
        <div style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: "linear-gradient(135deg, #22c55e, #15803d)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
        }}>🏏</div>
        <div>
          <div style={{ color: "#e8f5e9", fontWeight: 700, fontSize: 16, letterSpacing: 1 }}>CricOS</div>
          <div style={{ color: "#4ade80", fontSize: 10, letterSpacing: 2, opacity: 0.8 }}>IPL 2026</div>
        </div>
      </div>

      {/* Main scene SVG */}
      <svg
        width="560"
        height="340"
        viewBox="0 0 560 340"
        style={{ position: "relative", zIndex: 2 }}
        overflow="visible"
      >
        {/* Ground shadow under scene */}
        <ellipse cx="230" cy="310" rx="140" ry="10" fill="rgba(0,0,0,0.35)" />

        {/* ── STUMPS ── */}
        <g
          transform="translate(130, 200)"
          style={{ animation: stumpsAnim, transformOrigin: "20px 80px" }}
        >
          {/* Bails */}
          <rect x="3" y="3" width="6" height="3" rx="1.5" fill="#e8d5a0" opacity="0.9" />
          <rect x="11" y="3" width="6" height="3" rx="1.5" fill="#e8d5a0" opacity="0.9" />
          <rect x="19" y="3" width="6" height="3" rx="1.5" fill="#e8d5a0" opacity="0.9" />
          {/* Three stumps */}
          {[4, 12, 20].map((x, i) => (
            <rect key={i} x={x} y={5} width={4} height={90} rx={2} fill="#d4b87a" />
          ))}
          {/* Crease line */}
          <line x1={-6} y1={95} x2={36} y2={95} stroke="#fff" strokeWidth={1.5} strokeOpacity={0.4} />
        </g>

        {/* ── BATSMAN body ── */}
        <g transform="translate(190, 155)">
          {/* Legs */}
          <rect x="8" y="78" width="10" height="55" rx="5"
            fill="#3a5c44"
            style={{ transformOrigin: "13px 78px" }}
          />
          <rect x="22" y="78" width="10" height="55" rx="5" fill="#3a5c44" />
          {/* Pads */}
          <rect x="5" y="82" width="16" height="45" rx="8" fill="#e8e8e8" opacity="0.9" />
          <rect x="19" y="82" width="16" height="45" rx="8" fill="#e8e8e8" opacity="0.9" />
          {/* Pad stripes */}
          {[90, 100, 110, 120].map(y => (
            <line key={y} x1={6} y1={y} x2={20} y2={y} stroke="#ccc" strokeWidth={1} />
          ))}
          {/* Torso */}
          <rect x="6" y="30" width="32" height="50" rx="8"
            fill="#1a4a2e"
            stroke="#22c55e" strokeWidth={1} strokeOpacity={0.5}
          />
          {/* Jersey number */}
          <text x="22" y="58" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="bold" fontFamily="monospace">18</text>
          {/* Helmet */}
          <ellipse cx="22" cy="22" rx="16" ry="14" fill="#0f2818" />
          <ellipse cx="22" cy="18" rx="14" ry="10" fill="#1a4a2e" />
          {/* Helmet grill */}
          <path d="M 10 26 Q 22 32 34 26" stroke="#888" strokeWidth={2} fill="none" />
          <line x1="14" y1="26" x2="12" y2="32" stroke="#888" strokeWidth={1.5} />
          <line x1="20" y1="27" x2="19" y2="33" stroke="#888" strokeWidth={1.5} />
          <line x1="26" y1="27" x2="25" y2="33" stroke="#888" strokeWidth={1.5} />
          <line x1="32" y1="26" x2="31" y2="32" stroke="#888" strokeWidth={1.5} />
          {/* Gloves */}
          <ellipse cx="42" cy="72" rx="7" ry="6" fill="#c8a96e" />
          <ellipse cx="46" cy="76" rx="7" ry="6" fill="#c8a96e" />
        </g>

        {/* ── BAT ── */}
        <g
          transform="translate(222, 230)"
          style={{
            transform: `translate(222px, 230px) rotate(${batRotation}deg)`,
            transformOrigin: "0px 0px",
            transition: batTransition,
          }}
        >
          {/* Handle */}
          <rect x="-4" y="-110" width="8" height="60" rx="4" fill="#c8a96e" />
          {/* Handle grip wrapping */}
          {[-105, -95, -85, -75, -65, -60].map((y, i) => (
            <line key={i} x1={-4} y1={y} x2={4} y2={y} stroke="#8b6914" strokeWidth={2} opacity={0.6} />
          ))}
          {/* Blade */}
          <path
            d="M -11 -52 L -13 20 Q -13 28 0 30 Q 13 28 13 20 L 11 -52 Z"
            fill="#d4b87a"
            stroke="#b8966a"
            strokeWidth={1}
          />
          {/* Bat sweet spot */}
          <ellipse cx="0" cy="-10" rx="7" ry="20" fill="#c8a96e" opacity="0.4" />
          {/* Brand line */}
          <line x1="-8" y1="-5" x2="8" y2="-5" stroke="#a07840" strokeWidth={1.5} />
        </g>

        {/* ── IMPACT BURST ── */}
        {showBurst && (
          <g transform={`translate(${ballX}, ${ballY})`}>
            <circle cx="0" cy="0" r="22"
              fill="rgba(255,220,50,0.15)"
              stroke="rgba(255,220,50,0.7)"
              strokeWidth={2}
              style={{ animation: "burstFade 0.5s ease-out both" }}
            />
            {/* Spark lines */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const tx = Math.cos(rad) * 35;
              const ty = Math.sin(rad) * 35;
              return (
                <line
                  key={i}
                  x1={0} y1={0}
                  x2={Math.cos(rad) * 14} y2={Math.sin(rad) * 14}
                  stroke="#ffe135"
                  strokeWidth={2}
                  strokeLinecap="round"
                  style={{
                    animation: `sparkle 0.45s ease-out both`,
                    ["--tx" as string]: `${tx}px`,
                    ["--ty" as string]: `${ty}px`,
                  }}
                />
              );
            })}
          </g>
        )}

        {/* ── BALL ── */}
        <g
          style={{
            transform: `translate(${ballX}px, ${ballY}px) scale(${ballScale})`,
            opacity: ballOpacity,
            transition: ballTransition,
          }}
        >
          {/* Ball shadow */}
          <ellipse cx="0" cy="16" rx="10" ry="4" fill="rgba(0,0,0,0.3)" />
          {/* Ball body */}
          <circle cx="0" cy="0" r="13" fill="#c0392b" />
          <circle cx="0" cy="0" r="13" fill="url(#ballGradient)" />
          {/* Seam */}
          <g style={{
            transform: `rotate(${seamRotation}deg)`,
            transformOrigin: "0px 0px",
            transition: phase === "fly" ? "transform 1.35s linear" : "none",
          }}>
            <path d="M 0 -13 Q 7 -6 7 0 Q 7 6 0 13" stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} fill="none" />
            <path d="M 0 -13 Q -7 -6 -7 0 Q -7 6 0 13" stroke="rgba(255,255,255,0.6)" strokeWidth={1.5} fill="none" />
          </g>
          {/* Shine */}
          <circle cx="-4" cy="-4" r="4" fill="rgba(255,255,255,0.25)" />
          <defs>
            <radialGradient id="ballGradient" cx="35%" cy="35%">
              <stop offset="0%" stopColor="#e74c3c" />
              <stop offset="100%" stopColor="#7b1a12" />
            </radialGradient>
          </defs>
        </g>

        {/* ── FLIGHT TRAIL ── */}
        {(phase === "fly") && (
          <g opacity="0.5">
            {[0.8, 0.5, 0.3, 0.15].map((op, i) => (
              <circle
                key={i}
                cx={ballX - 18 * (i + 1)}
                cy={ballY + 10 * (i + 1)}
                r={9 - i * 1.5}
                fill="rgba(255,100,60,0)"
                stroke="rgba(255,180,60,0.5)"
                strokeWidth={1}
                opacity={op}
                style={{
                  animation: `burstFade ${0.3 + i * 0.1}s ease-out both`,
                }}
              />
            ))}
          </g>
        )}

        {/* ── SIX label ── */}
        {phase === "fly" && (
          <text
            x="430" y="70"
            textAnchor="middle"
            fill="#ffe135"
            fontSize="36"
            fontWeight="900"
            fontFamily="'Inter', sans-serif"
            style={{
              animation: "floatIn 0.3s ease-out both",
              filter: "drop-shadow(0 0 8px rgba(255,225,53,0.8))",
            }}
          >
            SIX!
          </text>
        )}
      </svg>

      {/* Bottom label */}
      <div style={{
        position: "absolute",
        bottom: 20,
        left: "50%",
        transform: "translateX(-50%)",
        color: "#4ade80",
        fontSize: 11,
        letterSpacing: 3,
        fontWeight: 600,
        opacity: 0.6,
        textTransform: "uppercase",
      }}>
        Tournament Manager
      </div>
    </div>
  );
}
