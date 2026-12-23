import Link from "next/link";

import { Log404Beacon } from "@/components/Log404Beacon";

export default function NotFound() {
  return (
    <main
      style={{
        paddingTop: 160,
        paddingBottom: 120,
        textAlign: "center",
      }}
    >
      <Log404Beacon />
      <section className="sec">
        <div className="wrap" style={{ maxWidth: 640 }}>
          <p
            style={{
              fontFamily: "var(--ff-hero)",
              fontSize: "clamp(72px,12vw,140px)",
              fontWeight: 900,
              lineHeight: 1,
              color: "var(--blue)",
              margin: 0,
            }}
          >
            404
          </p>
          <h1
            style={{
              fontFamily: "var(--ff-d)",
              fontSize: "clamp(22px,3vw,32px)",
              fontWeight: 700,
              color: "var(--black)",
              margin: "16px 0 12px",
            }}
          >
            Página não encontrada
          </h1>
          <p
            style={{
              fontSize: 16,
              color: "var(--gray)",
              lineHeight: 1.7,
              marginBottom: 32,
            }}
          >
            A página que você procura pode ter sido movida ou não existe mais.
          </p>
          <Link
            href="/"
            className="btn"
            style={{
              display: "inline-block",
              background: "var(--blue)",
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
      </section>
    </main>
  );
}
