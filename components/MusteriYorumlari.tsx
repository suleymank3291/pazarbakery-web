"use client";

import Link from "next/link";
import CONFIG from "@/lib/config";
import type { YorumConfig } from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

const { yorumlar, googleOrtalaması, yorumSayisi, googleYorumUrl } = CONFIG.musteriYorumlari;

const Star = ({ full }: { full: boolean }) => (
  <svg width="13" height="13" viewBox="0 0 24 24"
    fill={full ? "#FBBC04" : "none"} stroke="#FBBC04" strokeWidth="1.5">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const GoogleG = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

function Kart({ y }: { y: YorumConfig }) {
  return (
    <div style={{
      flexShrink: 0, width: 280,
      background: "white",
      borderRadius: 20,
      padding: "20px 20px 22px",
      margin: "0 10px",
      boxShadow: "0 2px 20px rgba(26,22,18,0.06)",
      border: "1px solid rgba(26,22,18,0.05)",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <div style={{
          width: 36, height: 36, borderRadius: "50%",
          background: "var(--brown)",
          display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
        }}>
          <span style={{ fontFamily: "var(--caveat), cursive", fontSize: 16, color: "white", fontWeight: 600 }}>{y.avatar}</span>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontFamily: "var(--lora), serif", fontSize: 13, fontWeight: 600, color: "var(--ink)", margin: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{y.isim}</p>
          <p style={{ fontFamily: "var(--caveat), cursive", fontSize: 12, color: "rgba(26,22,18,0.4)", margin: 0 }}>{y.tarih}</p>
        </div>
        <GoogleG />
      </div>
      <div style={{ display: "flex", gap: 2, marginBottom: 10 }}>
        {[1,2,3,4,5].map(s => <Star key={s} full={s <= y.puan} />)}
      </div>
      <p style={{
        fontFamily: "var(--lora), serif",
        fontSize: 13,
        color: "rgba(26,22,18,0.68)",
        lineHeight: 1.65,
        margin: 0,
        display: "-webkit-box",
        WebkitLineClamp: 4,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      } as React.CSSProperties}>
        {y.metin}
      </p>
    </div>
  );
}

export default function MusteriYorumlari() {
  /* Her satır tüm yorumları kullanır — ekran genişliğinden bağımsız seamless loop */
  const set = [...yorumlar];
  const isMobile = useIsMobile();

  return (
    <section style={{ background: "var(--white)", padding: isMobile ? "48px 0 40px" : "clamp(60px, 10vw, 120px) 0", overflow: "hidden" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: isMobile ? "0 20px" : "0 clamp(24px, 5vw, 64px)" }}>

        {/* Başlık */}
        <div style={{ textAlign: "center", marginBottom: "clamp(40px, 6vw, 64px)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ display: "flex", gap: 2 }}>{[1,2,3,4,5].map(s => <Star key={s} full />)}</div>
            <span style={{ fontFamily: "var(--caveat), cursive", fontSize: 18, color: "var(--ink)" }}>
              {googleOrtalaması} · {yorumSayisi} Google yorumu
            </span>
          </div>
          <h2 style={{
            fontFamily: "var(--lora), serif",
            fontSize: "clamp(28px, 4vw, 52px)",
            color: "var(--ink)",
            fontWeight: 400,
            margin: 0,
          }}>
            Misafirlerimiz{" "}
            <em style={{ fontStyle: "italic", color: "var(--brown)" }}>ne diyor?</em>
          </h2>
        </div>
      </div>

      {/* Üst satır → sola kayar */}
      <div style={{ overflow: "hidden", marginBottom: 14 }}>
        <div style={{ display: "flex", width: "max-content", animation: "marqueeRight 42s linear infinite" }}>
          {[...set, ...set].map((y, i) => <Kart key={i} y={y} />)}
        </div>
      </div>

      {/* Alt satır → sağa kayar (ters yön) */}
      <div style={{ overflow: "hidden" }}>
        <div style={{ display: "flex", width: "max-content", animation: "marqueeLeft 42s linear infinite" }}>
          {[...set, ...set].map((y, i) => <Kart key={i} y={y} />)}
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: "center", marginTop: isMobile ? 36 : "clamp(48px, 7vw, 80px)", padding: isMobile ? "0 20px" : 0 }}>
        <h3 style={{ fontFamily: "var(--lora), serif", fontSize: isMobile ? "clamp(22px, 6vw, 30px)" : "clamp(22px, 2.8vw, 34px)", color: "var(--ink)", fontWeight: 400, marginBottom: 20 }}>
          Deneyiminizi{" "}
          <em style={{ fontStyle: "italic", color: "var(--brown)" }}>paylaşın.</em>
        </h3>
        <Link href={googleYorumUrl} target="_blank" rel="noopener noreferrer"
          style={{
            fontFamily: "var(--caveat), cursive",
            fontSize: 18,
            padding: "12px 30px",
            borderRadius: 999,
            background: "var(--brown)",
            color: "white",
            textDecoration: "none",
            display: "inline-flex", alignItems: "center", gap: 6,
            transition: "background 0.25s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "var(--green)")}
          onMouseLeave={e => (e.currentTarget.style.background = "var(--brown)")}
        >
          Google&apos;da Bizi Değerlendirin →
        </Link>
      </div>
    </section>
  );
}
