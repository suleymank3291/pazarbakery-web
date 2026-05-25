"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

const { gorselKlasor, gorselSayisi, kelimePairleri } = CONFIG.flexAnimasyon;

const MARQUEE_ITEMS = [
  "ekşi maya", "✦", "taze pişmiş", "✦", "el yapımı", "✦",
  "pazar bakery", "✦", "her sabah", "✦", "doğal malzeme", "✦",
  "piyade sokak", "✦", "ankara", "✦", "sabah fırından", "✦",
];

export default function FlexAnimasyon() {
  const isMobile = useIsMobile();
  const [frame, setFrame] = useState(0);
  const pair = kelimePairleri[frame % kelimePairleri.length];
  const imgIdx = frame % gorselSayisi;

  useEffect(() => {
    const t = setInterval(() => setFrame(p => p + 1), 1100);
    return () => clearInterval(t);
  }, []);

  const vertText = (txt: string, flip: boolean) => (
    <div
      key={`${txt}-${frame}`}
      style={{
        writingMode: "vertical-rl",
        transform: flip ? "rotate(180deg)" : "none",
        flexShrink: 0,
        display: "flex", alignItems: "center", justifyContent: "center",
        height: "clamp(240px, 39vw, 540px)",
      }}
    >
      <span style={{
        fontFamily: "var(--syne), sans-serif",
        fontWeight: 800,
        fontSize: "clamp(30px, 5vw, 72px)",
        color: "white",
        textTransform: "uppercase",
        letterSpacing: "0.1em",
        lineHeight: 1,
        animation: "fadeInWord 0.3s ease forwards",
      }}>
        {txt}
      </span>
    </div>
  );

  return (
    <section style={{ background: "var(--brown)", padding: "0", overflow: "hidden" }}>

      {/* Üst marquee — ters yön */}
      <div style={{
        position: "relative",
        padding: "clamp(16px, 2.2vw, 28px) 0",
        marginBottom: "clamp(28px, 4vw, 52px)",
        borderTop: "1px solid rgba(255,255,255,0.12)",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(0,0,0,0.10)",
      }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "8vw", zIndex: 1, background: "linear-gradient(to right, var(--brown), transparent)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "8vw", zIndex: 1, background: "linear-gradient(to left, var(--brown), transparent)", pointerEvents: "none" }} />
        <div style={{ display: "flex", animation: "flexMarqueeRev 38s linear infinite", width: "max-content" }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{
              fontFamily: item === "✦" ? "inherit" : "var(--syne), sans-serif",
              fontWeight: item === "✦" ? 400 : 700,
              fontSize: item === "✦" ? "clamp(8px, 0.7vw, 11px)" : "clamp(11px, 1.1vw, 16px)",
              color: item === "✦" ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.72)",
              letterSpacing: item === "✦" ? 0 : "0.18em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              padding: "0 clamp(16px, 2.2vw, 32px)",
              lineHeight: 1,
            }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Ana içerik */}
      {isMobile ? (
        /* Mobil: sol kelime üstte — görsel ortada — sağ kelime altta */
        <div style={{ padding: "0 0 clamp(20px, 4vw, 32px)" }}>
          {/* Üst kelime */}
          <div style={{ padding: "clamp(14px, 4vw, 20px) clamp(20px, 5vw, 32px)" }}>
            <span key={`${pair.sol}-top-${frame}`} style={{
              fontFamily: "var(--syne), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(28px, 9vw, 44px)",
              color: "white",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              lineHeight: 1,
              display: "block",
              animation: "fadeInWord 0.3s ease forwards",
            }}>{pair.sol}</span>
          </div>
          {/* Görsel */}
          <div style={{
            position: "relative", margin: "0 clamp(16px, 5vw, 24px)",
            borderRadius: 20, overflow: "hidden",
            aspectRatio: "4 / 3",
            boxShadow: "0 16px 48px rgba(26,22,18,0.28)",
          }}>
            {Array.from({ length: gorselSayisi }, (_, i) => (
              <div key={i} style={{
                position: "absolute", inset: 0,
                opacity: i === imgIdx ? 1 : 0,
                transition: "opacity 150ms",
              }}>
                <Image src={`${gorselKlasor}flex-${i + 1}.webp`} alt="" fill unoptimized style={{ objectFit: "cover" }} />
              </div>
            ))}
          </div>
          {/* Alt kelime */}
          <div style={{ padding: "clamp(14px, 4vw, 20px) clamp(20px, 5vw, 32px)", textAlign: "right" }}>
            <span key={`${pair.sag}-bot-${frame}`} style={{
              fontFamily: "var(--syne), sans-serif",
              fontWeight: 800,
              fontSize: "clamp(28px, 9vw, 44px)",
              color: "white",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              lineHeight: 1,
              display: "block",
              animation: "fadeInWord 0.3s ease forwards",
            }}>{pair.sag}</span>
          </div>
        </div>
      ) : (
        /* Desktop: dikey kelimeler + geniş görsel */
        <div style={{
          maxWidth: 1100, margin: "0 auto", padding: "0 24px",
          display: "flex", alignItems: "center", justifyContent: "center",
          gap: "clamp(8px, 1vw, 16px)",
        }}>
          {vertText(pair.sol, true)}
          <div style={{
            position: "relative", flexShrink: 0,
            width: "clamp(320px, 52vw, 720px)",
            height: "clamp(240px, 39vw, 540px)",
            borderRadius: 28, overflow: "hidden",
            boxShadow: "0 32px 80px rgba(26,22,18,0.3)",
          }}>
            {Array.from({ length: gorselSayisi }, (_, i) => (
              <div key={i} style={{
                position: "absolute", inset: 0,
                opacity: i === imgIdx ? 1 : 0,
                transition: "opacity 150ms",
                overflow: "hidden",
              }}>
                <div style={{
                  position: "absolute",
                  top: "50%", left: "50%",
                  width: "clamp(240px, 39vw, 540px)",
                  height: "clamp(320px, 52vw, 720px)",
                  transform: "translate(-50%, -50%) rotate(90deg)",
                  transformOrigin: "center",
                }}>
                  <Image src={`${gorselKlasor}flex-${i + 1}.webp`} alt="" fill unoptimized style={{ objectFit: "cover" }} />
                </div>
              </div>
            ))}
          </div>
          {vertText(pair.sag, false)}
        </div>
      )}

      {/* Alt marquee şerit */}
      <div style={{
        position: "relative",
        padding: "clamp(16px, 2.2vw, 28px) 0",
        marginTop: "clamp(28px, 4vw, 52px)",
        borderTop: "1px solid rgba(255,255,255,0.12)",
        borderBottom: "1px solid rgba(255,255,255,0.12)",
        background: "rgba(0,0,0,0.10)",
      }}>
        {/* Sol sis */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: "8vw", zIndex: 1,
          background: "linear-gradient(to right, var(--brown), transparent)",
          pointerEvents: "none",
        }} />
        {/* Sağ sis */}
        <div style={{
          position: "absolute", right: 0, top: 0, bottom: 0, width: "8vw", zIndex: 1,
          background: "linear-gradient(to left, var(--brown), transparent)",
          pointerEvents: "none",
        }} />

        <div style={{ display: "flex", animation: "flexMarquee 38s linear infinite", width: "max-content" }}>
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} style={{
              fontFamily: item === "✦" ? "inherit" : "var(--syne), sans-serif",
              fontWeight: item === "✦" ? 400 : 700,
              fontSize: item === "✦" ? "clamp(8px, 0.7vw, 11px)" : "clamp(11px, 1.1vw, 16px)",
              color: item === "✦" ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.72)",
              letterSpacing: item === "✦" ? 0 : "0.18em",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
              padding: "0 clamp(16px, 2.2vw, 32px)",
              lineHeight: 1,
            }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeInWord {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes flexMarquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes flexMarqueeRev {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
