import type { GlobalConfig } from "payload";

export const SiteConfig: GlobalConfig = {
  slug: "site-config",
  label: "Configurações do Site",
  admin: { group: "Configurações" },
  fields: [
    {
      name: "logo",
      label: "Logo",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "logoFooter",
      label: "Logo do Rodapé",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "whatsapp",
      label: "Número WhatsApp (com DDI)",
      type: "text",
      required: true,
      admin: { description: "Ex: 5565993551684" },
    },
    {
      name: "whatsappText",
      label: "Texto padrão WhatsApp",
      type: "text",
      defaultValue: "Olá! Vim pelo site e quero um orçamento.",
    },
    {
      name: "instagram",
      label: "Instagram (URL)",
      type: "text",
    },
    {
      name: "facebook",
      label: "Facebook (URL)",
      type: "text",
    },
    {
      name: "endereco",
      label: "Endereço",
      type: "text",
    },
    {
      name: "simuladorUrl",
      label: "URL do Simulador",
      type: "text",
      defaultValue: "https://simuladorgtxsports.com/",
    },
    {
      name: "seoTitle",
      label: "Título padrão do site (SEO)",
      type: "text",
      defaultValue: "GTX Sports",
    },
    {
      name: "seoDescription",
      label: "Descrição padrão (SEO)",
      type: "textarea",
    },
  ],
};
