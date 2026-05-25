"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import CONFIG from "@/lib/config";
import { useIsMobile } from "@/hooks/useIsMobile";

export default function Hero() {
  const isMobile = useIsMobile();
  const slaytlar = CONFIG.hero.slaytlar;
  const [aktif, setAktif] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [dir, setDir] = useState<1 | -1>(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [animating, setAnimating] = useState(false);
  const wheelLockRef = useRef(false);

  const goTo = useCallback((idx: number, direction: 1 | -1 = 1) => {
    if (animating) return;
    setAnimating(true);
    setDir(direction);
    setPrev(aktif);
    setAktif(idx);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 900);
  }, [animating, aktif]);

  // Otomatik geçiş
  useEffect(() => {
    timerRef.current = setInterval(() => {
      goTo((aktif + 1) % slaytlar.length, 1);
    }, 5500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [aktif, goTo, slaytlar.length]);

  // Trackpad iki parmak yatay kaydırma
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) < Math.abs(e.deltaY) * 0.6) return;
      if (Math.abs(e.deltaX) < 25) return;
      if (wheelLockRef.current) return;
      wheelLockRef.current = true;
      setTimeout(() => { wheelLockRef.current = false; }, 1100);
      if (e.deltaX > 0) {
        goTo((aktif + 1) % slaytlar.length, 1);
      } else {
        goTo((aktif - 1 + slaytlar.length) % slaytlar.length, -1);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, [aktif, goTo, slaytlar.length]);

  // Her slide'ın mantıksal konumunu hesapla — direction'a göre doğru reverse
  const getTranslateX = (i: number) => {
    if (i === aktif) return "0%";
    if (i === prev)  return dir > 0 ? "-100%" : "100%";
    // Diğer slaytlar: aktif'e göre sağda mı solda mı?
    const n = slaytlar.length;
    const diff = ((i - aktif) % n + n) % n;
    return diff <= Math.floor(n / 2) ? "100%" : "-100%";
  };

  return (
    <section style={{
      position: "relative", width: "100%", height: "100vh",
      overflow: "hidden", background: "var(--ink)",
    }}>

      {/* Slaytlar — görsel + metin birlikte kayar */}
      {slaytlar.map((slayt, i) => {
        const isActive = i === aktif;
        const isPrev   = i === prev;
        const translateX = getTranslateX(i);

        return (
          <div
            key={i}
            style={{
              position: "absolute", inset: 0,
              transform: `translateX(${translateX})`,
              transition: (isActive || isPrev) && animating
                ? "transform 0.9s cubic-bezier(0.77,0,0.18,1)"
                : "none",
              zIndex: isActive ? 2 : isPrev ? 1 : 0,
            }}
          >
            <Image
              src={slayt.gorsel} alt={slayt.baslik} fill priority={i === 0}
              sizes="100vw" style={{ objectFit: "cover", objectPosition: "center" }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to right, rgba(26,22,18,0.72) 0%, rgba(26,22,18,0.25) 60%, transparent 100%)",
            }} />

            {/* Metin bloğu — slide ile birlikte kayar */}
            <div style={{
              position: "absolute", inset: 0,
              display: "flex", flexDirection: "column",
              justifyContent: "flex-end",
              padding: isMobile ? "0 24px 152px" : "0 64px 160px",
              maxWidth: isMobile ? "100%" : 900,
            }}>
              <span style={{
                fontFamily: "var(--caveat), cursive",
                fontSize: 14, letterSpacing: "0.3em",
                textTransform: "uppercase", color: "var(--brown)",
                marginBottom: 12, display: "block",
              }}>
                {slayt.etiket}
              </span>
              <h1 style={{
                fontFamily: "var(--lora), serif",
                fontSize: isMobile ? "clamp(40px, 11vw, 56px)" : "clamp(56px, 8vw, 112px)",
                color: "white", lineHeight: 1.05,
                whiteSpace: "pre-line", margin: 0,
              }}>
                {slayt.baslik}
              </h1>
              {!isMobile && (
                <p style={{
                  fontFamily: "var(--lora), serif", fontStyle: "italic",
                  fontSize: "clamp(15px, 1.8vw, 20px)",
                  color: "rgba(255,255,255,0.6)",
                  marginTop: 20, maxWidth: 400, marginBottom: 0,
                }}>
                  {slayt.altMetin}
                </p>
              )}
            </div>
          </div>
        );
      })}

      {/* Menüyü Gör dairesi */}
      <Link
        href="/menu"
        style={{
          position: "absolute",
          bottom: isMobile ? 28 : 40,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 20,
          width: isMobile ? 100 : 144,
          height: isMobile ? 100 : 144,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.45)",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(8px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          textDecoration: "none", transition: "all 0.4s ease",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = "var(--brown)";
          e.currentTarget.style.borderColor = "var(--brown)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = "rgba(255,255,255,0.08)";
          e.currentTarget.style.borderColor = "rgba(255,255,255,0.45)";
        }}
      >
        <span style={{
          fontFamily: "var(--caveat), cursive",
          fontSize: isMobile ? 13 : 17,
          color: "white", textAlign: "center", lineHeight: 1.35,
          whiteSpace: "pre-line",
        }}>
          {CONFIG.hero.daireyazi}
        </span>
      </Link>

      {/* Dot indikatörler — dairenin altında, ortalı, yatay */}
      <div style={{
        position: "absolute", bottom: 14, left: "50%",
        transform: "translateX(-50%)",
        zIndex: 20,
        display: "flex", flexDirection: "row", gap: 6, alignItems: "center",
      }}>
        {slaytlar.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i, i > aktif ? 1 : -1)}
            style={{
              height: 4, borderRadius: 99, cursor: "pointer", border: "none", padding: 0,
              width: i === aktif ? 28 : 8,
              background: i === aktif ? "white" : "rgba(255,255,255,0.35)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </section>
  );
}
