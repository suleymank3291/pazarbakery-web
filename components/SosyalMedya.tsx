"use client";

import { useEffect, useRef, useState } from "react";
import CONFIG from "@/lib/config";

const VID = CONFIG.sosyalMedya.videolar;

function virtualRel(realIdx: number, current: number, total: number): number {
  const currentMod = ((current % total) + total) % total;
  const offset = realIdx - currentMod;
  const normalized = ((offset % total) + total) % total;
  return normalized > total / 2 ? normalized - total : normalized;
}

function getTransform(
  i: number, current: number, total: number,
  centerVw: number, sideVw: number, gapVw: number
): string {
  const rel = virtualRel(i, current, total);
  const n = Math.abs(rel);
  const sign = Math.sign(rel);
  if (n === 0) return "translateX(-50%)";
  const offset = sign * (n * (sideVw + gapVw) + (centerVw - sideVw) / 2);
  return `translateX(calc(-50% + ${offset}vw))`;
}

export default function SosyalMedya() {
  const total = VID.length;
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [current, setCurrent] = useState(Math.floor(total / 2));
  const [dims, setDims] = useState({ center: 17, side: 12.5, gap: 1.2 });
  const [mounted, setMounted] = useState(false);

  const dragStart = useRef(0);
  const isDragging = useRef(false);
  const touchStart = useRef(0);
  const wheelLocked = useRef(false);

  useEffect(() => {
    setMounted(true);
    const updateDims = () => {
      if (window.innerWidth < 640) {
        setDims({ center: 62, side: 48, gap: 2.5 });
      } else if (window.innerWidth < 1024) {
        setDims({ center: 32, side: 24, gap: 1.6 });
      } else {
        setDims({ center: 17, side: 12.5, gap: 1.2 });
      }
    };
    updateDims();
    window.addEventListener("resize", updateDims);
    return () => window.removeEventListener("resize", updateDims);
  }, []);

  useEffect(() => {
    const currentMod = ((current % total) + total) % total;
    videoRefs.current.forEach((v, i) => {
      if (!v) return;
      if (i === currentMod) {
        v.currentTime = 0;
        v.play().catch(() => {});
      } else {
        v.pause();
        v.currentTime = 0;
      }
    });
  }, [current, total]);

  const go = (dir: number) => setCurrent((c) => c + dir);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
  };
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > 8) {
      if (wheelLocked.current) return;
      wheelLocked.current = true;
      go(e.deltaX > 0 ? 1 : -1);
      setTimeout(() => { wheelLocked.current = false; }, 750);
    }
  };
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    isDragging.current = true;
    dragStart.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return;
    if (!isDragging.current) return;
    isDragging.current = false;
    const diff = dragStart.current - e.clientX;
    if (Math.abs(diff) > 40) go(diff > 0 ? 1 : -1);
  };

  const labelH = 44;

  return (
    <section style={{
      background: "var(--white)",
      padding: "clamp(60px, 10vw, 120px) 0",
      overflow: "hidden",
      userSelect: "none",
    }}>
      {/* Başlık */}
      <div style={{
        maxWidth: 1280, margin: "0 auto",
        padding: "0 clamp(24px, 5vw, 64px)",
        textAlign: "center",
        marginBottom: "clamp(32px, 5vw, 64px)",
      }}>
        <p style={{
          fontFamily: "var(--caveat), cursive",
          fontSize: 14,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          color: "var(--brown)",
          marginBottom: 16,
        }}>
          ★&nbsp;&nbsp;sosyal medya&nbsp;&nbsp;★
        </p>
        <h2 style={{
          fontFamily: "var(--lora), serif",
          fontSize: "clamp(28px, 4.5vw, 56px)",
          color: "var(--ink)",
          fontWeight: 400,
          margin: "0 0 18px",
          lineHeight: 1.15,
        }}>
          {CONFIG.sosyalMedya.baslik}{" "}
          <em style={{ fontStyle: "italic", color: "var(--brown)" }}>
            {CONFIG.sosyalMedya.baslikVurgu}
          </em>
        </h2>
        <a
          href={CONFIG.sosyalMedya.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            fontFamily: "var(--caveat), cursive",
            fontSize: 18,
            color: "var(--brown)",
            textDecoration: "none",
            letterSpacing: "0.02em",
            transition: "opacity 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.opacity = "0.6")}
          onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
        >
          <span>{CONFIG.sosyalMedya.handle}</span>
          <span>→</span>
        </a>
      </div>

      {/* Karusel */}
      {mounted && (
        <div
          style={{
            position: "relative",
            width: "100%",
            overflow: "visible",
            touchAction: "pan-y",
            height: `calc(${(dims.center * 16) / 9}vw + ${labelH}px)`,
            userSelect: "none",
          }}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onWheel={handleWheel}
        >
          {VID.map((item, i) => {
            const rel = virtualRel(i, current, total);
            const isCenter = rel === 0;
            const absRel = Math.abs(rel);
            const isBuffer = absRel === 4;
            const visible = absRel <= 3;

            return (
              <div
                key={item.dosya}
                style={{
                  position: "absolute",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
                  left: "50%",
                  bottom: 0,
                  width: isCenter ? `${dims.center}vw` : `${dims.side}vw`,
                  transform: getTransform(i, current, total, dims.center, dims.side, dims.gap),
                  transition: isBuffer
                    ? "none"
                    : "transform 500ms cubic-bezier(0.25, 1, 0.5, 1), opacity 400ms ease, width 400ms ease",
                  opacity: isBuffer ? 0 : visible ? (isCenter ? 1 : absRel === 1 ? 0.7 : 0.35) : 0,
                  pointerEvents: visible ? "auto" : "none",
                  cursor: isCenter ? "default" : "pointer",
                }}
                onClick={() => !isCenter && setCurrent(i)}
              >
                <div style={{
                  position: "relative", width: "100%",
                  aspectRatio: "9 / 16",
                  borderRadius: 18,
                  overflow: "hidden",
                  boxShadow: isCenter
                    ? "0 24px 60px rgba(26,22,18,0.22)"
                    : "0 6px 18px rgba(26,22,18,0.08)",
                  transition: "box-shadow 0.4s",
                }}>
                  <video
                    ref={(el) => { videoRefs.current[i] = el; }}
                    src={item.dosya}
                    muted
                    playsInline
                    autoPlay={isCenter}
                    onEnded={() => { if (isCenter) go(-1); }}
                    style={{
                      width: "100%", height: "100%",
                      objectFit: "cover",
                      userSelect: "none",
                      pointerEvents: "none",
                      display: "block",
                    }}
                  />
                  {!isCenter && (
                    <div style={{
                      position: "absolute", inset: 0,
                      background: "rgba(26,22,18,0.08)",
                      transition: "opacity 0.3s",
                    }} />
                  )}
                </div>

                {/* Başlık — sadece aktif videoda */}
                <span style={{
                  fontFamily: "var(--caveat), cursive",
                  fontSize: 16,
                  color: "var(--ink)",
                  textAlign: "center",
                  padding: "0 16px",
                  maxWidth: "100%",
                  letterSpacing: "0.04em",
                  fontWeight: 500,
                  opacity: isCenter ? 0.75 : 0,
                  lineHeight: `${labelH}px`,
                  transform: isCenter ? "translateY(0)" : "translateY(5px)",
                  visibility: isCenter ? "visible" : "hidden",
                  transition: "opacity 0.5s ease, transform 0.5s ease",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {item.baslik}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* Dot indikatörler */}
      <div style={{
        display: "flex", justifyContent: "center", gap: 10,
        marginTop: "clamp(16px, 3vw, 36px)",
      }}>
        {VID.map((_, i) => {
          const activeDot = ((current % total) + total) % total;
          return (
            <button
              key={i}
              onClick={() => setCurrent((c) => c + virtualRel(i, c, total))}
              style={{
                height: 3, borderRadius: 99, border: "none", cursor: "pointer", padding: 0,
                width: i === activeDot ? 28 : 8,
                background: i === activeDot ? "var(--brown)" : "rgba(26,22,18,0.18)",
                transition: "all 0.3s",
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
