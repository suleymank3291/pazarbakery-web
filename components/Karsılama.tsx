"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

const GORSELLER = Array.from({ length: CONFIG.karsılama.gorselSayisi }, (_, i) => `/medya/karsilama/karsilama-${i + 1}.webp`);

function RenkliMetin({ metin, stil }: { metin: string; stil: string }) {
  if (stil === "italic-brown") return <em style={{ fontStyle: "italic", color: "var(--brown)" }}>{metin}</em>;
  if (stil === "italic-green") return <em style={{ fontStyle: "italic", color: "var(--green)" }}>{metin}</em>;
  if (stil === "bold") return <strong style={{ fontWeight: 700, color: "var(--ink)" }}>{metin}</strong>;
  return <>{metin}</>;
}

/* ─── Mobil ─────────────────────────────────────────────── */
function KarsilamaMobil({ aktif }: { aktif: number }) {
  const { baslik, baslikVurgu, paragraf } = CONFIG.karsılama;

  return (
    <section style={{ background: "var(--white)", padding: "52px 0 48px", overflow: "hidden" }}>
      <div style={{ padding: "0 24px" }}>
        {/* Görsel */}
        <div style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/3",
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 16px 56px rgba(26,22,18,0.12)",
          marginBottom: 32,
        }}>
          {GORSELLER.map((src, i) => (
            <div key={i} style={{
              position: "absolute", inset: 0,
              transition: "opacity 0.8s ease",
              opacity: i === aktif ? 1 : 0,
            }}>
              <Image src={src} alt="" fill sizes="90vw" style={{ objectFit: "cover" }} />
            </div>
          ))}
        </div>

        {/* Metin */}
        <span style={{
          fontFamily: "var(--caveat), cursive",
          fontSize: 12,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "var(--brown)",
          marginBottom: 14,
          display: "block",
        }}>
          biz kimiz?
        </span>

        <h2 style={{
          fontFamily: "var(--lora), serif",
          fontSize: "clamp(28px, 7vw, 40px)",
          color: "var(--ink)",
          lineHeight: 1.2,
          margin: "0 0 20px",
          fontWeight: 400,
        }}>
          {baslik}{" "}
          <em style={{ fontStyle: "italic", color: "var(--brown)" }}>{baslikVurgu}</em>
        </h2>

        <p style={{
          fontFamily: "var(--lora), serif",
          fontSize: 16,
          lineHeight: 1.85,
          color: "rgba(26,22,18,0.72)",
          margin: "0 0 20px",
        }}>
          {paragraf.map((p, i) => <RenkliMetin key={i} metin={p.metin} stil={p.stil} />)}
        </p>

        <span style={{
          fontFamily: "var(--caveat), cursive",
          fontSize: 15,
          color: "rgba(196,149,106,0.65)",
        }}>
          — Pazar Bakery, Piyade Sokak, Çankaya
        </span>
      </div>
    </section>
  );
}

/* ─── Desktop ───────────────────────────────────────────── */
export default function Karsılama() {
  const [aktif, setAktif] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    const t = setInterval(() => setAktif(p => (p + 1) % GORSELLER.length), 1200);
    return () => clearInterval(t);
  }, []);

  if (isMobile) return <KarsilamaMobil aktif={aktif} />;

  const { baslik, baslikVurgu, paragraf } = CONFIG.karsılama;

  return (
    <section
      ref={sectionRef}
      style={{
        background: "var(--white)",
        padding: "clamp(80px, 12vw, 160px) 0",
        overflow: "hidden",
      }}
    >
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "0 clamp(24px, 5vw, 80px)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "clamp(40px, 6vw, 100px)",
        alignItems: "center",
      }}>

        {/* Sol: görseller */}
        <div style={{
          position: "relative",
          width: "100%",
          aspectRatio: "4/5",
          borderRadius: 32,
          overflow: "hidden",
          boxShadow: "0 24px 80px rgba(26,22,18,0.12)",
        }}>
          {GORSELLER.map((src, i) => (
            <div
              key={i}
              style={{
                position: "absolute", inset: 0,
                transition: "opacity 0.8s ease",
                opacity: i === aktif ? 1 : 0,
              }}
            >
              <Image src={src} alt="" fill sizes="50vw" style={{ objectFit: "cover" }} />
            </div>
          ))}
        </div>

        {/* Sağ: metin */}
        <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
          <span style={{
            fontFamily: "var(--caveat), cursive",
            fontSize: 13,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "var(--brown)",
            marginBottom: 20,
            display: "block",
          }}>
            biz kimiz?
          </span>

          <h2 style={{
            fontFamily: "var(--lora), serif",
            fontSize: "clamp(32px, 4vw, 52px)",
            color: "var(--ink)",
            lineHeight: 1.2,
            margin: "0 0 32px 0",
            fontWeight: 400,
          }}>
            {baslik}{" "}
            <em style={{ fontStyle: "italic", color: "var(--brown)" }}>{baslikVurgu}</em>
          </h2>

          <p style={{
            fontFamily: "var(--lora), serif",
            fontSize: "clamp(16px, 1.6vw, 19px)",
            lineHeight: 1.9,
            color: "rgba(26,22,18,0.75)",
            margin: "0 0 32px 0",
          }}>
            {paragraf.map((p, i) => <RenkliMetin key={i} metin={p.metin} stil={p.stil} />)}
          </p>

          <span style={{
            fontFamily: "var(--caveat), cursive",
            fontSize: 16,
            color: "rgba(196,149,106,0.65)",
          }}>
            — Pazar Bakery, Piyade Sokak, Çankaya
          </span>
        </div>
      </div>
    </section>
  );
}
