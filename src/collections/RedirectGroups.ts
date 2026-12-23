import type { CollectionConfig } from "payload";

import { flushRedirectsCache } from "@/lib/redirects-cache";

export const RedirectGroups: CollectionConfig = {
  slug: "redirect-groups",
  labels: {
    singular: "Grupo de redirects",
    plural: "Grupos de redirects",
  },
  trash: true,
  admin: {
    group: "Administração",
    useAsTitle: "name",
    defaultColumns: ["name", "enabled", "position"],
    description:
      "Organize redirects em grupos. Desativar o grupo pausa todas as regras dele sem precisar tocar uma a uma.",
  },
  hooks: {
    afterChange: [
      () => {
        flushRedirectsCache();
      },
    ],
    afterDelete: [
      () => {
        flushRedirectsCache();
      },
    ],
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: "Nome",
      required: true,
    },
    {
      name: "description",
      type: "textarea",
      label: "Descrição",
    },
    {
      name: "enabled",
      type: "checkbox",
      label: "Ativo",
      defaultValue: true,
      admin: {
        description:
          "Quando desativado, nenhum redirect deste grupo é aplicado.",
      },
    },
    {
      name: "position",
      type: "number",
      label: "Posição",
      defaultValue: 0,
      admin: {
        description: "Usado apenas para ordenação na listagem do painel.",
      },
    },
  ],
};
