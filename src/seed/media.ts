import path from "node:path";
import fs from "node:fs";
import type { Payload } from "payload";

/**
 * Sobe um arquivo de `public/` para a collection `media` (R2), de forma
 * IDEMPOTENTE: se já existir um registro com o mesmo filename, reaproveita.
 * Retorna o id do media. Mantém cache em memória por filename.
 */
const cache = new Map<string, number>();

export async function uploadMedia(
  payload: Payload,
  publicRelPath: string,
  alt: string,
): Promise<number> {
  const filename = publicRelPath.split("/").pop() as string;
  if (cache.has(filename)) return cache.get(filename) as number;

  const existing = await payload.find({
    collection: "media",
    where: { filename: { equals: filename } },
    limit: 1,
    depth: 0,
  });
  const found = existing.docs[0] as { id: number } | undefined;
  if (found) {
    cache.set(filename, found.id);
    return found.id;
  }

  const filePath = path.join(process.cwd(), "public", publicRelPath);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Arquivo de mídia não encontrado: ${filePath}`);
  }
  const doc = (await payload.create({
    collection: "media",
    data: { alt },
    filePath,
  })) as { id: number };
  cache.set(filename, doc.id);
  payload.logger.info(`  ✓ mídia enviada: ${filename} (id=${doc.id})`);
  return doc.id;
}
