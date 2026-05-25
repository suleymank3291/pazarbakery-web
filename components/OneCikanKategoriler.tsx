"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

const KATEGORILER = CONFIG.oneCikanKategoriler.kategoriler;

/* Sabit per-kart rotasyon (inactive) — fotoğraf masaya saçılmış hissi */
const ROTATIONS = [-1.8, 1.0, -0.7, 1.4, -1.2];
const ORDINALS  = ["01", "02", "03", "04", "05"];

/* Aktif karta uzaklık: circular-aware */
function dist(i: number, aktif: number, total: number) {
  const d = Math.abs(i - aktif);
  return Math.min(d, total - d);
}

/* Görsel döngüsü */
function KategoriGorsel({ gorseller, aktif }: { gorseller: readonly string[]; aktif: boolean }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!aktif) { setIdx(0); return; }
    const t = setInterval(() => setIdx(p => (p + 1) % gorseller.length), 2400);
    return () => clearInterval(t);
  }, [aktif, gorseller.length]);

  return (
    <>
      {gorseller.map((src, i) => (
        <div key={src} style={{
          position: "absolute", inset: 0,
          opacity: i === idx ? 1 : 0,
          transition: "opacity 700ms ease",
        }}>
          <Image src={src} alt="" fill unoptimized sizes="(max-width:640px) 90vw, 30vw" style={{ objectFit: "cover" }} />
        </div>
      ))}
    </>
  );
}

/* ─── Mobil: tek kart swipe carousel ─────────────────── */
function OneCikanMobil() {
  const [aktif, setAktif] = useState(0);
  const touchStart = useRef(0);

  const go = (dir: number) =>
    setAktif(a => (a + dir + KATEGORILER.length) % KATEGORILER.length);

  return (
    <section style={{ background: "var(--white)", padding: "48px 0 40px", overflow: "hidden" }}>
      {/* Başlık */}
      <div style={{ padding: "0 24px", marginBottom: 28 }}>
        <p style={{
          fontFamily: "var(--caveat), cursive", fontSize: 13,
          letterSpacing: "0.28em", textTransform: "uppercase",
          color: "var(--brown)", marginBottom: 10,
        }}>★&nbsp;&nbsp;öne çıkanlar&nbsp;&nbsp;★</p>
        <h2 style={{
          fontFamily: "var(--lora), serif",
          fontSize: "clamp(26px, 7vw, 36px)",
          color: "var(--ink)", fontWeight: 400, margin: 0, lineHeight: 1.2,
        }}>
          {CONFIG.oneCikanKategoriler.baslik}{" "}
          <em style={{ fontStyle: "italic", color: "var(--brown)" }}>
            {CONFIG.oneCikanKategoriler.baslikVurgu}
          </em>
        </h2>
      </div>

      {/* Kart */}
      <div
        style={{ padding: "0 24px", touchAction: "pan-y" }}
        onTouchStart={e => { touchStart.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const diff = touchStart.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
        }}
      >
        <Link href={`/menu?kat=${KATEGORILER[aktif].slug}`} style={{ textDecoration: "none", display: "block" }}>
          <div style={{
            position: "relative", width: "100%", aspectRatio: "3/4",
            borderRadius: 24, overflow: "hidden",
            boxShadow: "0 20px 60px rgba(26,22,18,0.2)",
          }}>
            <KategoriGorsel gorseller={KATEGORILER[aktif].gorseller} aktif={true} />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, rgba(26,22,18,0.7) 0%, transparent 55%)",
            }} />
            <div style={{
              position: "absolute", bottom: 24, left: 24, right: 24,
            }}>
              <p style={{
                fontFamily: "var(--caveat), cursive", fontSize: 13,
                color: "rgba(255,255,255,0.6)", letterSpacing: "0.06em",
                margin: "0 0 6px", whiteSpace: "pre-line", lineHeight: 1.5,
              }}>{KATEGORILER[aktif].aciklama}</p>
              <h3 style={{
                fontFamily: "var(--lora), serif", fontSize: 28,
                color: "white", fontWeight: 400, margin: "0 0 12px", lineHeight: 1.2,
              }}>{KATEGORILER[aktif].isim}</h3>
              <span style={{
                fontFamily: "var(--caveat), cursive", fontSize: 15,
                color: "rgba(255,255,255,0.75)", letterSpacing: "0.04em",
              }}>Menüde gör →</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Oklar + dots */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, marginTop: 20 }}>
        <button onClick={() => go(-1)} style={{
          background: "none", border: "1px solid rgba(26,22,18,0.15)",
          borderRadius: "50%", width: 40, height: 40, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--lora), serif", fontSize: 18, color: "var(--ink)",
        }}>‹</button>

        <div style={{ display: "flex", gap: 8 }}>
          {KATEGORILER.map((_, i) => (
            <button key={i} onClick={() => setAktif(i)} style={{
              width: i === aktif ? 24 : 8, height: 8, borderRadius: 99,
              border: "none", cursor: "pointer", padding: 0,
              background: i === aktif ? "var(--brown)" : "rgba(26,22,18,0.15)",
              transition: "all 0.3s",
            }} />
          ))}
        </div>

        <button onClick={() => go(1)} style={{
          background: "none", border: "1px solid rgba(26,22,18,0.15)",
          borderRadius: "50%", width: 40, height: 40, cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "var(--lora), serif", fontSize: 18, color: "var(--ink)",
        }}>›</button>
      </div>
    </section>
  );
}

