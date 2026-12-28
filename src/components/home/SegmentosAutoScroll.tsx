"use client";

import { useEffect } from "react";

/**
 * Rolagem automática e infinita do carrossel de segmentos da home.
 * Porta o script do site oficial: avança 0,5px por frame, pausa no hover,
 * permite arrastar com o mouse e retoma 1,2s após soltar o toque.
 * O trilho tem os itens duplicados, então ao passar da metade volta ao início sem salto.
 */
export function SegmentosAutoScroll() {
  useEffect(() => {
    const wrap = document.querySelector<HTMLElement>(".seg-track-wrap");
    const track = document.getElementById("segTrack");
    if (!wrap || !track) return;

    const speed = 0.5;
    let paused = false;
    let dragging = false;
    let hasMoved = false;
    let startX = 0;
    let startScroll = 0;
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;
    let raf = 0;

    const half = () => track.scrollWidth / 2;

    const wrapScroll = () => {
      const h = half();
      if (h <= 0) return;
      if (wrap.scrollLeft >= h) wrap.scrollLeft -= h;
      else if (wrap.scrollLeft < 0) wrap.scrollLeft += h;
    };

    const tick = () => {
      if (!paused && !dragging) {
        wrap.scrollLeft += speed;
        wrapScroll();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const delayResume = () => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        paused = false;
      }, 1200);
    };

    const onEnter = () => { paused = true; };
    const onLeave = () => { if (!dragging) paused = false; };

    const onDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      paused = true;
      hasMoved = false;
      startX = e.pageX;
      startScroll = wrap.scrollLeft;
    };

    const onMove = (e: MouseEvent) => {
      if (!dragging) return;
      const dx = e.pageX - startX;
      if (!hasMoved) {
        if (Math.abs(dx) <= 4) return;
        hasMoved = true;
        wrap.classList.add("dragging");
      }
      e.preventDefault();
      const h = half();
      let target = startScroll - dx;
      if (h > 0) {
        if (target >= h) {
          target -= h;
          startScroll -= h;
        } else if (target < 0) {
          target += h;
          startScroll += h;
        }
      }
      wrap.scrollLeft = target;
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      wrap.classList.remove("dragging");
      delayResume();
    };

    // Depois de arrastar, não deixa o clique abrir o link do card
    const onClickCapture = (e: MouseEvent) => {
      if (hasMoved) {
        e.preventDefault();
        e.stopPropagation();
        hasMoved = false;
      }
    };

    const onTouchStart = () => { paused = true; };
    const onTouchEnd = () => delayResume();
    const onVisibility = () => {
      if (document.hidden) paused = true;
      else if (!dragging) paused = false;
    };

    wrap.addEventListener("mouseenter", onEnter);
    wrap.addEventListener("mouseleave", onLeave);
    wrap.addEventListener("mousedown", onDown);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    wrap.addEventListener("click", onClickCapture, true);
    wrap.addEventListener("touchstart", onTouchStart, { passive: true });
    wrap.addEventListener("touchend", onTouchEnd, { passive: true });
    wrap.addEventListener("scroll", wrapScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      if (resumeTimer) clearTimeout(resumeTimer);
      wrap.removeEventListener("mouseenter", onEnter);
      wrap.removeEventListener("mouseleave", onLeave);
      wrap.removeEventListener("mousedown", onDown);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      wrap.removeEventListener("click", onClickCapture, true);
      wrap.removeEventListener("touchstart", onTouchStart);
      wrap.removeEventListener("touchend", onTouchEnd);
      wrap.removeEventListener("scroll", wrapScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      wrap.classList.remove("dragging");
    };
  }, []);

  return null;
}
