"use client";

import { useEffect } from "react";

const SEL = ".anim, .anim-left, .anim-right";

export function ScrollAnimations() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    function observe(el: Element) {
      if (!el.classList.contains("visible")) io.observe(el);
    }

    document.querySelectorAll(SEL).forEach(observe);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node instanceof Element) {
            if (node.matches(SEL)) observe(node);
            node.querySelectorAll(SEL).forEach(observe);
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