/* ─── Desktop: fan layout ─────────────────────────────── */
export default function OneCikanKategoriler() {
  const isMobile = useIsMobile();
  const [aktif, setAktif] = useState(0);

  if (isMobile) return <OneCikanMobil />;

  return (
    <section style={{
      background: "var(--white)",
      padding: "clamp(60px, 10vw, 120px) 0 clamp(60px, 10vw, 120px)",
      overflow: "hidden",
    }}>

      {/* Başlık */}
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "0 clamp(24px, 5vw, 64px)",
        marginBottom: "clamp(36px, 5vw, 72px)",
      }}>
        <p style={{
          fontFamily: "var(--caveat), cursive",
          fontSize: 14,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "var(--brown)",
          marginBottom: 16,
        }}>
          ★&nbsp;&nbsp;öne çıkanlar&nbsp;&nbsp;★
        </p>
        <h2 style={{
          fontFamily: "var(--lora), serif",
          fontSize: "clamp(28px, 4.5vw, 56px)",
          color: "var(--ink)",
          fontWeight: 400,
          margin: 0,
          lineHeight: 1.15,
        }}>
          {CONFIG.oneCikanKategoriler.baslik}{" "}
          <em style={{ fontStyle: "italic", color: "var(--brown)" }}>
            {CONFIG.oneCikanKategoriler.baslikVurgu}
          </em>
        </h2>
      </div>

      {/* Kart şeridi — alt hizalı, stagger yükseklik */}
      <div style={{
        display: "flex",
        alignItems: "flex-end",           /* alt hizalama → tepe silüeti */
        padding: "0 clamp(16px, 3vw, 40px)",
        gap: "clamp(5px, 0.7vw, 10px)",
        height: "clamp(340px, 50vw, 680px)",
        maxWidth: 1440,
        margin: "0 auto",
      }}>
        {KATEGORILER.map((kat, i) => {
          const isAktif  = i === aktif;
          const d        = dist(i, aktif, KATEGORILER.length);
          /* yükseklik: 100% → 83% → 68% uzaklığa göre */
          const h        = d === 0 ? "100%" : d === 1 ? "83%" : "68%";
          const rotation = isAktif ? 0 : ROTATIONS[i];

          return (
            <Link
              key={kat.slug}
              href={`/menu?kat=${kat.slug}`}
              onMouseEnter={() => setAktif(i)}
              style={{
                flex: isAktif ? "4 1 0" : "1 1 0",
                height: h,
                minWidth: 0,
                position: "relative",
                borderRadius: "clamp(14px, 1.8vw, 24px)",
                overflow: "hidden",
                cursor: "pointer",
                textDecoration: "none",
                transform: `rotate(${rotation}deg)${isAktif ? " translateY(-10px)" : ""}`,
                boxShadow: isAktif
                  ? "0 36px 90px rgba(26,22,18,0.26)"
                  : "0 8px 28px rgba(26,22,18,0.10)",
                transition: [
                  "flex 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                  "height 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                  "transform 620ms cubic-bezier(0.22, 1, 0.36, 1)",
                  "box-shadow 620ms ease",
                ].join(", "),
              }}
            >
              {/* Görsel */}
              <KategoriGorsel gorseller={kat.gorseller} aktif={isAktif} />

              {/* Overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: isAktif
                  ? "linear-gradient(to top, rgba(26,22,18,0.65) 0%, rgba(26,22,18,0.06) 52%, transparent 100%)"
                  : "rgba(26,22,18,0.34)",
                transition: "background 620ms ease",
              }} />

              {/* Dekoratif ordinal — dev, düşük opasite */}
              <span style={{
                position: "absolute",
                top: "-0.08em",
                right: "-0.04em",
                fontFamily: "var(--syne), sans-serif",
                fontWeight: 800,
                fontSize: "clamp(64px, 9vw, 130px)",
                color: "white",
                opacity: isAktif ? 0.07 : 0.14,
                lineHeight: 1,
                userSelect: "none",
                pointerEvents: "none",
                transition: "opacity 620ms ease",
              }}>
                {ORDINALS[i]}
              </span>

              {/* İçerik — aktif */}
              {isAktif && (
                <div style={{
                  position: "absolute",
                  bottom: "clamp(20px, 3vw, 36px)",
                  left: "clamp(20px, 3vw, 36px)",
                  right: "clamp(20px, 3vw, 36px)",
                  animation: "fadeInUp 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                }}>
                  <p style={{
                    fontFamily: "var(--caveat), cursive",
                    fontSize: "clamp(12px, 1.1vw, 15px)",
                    color: "rgba(255,255,255,0.65)",
                    letterSpacing: "0.05em",
                    margin: "0 0 6px",
                    whiteSpace: "pre-line",
                    lineHeight: 1.5,
                  }}>
                    {kat.aciklama}
                  </p>
                  <h3 style={{
                    fontFamily: "var(--lora), serif",
                    fontSize: "clamp(20px, 2.4vw, 34px)",
                    color: "white",
                    fontWeight: 400,
                    margin: "0 0 14px",
                    lineHeight: 1.2,
                  }}>
                    {kat.isim}
                  </h3>
                  <span
                    style={{
                      display: "inline-flex", alignItems: "center", gap: 6,
                      fontFamily: "var(--caveat), cursive",
                      fontSize: "clamp(13px, 1.1vw, 16px)",
                      color: "white",
                      letterSpacing: "0.04em",
                      opacity: 0.8,
                    }}
                  >
                    Menüde gör <span style={{ display: "inline-block" }}>→</span>
                  </span>
                </div>
              )}

              {/* İçerik — pasif: dikey kategori adı */}
              {!isAktif && (
                <div style={{
                  position: "absolute", inset: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{
                    fontFamily: "var(--lora), serif",
                    fontSize: "clamp(10px, 1vw, 14px)",
                    color: "white",
                    fontWeight: 400,
                    writingMode: "vertical-rl",
                    textOrientation: "mixed",
                    transform: "rotate(180deg)",
                    letterSpacing: "0.14em",
                    opacity: 0.88,
                  }}>
                    {kat.isim}
                  </span>
                </div>
              )}
            </Link>
          );
        })}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
