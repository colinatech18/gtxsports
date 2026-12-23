import { getPayloadClient } from "@/lib/payload";
import { normalizePath } from "@/lib/redirects-cache";

const DEFAULT_LOG_LIMIT = 5000;
const DEFAULT_404_LIMIT = 500;

export type HitData = {
  id: string | number;
  sourcePath: string;
  resolvedTarget?: string;
  statusCode: number;
  ip?: string;
  userAgent?: string;
  referer?: string;
  method?: string;
  locale?: string;
};

export type NotFoundData = {
  url: string;
  ip?: string;
  userAgent?: string;
  referer?: string;
  method?: string;
  locale?: string;
};

/**
 * Registra um hit de redirect direto no Payload (incrementa `hits`, atualiza
 * `lastHitAt` e cria entrada em `redirect-logs`). Idempotência: cada chamada
 * cria sempre uma linha nova em `redirect-logs`; o contador em `redirects`
 * é atualizado de forma otimista (read-then-write, pode subcontar sob
 * concorrência extrema mas não zera o registro).
 */
export async function recordRedirectHit(data: HitData): Promise<void> {
  try {
    const payload = await getPayloadClient();
    const idNum = Number(data.id);

    const existing = await payload.findByID({
      collection: "redirects",
      id: idNum,
      depth: 0,
    });

    await payload.update({
      collection: "redirects",
      id: idNum,
      data: {
        hits: (existing?.hits ?? 0) + 1,
        lastHitAt: new Date().toISOString(),
      },
      depth: 0,
      overrideAccess: true,
    });

    await payload.create({
      collection: "redirect-logs",
      data: {
        redirect: idNum,
        sourcePath: data.sourcePath,
        resolvedTarget: data.resolvedTarget,
        statusCode: String(data.statusCode),
        ip: data.ip,
        userAgent: data.userAgent,
        referer: data.referer,
        method: data.method,
        locale: data.locale,
      },
      depth: 0,
      overrideAccess: true,
    });

    await pruneRedirectLogs(payload);
  } catch (error) {
    console.error("[redirects-tracking] falha ao registrar hit", error);
  }
}

export async function recordNotFound(data: NotFoundData): Promise<void> {
  try {
    const payload = await getPayloadClient();
    const url = normalizePath(data.url);
    if (!url) return;

    const existing = await payload.find({
      collection: "redirect-404-logs",
      where: { url: { equals: url } },
      limit: 1,
      depth: 0,
      pagination: false,
    });

    const now = new Date().toISOString();

    if (existing.docs[0]) {
      const doc = existing.docs[0];
      await payload.update({
        collection: "redirect-404-logs",
        id: doc.id,
        data: {
          count: (doc.count ?? 0) + 1,
          lastSeenAt: now,
          referer: data.referer ?? doc.referer,
          userAgent: data.userAgent ?? doc.userAgent,
          locale: data.locale ?? doc.locale,
          ip: data.ip ?? doc.ip,
          method: data.method ?? doc.method,
        },
        depth: 0,
        overrideAccess: true,
      });
    } else {
      await payload.create({
        collection: "redirect-404-logs",
        data: {
          url,
          count: 1,
          lastSeenAt: now,
          referer: data.referer,
          userAgent: data.userAgent,
          locale: data.locale,
          ip: data.ip,
          method: data.method,
        },
        depth: 0,
        overrideAccess: true,
      });
      await pruneNotFoundLogs(payload);
    }
  } catch (error) {
    console.error("[redirects-tracking] falha ao registrar 404", error);
  }
}

async function pruneRedirectLogs(
  payload: Awaited<ReturnType<typeof getPayloadClient>>,
) {
  const limit = Number(process.env.REDIRECT_LOG_LIMIT) || DEFAULT_LOG_LIMIT;
  const total = await payload.count({ collection: "redirect-logs" });
  if (total.totalDocs <= limit) return;
  const excess = total.totalDocs - limit;
  const oldest = await payload.find({
    collection: "redirect-logs",
    sort: "createdAt",
    limit: excess,
    depth: 0,
    pagination: false,
  });
  for (const doc of oldest.docs) {
    await payload.delete({
      collection: "redirect-logs",
      id: doc.id,
      overrideAccess: true,
    });
  }
}

async function pruneNotFoundLogs(
  payload: Awaited<ReturnType<typeof getPayloadClient>>,
) {
  const limit = Number(process.env.REDIRECT_404_LOG_LIMIT) || DEFAULT_404_LIMIT;
  const total = await payload.count({ collection: "redirect-404-logs" });
  if (total.totalDocs <= limit) return;
  const excess = total.totalDocs - limit;
  const oldest = await payload.find({
    collection: "redirect-404-logs",
    sort: "lastSeenAt",
    limit: excess,
    depth: 0,
    pagination: false,
  });
  for (const doc of oldest.docs) {
    await payload.delete({
      collection: "redirect-404-logs",
      id: doc.id,
      overrideAccess: true,
    });
  }
}
