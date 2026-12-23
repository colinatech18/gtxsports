import { NextResponse } from "next/server";

import { getPayloadClient } from "@/lib/payload";
import { buildTemplateXlsx } from "@/lib/redirects-spreadsheet";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const payload = await getPayloadClient();
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const buffer = await buildTemplateXlsx();
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition":
        'attachment; filename="modelo-importacao-redirects.xlsx"',
      "Cache-Control": "no-store",
    },
  });
}
