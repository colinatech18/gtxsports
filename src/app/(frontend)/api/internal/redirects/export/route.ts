import { getPayloadClient } from "@/lib/payload";
import {
  type CsvRow,
  REDIRECT_CSV_HEADERS,
  serializeCsv,
} from "@/lib/redirects-csv";
import {
  type GroupRecord,
  type RedirectRecord,
  serializeHtaccess,
  serializeJsonBundle,
  serializeNginx,
} from "@/lib/redirects-formats";

export const runtime = "nodejs";

type Format = "csv" | "json" | "htaccess" | "nginx";

export async function GET(request: Request) {
  const payload = await getPayloadClient();
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const format: Format = (searchParams.get("format") as Format | null) ?? "csv";

  const [groupsResult, redirectsResult] = await Promise.all([
    payload.find({
      collection: "redirect-groups",
      limit: 10_000,
      depth: 0,
      pagination: false,
      sort: "position",
    }),
    payload.find({
      collection: "redirects",
      limit: 10_000,
      depth: 0,
      pagination: false,
      sort: "source",
    }),
  ]);

  const groupNameById = new Map<string | number, string>();
  for (const g of groupsResult.docs) {
    if (typeof g.name === "string") {
      groupNameById.set(g.id as string | number, g.name);
    }
  }

  const records: RedirectRecord[] = redirectsResult.docs.map((doc) => {
    const groupId =
      typeof doc.group === "object" && doc.group
        ? (doc.group as { id: string | number }).id
        : (doc.group as string | number | null | undefined);
    return {
      source: doc.source ?? "",
      target: doc.target ?? undefined,
      statusCode: String(doc.statusCode ?? "301"),
      matchPattern: doc.matchPattern === "regex" ? "regex" : "exact",
      queryHandling:
        doc.queryHandling === "exact" || doc.queryHandling === "ignore"
          ? doc.queryHandling
          : "pass",
      targetType:
        doc.targetType === "passthrough" ||
        doc.targetType === "error" ||
        doc.targetType === "nothing"
          ? doc.targetType
          : "url",
      errorCode: doc.errorCode ? String(doc.errorCode) : undefined,
      enabled: doc.enabled !== false,
      group: groupId ? groupNameById.get(groupId) : undefined,
      order: typeof doc.order === "number" ? doc.order : 0,
      notes: doc.notes ?? undefined,
    };
  });

  const groups: GroupRecord[] = groupsResult.docs.map((g) => ({
    name: g.name as string,
    description: g.description ?? undefined,
    enabled: g.enabled !== false,
    position: typeof g.position === "number" ? g.position : 0,
  }));

  const today = new Date().toISOString().slice(0, 10);

  if (format === "json") {
    const body = serializeJsonBundle({ groups, redirects: records });
    return respond(body, `redirects-${today}.json`, "application/json");
  }
  if (format === "htaccess") {
    const body = serializeHtaccess(records);
    return respond(body, `redirects-${today}.htaccess`, "text/plain");
  }
  if (format === "nginx") {
    const body = serializeNginx(records);
    return respond(body, `redirects-${today}.nginx.conf`, "text/plain");
  }

  // CSV default
  const rows: CsvRow[] = records.map((r) => ({
    source: r.source,
    target: r.target ?? "",
    statusCode: r.statusCode ?? "",
    matchPattern: r.matchPattern ?? "exact",
    queryHandling: r.queryHandling ?? "pass",
    targetType: r.targetType ?? "url",
    errorCode: r.errorCode ?? "",
    enabled: r.enabled === false ? "false" : "true",
    group: r.group ?? "",
    order: String(r.order ?? 0),
    notes: r.notes ?? "",
  }));
  const csv = serializeCsv([...REDIRECT_CSV_HEADERS], rows);
  return respond(csv, `redirects-${today}.csv`, "text/csv; charset=utf-8");
}

function respond(body: string, filename: string, contentType: string) {
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
