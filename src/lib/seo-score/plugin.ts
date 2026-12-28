import type { Config, Plugin } from "payload";

const BADGE = "@/fields/seoScore/SeoScoreBadge#SeoScoreBadge";

type Options = {
  collections?: string[];
  globals?: string[];
};

/**
 * Mostra o selo de pontuação de SEO ao lado dos botões do documento nas
 * collections e globals informadas (as mesmas do `seoPlugin`).
 */
export const seoScorePlugin =
  ({ collections = [], globals = [] }: Options): Plugin =>
  (config: Config): Config => ({
    ...config,
    collections: config.collections?.map((collection) =>
      collections.includes(collection.slug)
        ? {
            ...collection,
            admin: {
              ...collection.admin,
              components: {
                ...collection.admin?.components,
                edit: {
                  ...collection.admin?.components?.edit,
                  beforeDocumentControls: [
                    ...(collection.admin?.components?.edit
                      ?.beforeDocumentControls ?? []),
                    BADGE,
                  ],
                },
              },
            },
          }
        : collection,
    ),
    globals: config.globals?.map((global) =>
      globals.includes(global.slug)
        ? {
            ...global,
            admin: {
              ...global.admin,
              components: {
                ...global.admin?.components,
                elements: {
                  ...global.admin?.components?.elements,
                  beforeDocumentControls: [
                    ...(global.admin?.components?.elements
                      ?.beforeDocumentControls ?? []),
                    BADGE,
                  ],
                },
              },
            },
          }
        : global,
    ),
  });
