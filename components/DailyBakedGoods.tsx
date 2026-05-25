"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

const INTERVAL = 1200;
const STAGGER  = INTERVAL / 3;

/*
 * Basamak hesabı:
 * Her satır içeriği ≈ 38vw (metin ~25vw + boşluk 2vw + görsel 11vw).
 * Daily en soldan (4vw), Goods'un görseli en sağdan (96vw) biter.
 * Goods başlangıcı = 96 - 38 = 58vw → adım = (58 - 4) / 2 = 27vw
 */
const STEP_VW  = 18;
const START_VW = 3;

function Loop({ prefix, klasor, sayi, gecikme }: {
  prefix: string; klasor: string; sayi: number; gecikme: number;
}) {
  const [i, setI] = useState(0);
  const list = Array.from({ length: sayi }, (_, n) => `${klasor}${prefix}-${n + 1}.webp`);

  useEffect(() => {
    const timeout = setTimeout(() => {
      const t = setInterval(() => setI(p => (p + 1) % sayi), INTERVAL);
      return () => clearInterval(t);
    }, gecikme);
    return () => clearTimeout(timeout);
  }, [sayi, gecikme]);

  return (
    <>
      {list.map((src, n) => (
        <div key={n} style={{
          position: "absolute", inset: 0,
          opacity: n === i ? 1 : 0,
          transition: "opacity 400ms ease",
        }}>
          <Image src={src} alt="" fill unoptimized style={{ objectFit: "cover" }} />
        </div>
      ))}
    </>
  );
}

export default function DailyBakedGoods() {
  const isMobile = useIsMobile();

  return (
    <section style={{
      background: "var(--brown)",
      overflow: "hidden",
      padding: "clamp(36px, 4.5vw, 60px) 0",
    }}>
      {CONFIG.dailyBakedGoods.satirlar.map((satir, idx) => (
        <div key={idx}>
          {idx > 0 && (
            <div style={{ height: 1, background: "rgba(255,255,255,0.10)" }} />
          )}

          <div style={{
            display: "flex",
            alignItems: "center",
            gap: isMobile ? "clamp(10px, 3vw, 16px)" : "clamp(14px, 2vw, 28px)",
            paddingTop: "clamp(14px, 2vw, 28px)",
            paddingBottom: "clamp(14px, 2vw, 28px)",
            paddingLeft: isMobile ? "clamp(16px, 5vw, 24px)" : `${START_VW + idx * STEP_VW}vw`,
            paddingRight: isMobile ? "clamp(16px, 5vw, 24px)" : `${START_VW}vw`,
          }}>
            {/* Metin */}
            <span style={{
              fontFamily: "var(--syne), sans-serif",
              fontWeight: 800,
              fontSize: isMobile ? "clamp(36px, 13vw, 56px)" : "clamp(56px, 9vw, 130px)",
              color: "white",
              letterSpacing: "-0.03em",
              lineHeight: 1,
              textTransform: "uppercase",
              userSelect: "none",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}>
              {satir.kelime}
            </span>

            {/* Görsel */}
            <div style={{
              flexShrink: 0,
              width: isMobile ? "clamp(56px, 16vw, 80px)" : "clamp(96px, 11vw, 160px)",
              aspectRatio: "4 / 5",
              borderRadius: "clamp(8px, 1.2vw, 16px)",
              overflow: "hidden",
              position: "relative",
            }}>
              <Loop
                prefix={satir.prefix}
                klasor={satir.gorselKlasor}
                sayi={satir.gorselSayisi}
                gecikme={idx * STAGGER}
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
