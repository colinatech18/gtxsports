import {
  type NextFetchEvent,
  type NextRequest,
  NextResponse,
} from "next/server";

import { matchRedirect, type RedirectMatch } from "@/lib/redirects-cache";
import { recordRedirectHit } from "@/lib/redirects-tracking";

const PATHNAME_HEADER = "x-gtx-pathname";

export async function proxy(request: NextRequest, event: NextFetchEvent) {
  const match = await matchRedirect(
    request.nextUrl.pathname,
    request.nextUrl.search,
  );
  if (match) {
    return applyRedirectMatch(request, event, match);
  }

  // Sem regra: segue o fluxo normal, anexando o pathname para o not-found
  // conseguir registrar o 404.
  const headers = new Headers(request.headers);
  headers.set(PATHNAME_HEADER, request.nextUrl.pathname);
  const response = NextResponse.next({ request: { headers } });
  applyPreviewNoindex(request, response);
  return response;
}

// Enquanto o site novo roda em *.vercel.app ao lado do WordPress em producao,
// bloqueia a indexacao do dominio de preview para evitar conteudo duplicado no
// Google. O dominio final (gtxsports.com.br) nao casa com .vercel.app e, por
// isso, continua indexavel normalmente.
function applyPreviewNoindex(request: NextRequest, response: NextResponse): void {
  const host = request.headers.get("host") ?? "";
  if (host.endsWith(".vercel.app")) {
    response.headers.set("x-robots-tag", "noindex, nofollow");
  }
}

function applyRedirectMatch(
  request: NextRequest,
  event: NextFetchEvent,
  match: RedirectMatch,
): NextResponse {
  const { rule } = match;

  if (rule.targetType === "error") {
    scheduleTrackHit(request, event, match, "", rule.errorCode);
    return new NextResponse(null, { status: rule.errorCode });
  }

  if (rule.targetType === "nothing") {
    scheduleTrackHit(request, event, match, "", 200);
    return NextResponse.next();
  }

  const targetUrl = buildTargetUrl(request, match);
  if (!targetUrl) {
    return NextResponse.next();
  }

  if (rule.targetType === "passthrough") {
    scheduleTrackHit(request, event, match, targetUrl, 200);
    return NextResponse.rewrite(targetUrl);
  }

  scheduleTrackHit(request, event, match, targetUrl, rule.statusCode);
  return NextResponse.redirect(targetUrl, rule.statusCode);
}

function buildTargetUrl(
  request: NextRequest,
  match: RedirectMatch,
): string | null {
  const { rule, captures } = match;
  if (!rule.target) return null;

  const substituted = substituteCaptures(rule.target, captures);

  try {
    const base = request.nextUrl;
    const absolute = /^https?:\/\//i.test(substituted)
      ? new URL(substituted)
      : new URL(substituted, base);

    if (rule.queryHandling === "pass" && base.search) {
      for (const [key, value] of base.searchParams.entries()) {
        if (!absolute.searchParams.has(key)) {
          absolute.searchParams.append(key, value);
        }
      }
    }

    return absolute.toString();
  } catch {
    return null;
  }
}

function substituteCaptures(template: string, captures: string[]): string {
  if (captures.length === 0) return template;
  return template.replace(/\$(\d+)/g, (full, raw) => {
    const idx = Number(raw) - 1;
    if (idx < 0 || idx >= captures.length) return full;
    return captures[idx] ?? "";
  });
}

function scheduleTrackHit(
  request: NextRequest,
  event: NextFetchEvent,
  match: RedirectMatch,
  resolvedTarget: string,
  responseStatus: number,
): void {
  const promise = recordRedirectHit({
    id: match.rule.id,
    sourcePath: request.nextUrl.pathname,
    resolvedTarget: resolvedTarget || undefined,
    statusCode: responseStatus,
    ip: pickIp(request),
    userAgent: request.headers.get("user-agent") ?? undefined,
    referer: request.headers.get("referer") ?? undefined,
    method: request.method,
    locale: request.headers.get("accept-language")?.split(",")[0],
  });

  if (typeof event?.waitUntil === "function") {
    event.waitUntil(promise);
  } else {
    void promise;
  }
}

function pickIp(request: NextRequest): string | undefined {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? undefined;
}

export const config = {
  matcher: ["/((?!_next|api|admin|.*\\..*).*)"],
};
