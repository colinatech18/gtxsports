import { NextResponse } from "next/server";

import { recordNotFound } from "@/lib/redirects-tracking";

export const runtime = "nodejs";

// Endpoint público: é chamado pelo beacon da página 404 no navegador do
// visitante (anônimo), por isso não exige sessão. Apenas registra a URL que
// deu 404 para o mapeamento pós-migração. A rotação (REDIRECT_404_LOG_LIMIT)
// limita o crescimento da tabela.
export async function POST(request: Request) {
  let path: unknown;
  try {
    ({ path } = (await request.json()) as { path?: unknown });
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  if (typeof path !== "string" || !path.startsWith("/") || path.length > 2048) {
    return NextResponse.json({ error: "path inválido" }, { status: 400 });
  }

  const forwarded = request.headers.get("x-forwarded-for");
  await recordNotFound({
    url: path,
    ip: forwarded
      ? forwarded.split(",")[0].trim()
      : (request.headers.get("x-real-ip") ?? undefined),
    userAgent: request.headers.get("user-agent") ?? undefined,
    referer: request.headers.get("referer") ?? undefined,
    method: "GET",
    locale: request.headers.get("accept-language")?.split(",")[0],
  });

  return new NextResponse(null, { status: 204 });
}
