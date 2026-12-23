"use client";

import { useEffect } from "react";

// Registra o 404 somente quando a página de erro realmente renderiza no
// navegador do visitante — evita falsos positivos de avaliação server-side
// do not-found pelo framework.
export function Log404Beacon() {
  useEffect(() => {
    const path = window.location.pathname + window.location.search;
    fetch("/api/internal/redirects/404-log/", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ path }),
      keepalive: true,
    }).catch(() => {});
  }, []);

  return null;
}
