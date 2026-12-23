import Link from "next/link";
import type { Metadata } from "next";

import { Log404Beacon } from "@/components/Log404Beacon";

export const metadata: Metadata = {
  title: "Página não encontrada — GTX Sports",
};

export default function GlobalNotFound() {
  return (
    <html lang="pt-br">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          fontFamily:
            "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
          color: "#0c1116",
          background: "#fff",
          padding: "24px",
        }}
      >
        <Log404Beacon />
        <div style={{ maxWidth: 560 }}>
          <p
            style={{
              fontSize: "clamp(72px,12vw,140px)",
              fontWeight: 900,
              lineHeight: 1,
              color: "#0098DA",
              margin: 0,
            }}
          >
            404
          </p>
          <h1
            style={{
              fontSize: "clamp(22px,3vw,32px)",
              fontWeight: 700,
              margin: "16px 0 12px",
            }}
          >
            Página não encontrada
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "#5b6670",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            A página que você procura pode ter sido movida ou não existe mais.
          </p>
          <Link
            href="/"
            style={{
              display: "inline-block",
              background: "#0098DA",
              color: "#fff",
              padding: "14px 32px",
              borderRadius: 8,
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Voltar para a Home
          </Link>
        </div>
      </body>
    </html>
  );
}
