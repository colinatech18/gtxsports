const BASE = "https://gtxsports.com.br";

export function WebPageJsonLd({ path, name }: { path: string; name: string }) {
  const url = `${BASE}${path}`;
  const data = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    about: { "@id": `${BASE}/#organization` },
    isPartOf: { "@id": `${BASE}/#website` },
    inLanguage: "pt-BR",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
