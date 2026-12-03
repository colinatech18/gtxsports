"use client";

import { useEffect } from "react";

/**
 * Gira a custom property --border-angle no <html>, usada pelo conic-gradient
 * de .btn-border (ver globals.css). Porta a lógica de src/js/swipers.js do
 * tema WordPress original: 2deg por frame via requestAnimationFrame.
 */
export function BorderAngleSpinner() {
  useEffect(() => {
    let angle = 0;
    let frameId: number;

    function rotate() {
      angle = (angle + 0.5) % 360;
      document.documentElement.style.setProperty("--border-angle", `${angle}deg`);
      frameId = requestAnimationFrame(rotate);
    }

    frameId = requestAnimationFrame(rotate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  return null;
}
