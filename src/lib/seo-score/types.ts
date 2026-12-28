export type TestStatus = "pass" | "warn" | "fail" | "na";

export type TestGroup = "basic" | "additional" | "title" | "readability";

export type TestResult = {
  id: string;
  group: TestGroup;
  label: string;
  status: TestStatus;
  /** Peso do teste na nota final. */
  weight: number;
  /** Fração do peso conquistada (0 a 1). */
  ratio: number;
  message: string;
};

export type ScoreLevel = "poor" | "ok" | "good";

export type KeywordSummary = {
  keyword: string;
  primary: boolean;
  count: number;
  density: number;
};

export type SeoScoreResult = {
  /** Nota de 0 a 100. */
  score: number;
  level: ScoreLevel;
  hasKeyword: boolean;
  wordCount: number;
  tests: TestResult[];
  keywords: KeywordSummary[];
};

export type ContentBlock = {
  kind: "heading" | "paragraph";
  text: string;
};

export type ContentLink = {
  href: string;
  nofollow: boolean;
};

export type ExtractedContent = {
  /** Trechos de texto na ordem em que aparecem no formulário. */
  blocks: ContentBlock[];
  /** IDs de mídias (collection `media`) usadas como imagem de conteúdo. */
  uploadIds: (string | number)[];
  videos: number;
  links: ContentLink[];
  hasRichText: boolean;
  hasToc: boolean;
};

export type AnalyzeInput = {
  /** A primeira é a palavra-chave foco; as demais são secundárias. */
  keywords: string[];
  seoTitle: string;
  seoDescription: string;
  /** Caminho da página (ex.: `/sobre`, `/na-midia/meu-post`). */
  path: string;
  /** URL base do site (sem barra final). */
  siteUrl: string;
  locale: string;
  content: ExtractedContent;
  /** Textos alternativos das imagens de conteúdo já resolvidos. */
  imageAlts: string[];
};
