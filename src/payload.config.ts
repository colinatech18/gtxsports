import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { s3Storage } from "@payloadcms/storage-s3";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Media } from "./collections/Media";
import { Redirect404Logs } from "./collections/Redirect404Logs";
import { RedirectGroups } from "./collections/RedirectGroups";
import { RedirectLogs } from "./collections/RedirectLogs";
import { Redirects } from "./collections/Redirects";
import { Segmentos } from "./collections/Segmentos";
import { Users } from "./collections/Users";

import { BandeirasPage } from "./globals/BandeirasPage";
import { EmpresaPage } from "./globals/EmpresaPage";
import { HomePage } from "./globals/HomePage";
import { MoedasPage } from "./globals/MoedasPage";
import { PoliticaPage } from "./globals/PoliticaPage";
import { SiteConfig } from "./globals/SiteConfig";
import { TrofeusMedalhasPage } from "./globals/TrofeusMedalhasPage";
import { TrofeusV2Page } from "./globals/TrofeusV2Page";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: "— GTX Sports Admin",
    },
  },
  collections: [
    Users,
    Media,
    Segmentos,
    RedirectGroups,
    Redirects,
    RedirectLogs,
    Redirect404Logs,
  ],
  globals: [
    SiteConfig,
    HomePage,
    EmpresaPage,
    TrofeusV2Page,
    TrofeusMedalhasPage,
    MoedasPage,
    BandeirasPage,
    PoliticaPage,
  ],
  editor: lexicalEditor(),
  // Seed de SEO (grupo meta.*) com os valores da produção. Roda só quando
  // SEED_SEO=1 (idempotente, fill-if-empty); em produção a env não é definida.
  onInit: async (payload) => {
    if (process.env.SEED_SEO === "1") {
      const { seedSeo } = await import("./seed/seo");
      await seedSeo(payload);
    }
    if (process.env.SEED_HOME === "1") {
      const { seedHome } = await import("./seed/home");
      await seedHome(payload);
    }
  },
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "",
    },
    push: false,
  }),
  sharp,
  plugins: [
    s3Storage({
      collections: {
        media: true,
      },
      bucket: process.env.R2_BUCKET || "",
      config: {
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID || "",
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || "",
        },
        endpoint: process.env.R2_ENDPOINT || "",
        region: "auto",
        forcePathStyle: true,
      },
    }),
  ],
});
