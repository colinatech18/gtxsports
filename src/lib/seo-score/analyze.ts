import {
  countKeyword,
  countWords,
  hasKeyword,
  keywordPosition,
  normalize,
} from "./text";
import type {
  AnalyzeInput,
  KeywordSummary,
  ScoreLevel,
  SeoScoreResult,
  TestGroup,
  TestResult,
  TestStatus,
} from "./types";
import { getWordList } from "./words";

/**
 * Pontuação inspirada no Rank Math. O Rank Math não publica o peso de cada
 * teste, então os pesos abaixo são nossos: a nota final é a soma dos pontos
 * conquistados dividida pela soma dos pesos dos testes aplicáveis (testes
 * "não aplicáveis" saem da conta).
 */

// Faixas de tamanho do conteúdo (palavras → fração dos pontos), como no Rank Math.
const CONTENT_LENGTH_BANDS: [number, number][] = [
  [2500, 1],
  [2000, 0.7],
  [1500, 0.6],
  [1000, 0.4],
  [600, 0.2],
];

const MAX_URL_LENGTH = 75;
const MAX_PARAGRAPH_WORDS = 120;
const FULL_MEDIA_COUNT = 4;
const SHORT_CONTENT_WORDS = 300;

const WEIGHTS = {
  kwTitle: 8,
  kwDescription: 6,
  kwUrl: 6,
  kwStart: 6,
  kwContent: 8,
  contentLength: 10,
  kwSubheading: 5,
  kwImageAlt: 4,
  density: 6,
  urlLength: 3,
  externalLink: 3,
  externalFollow: 2,
  internalLink: 4,
  titleStart: 3,
  titleSentiment: 2,
  titlePower: 2,
  titleNumber: 1,
  toc: 2,
  shortParagraphs: 3,
  media: 4,
} as const;

function statusFromRatio(ratio: number): TestStatus {
  if (ratio >= 1) return "pass";
  if (ratio > 0) return "warn";
  return "fail";
}

function getHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function getLevel(score: number): ScoreLevel {
  if (score > 80) return "good";
  if (score > 50) return "ok";
  return "poor";
}

export function analyzeSeo(input: AnalyzeInput): SeoScoreResult {
  const keywords = input.keywords.map((k) => k.trim()).filter(Boolean);
  const primary = keywords[0] ?? "";
  const hasPrimary = primary.length > 0;
  const { content } = input;

  const blocks = content.blocks;
  const fullText = blocks.map((b) => b.text).join("\n");
  const wordCount = countWords(fullText);
  const headings = blocks.filter((b) => b.kind === "heading");
  const paragraphs = blocks.filter((b) => b.kind === "paragraph");

  const seoTitle = input.seoTitle.trim();
  const seoDescription = input.seoDescription.trim();
  const path = input.path || "/";
  const fullUrl = `${input.siteUrl.replace(/\/$/, "")}${path === "/" ? "" : path}`;
  const siteHost = getHost(input.siteUrl);

  const tests: TestResult[] = [];

  function add(
    id: keyof typeof WEIGHTS,
    group: TestGroup,
    label: string,
    ratio: number,
    message: string,
    forcedStatus?: TestStatus,
  ) {
    tests.push({
      id,
      group,
      label,
      weight: WEIGHTS[id],
      ratio: forcedStatus === "na" ? 0 : ratio,
      status: forcedStatus ?? statusFromRatio(ratio),
      message,
    });
  }

  /** Teste que depende da palavra-chave foco. */
  function addKeyword(
    id: keyof typeof WEIGHTS,
    group: TestGroup,
    label: string,
    run: () => { ratio: number; message: string; na?: boolean },
  ) {
    if (!hasPrimary) {
      add(id, group, label, 0, "Defina a palavra-chave foco para avaliar.");
      return;
    }
    const result = run();
    add(
      id,
      group,
      label,
      result.ratio,
      result.message,
      result.na ? "na" : undefined,
    );
  }

  // ------------------------------------------------------------ SEO básico

  addKeyword("kwTitle", "basic", "Palavra-chave no título SEO", () =>
    !seoTitle
      ? { ratio: 0, message: "O título SEO está vazio." }
      : hasKeyword(seoTitle, primary)
        ? { ratio: 1, message: "A palavra-chave aparece no título SEO." }
        : { ratio: 0, message: "A palavra-chave não aparece no título SEO." },
  );

  addKeyword("kwDescription", "basic", "Palavra-chave na meta descrição", () =>
    !seoDescription
      ? { ratio: 0, message: "A meta descrição está vazia." }
      : hasKeyword(seoDescription, primary)
        ? { ratio: 1, message: "A palavra-chave aparece na meta descrição." }
        : {
            ratio: 0,
            message: "A palavra-chave não aparece na meta descrição.",
          },
  );

  addKeyword("kwUrl", "basic", "Palavra-chave na URL", () => {
    if (path === "/") {
      return {
        ratio: 0,
        na: true,
        message: "Não se aplica à página inicial.",
      };
    }
    return hasKeyword(path, primary)
      ? { ratio: 1, message: "A palavra-chave aparece na URL." }
      : { ratio: 0, message: "A palavra-chave não aparece na URL." };
  });

  addKeyword("kwStart", "basic", "Palavra-chave no início do conteúdo", () => {
    if (wordCount === 0) {
      return { ratio: 0, message: "A página não tem texto para analisar." };
    }
    // Menos de 300 palavras: analisa o texto todo; senão, os primeiros 10%.
    const limit =
      wordCount < SHORT_CONTENT_WORDS ? wordCount : Math.ceil(wordCount * 0.1);
    const opening = normalize(fullText).split(" ").slice(0, limit).join(" ");
    return hasKeyword(opening, primary)
      ? { ratio: 1, message: "A palavra-chave aparece no início do conteúdo." }
      : {
          ratio: 0,
          message:
            "Use a palavra-chave nos primeiros 10% do conteúdo (menos de 300 palavras: no texto todo).",
        };
  });

  addKeyword("kwContent", "basic", "Palavra-chave no conteúdo", () => {
    const count = countKeyword(fullText, primary);
    return count > 0
      ? {
          ratio: 1,
          message: `A palavra-chave aparece ${count}x no conteúdo.`,
        }
      : { ratio: 0, message: "A palavra-chave não aparece no conteúdo." };
  });

  {
    const band = CONTENT_LENGTH_BANDS.find(([min]) => wordCount >= min);
    const ratio = band ? band[1] : 0;
    add(
      "contentLength",
      "basic",
      "Tamanho do conteúdo",
      ratio,
      ratio === 1
        ? `${wordCount} palavras: tamanho ideal.`
        : `${wordCount} palavras. A nota máxima exige mais de 2.500 palavras.`,
    );
  }

  // ------------------------------------------------------------ Adicionais

  addKeyword(
    "kwSubheading",
    "additional",
    "Palavra-chave em subtítulos",
    () => {
      if (headings.length === 0) {
        return { ratio: 0, message: "A página não tem títulos/subtítulos." };
      }
      return headings.some((h) => hasKeyword(h.text, primary))
        ? { ratio: 1, message: "A palavra-chave aparece em um título." }
        : {
            ratio: 0,
            message: "Use a palavra-chave em ao menos um subtítulo.",
          };
    },
  );

  addKeyword(
    "kwImageAlt",
    "additional",
    "Palavra-chave no alt das imagens",
    () => {
      if (input.imageAlts.length === 0) {
        return { ratio: 0, message: "Nenhuma imagem de conteúdo encontrada." };
      }
      return input.imageAlts.some((alt) => hasKeyword(alt, primary))
        ? { ratio: 1, message: "A palavra-chave aparece no alt de uma imagem." }
        : {
            ratio: 0,
            message: "Use a palavra-chave no texto alternativo de uma imagem.",
          };
    },
  );

  addKeyword("density", "additional", "Densidade da palavra-chave", () => {
    const count = countKeyword(fullText, primary);
    const density = wordCount > 0 ? (count / wordCount) * 100 : 0;
    const shown = density.toFixed(2).replace(".", ",");
    if (density >= 1 && density <= 1.5) {
      return {
        ratio: 1,
        message: `Densidade de ${shown}%: ideal (1% a 1,5%).`,
      };
    }
    if (density > 2.5) {
      return {
        ratio: 0,
        message: `Densidade de ${shown}%: excessiva. Evite repetir demais a palavra-chave.`,
      };
    }
    if (density >= 0.5) {
      return {
        ratio: 0.6,
        message: `Densidade de ${shown}%. O ideal é entre 1% e 1,5%.`,
      };
    }
    return {
      ratio: 0,
      message: `Densidade de ${shown}%: baixa. O ideal é entre 1% e 1,5%.`,
    };
  });

  add(
    "urlLength",
    "additional",
    "Tamanho da URL",
    fullUrl.length <= MAX_URL_LENGTH ? 1 : 0,
    fullUrl.length <= MAX_URL_LENGTH
      ? `URL com ${fullUrl.length} caracteres (máx. ${MAX_URL_LENGTH}).`
      : `URL com ${fullUrl.length} caracteres. Mantenha até ${MAX_URL_LENGTH}.`,
  );

  const externalLinks = content.links.filter((link) => {
    if (!/^https?:\/\//i.test(link.href)) return false;
    const host = getHost(link.href);
    return host !== "" && host !== siteHost;
  });
  const internalLinks = content.links.filter((link) => {
    if (link.href.startsWith("/")) return true;
    if (!/^https?:\/\//i.test(link.href)) return false;
    return getHost(link.href) === siteHost;
  });
  const followedExternal = externalLinks.filter((link) => !link.nofollow);

  add(
    "externalLink",
    "additional",
    "Links para fontes externas",
    externalLinks.length > 0 ? 1 : 0,
    externalLinks.length > 0
      ? `${externalLinks.length} link(s) externo(s).`
      : "Nenhum link para site externo.",
  );

  add(
    "externalFollow",
    "additional",
    "Link externo sem nofollow",
    followedExternal.length > 0 ? 1 : 0,
    externalLinks.length === 0
      ? "Não se aplica: nenhum link externo."
      : followedExternal.length > 0
        ? "Há link externo sem nofollow."
        : "Todos os links externos estão com nofollow.",
    externalLinks.length === 0 ? "na" : undefined,
  );

  add(
    "internalLink",
    "additional",
    "Links internos",
    internalLinks.length >= 2 ? 1 : internalLinks.length === 1 ? 0.5 : 0,
    internalLinks.length >= 2
      ? `${internalLinks.length} links internos.`
      : internalLinks.length === 1
        ? "1 link interno. Adicione mais um ou dois."
        : "Nenhum link para outras páginas do site.",
  );

  // -------------------------------------------------- Legibilidade do título

  addKeyword("titleStart", "title", "Palavra-chave no início do título", () => {
    const position = keywordPosition(seoTitle, primary);
    if (position < 0) {
      return { ratio: 0, message: "A palavra-chave não está no título SEO." };
    }
    return position <= 0.5
      ? { ratio: 1, message: "A palavra-chave está no início do título." }
      : {
          ratio: 0,
          message: "Mova a palavra-chave para a primeira metade do título.",
        };
  });

  const words = getWordList(input.locale);
  const titleTokens = normalize(seoTitle).split(" ").filter(Boolean);
  const titleHas = (list: string[]) =>
    titleTokens.some((t) => list.includes(t));

  add(
    "titleSentiment",
    "title",
    "Sentimento no título",
    titleHas(words.sentiment) ? 1 : 0,
    titleHas(words.sentiment)
      ? "O título carrega uma palavra de sentimento."
      : "Use uma palavra com carga emocional positiva ou negativa no título.",
  );

  add(
    "titlePower",
    "title",
    "Power word no título",
    titleHas(words.power) ? 1 : 0,
    titleHas(words.power)
      ? "O título tem uma power word."
      : "Inclua uma power word (ex.: guia, exclusivo, completo).",
  );

  add(
    "titleNumber",
    "title",
    "Número no título",
    /\d/.test(seoTitle) ? 1 : 0,
    /\d/.test(seoTitle)
      ? "O título tem um número."
      : "Adicione um número ao título.",
  );

  // ------------------------------------------------ Legibilidade do conteúdo

  add(
    "toc",
    "readability",
    "Sumário (índice)",
    content.hasToc ? 1 : 0,
    !content.hasRichText
      ? "Não se aplica: a página não tem texto longo."
      : content.hasToc
        ? "O conteúdo tem sumário."
        : "Adicione um sumário com links para os subtítulos.",
    content.hasRichText ? undefined : "na",
  );

  {
    const longest = paragraphs.reduce(
      (max, p) => Math.max(max, countWords(p.text)),
      0,
    );
    add(
      "shortParagraphs",
      "readability",
      "Parágrafos curtos",
      longest <= MAX_PARAGRAPH_WORDS ? 1 : 0,
      paragraphs.length === 0
        ? "Não se aplica: sem parágrafos."
        : longest <= MAX_PARAGRAPH_WORDS
          ? "Todos os parágrafos têm até 120 palavras."
          : `Há um parágrafo com ${longest} palavras. Divida os que passam de 120.`,
      paragraphs.length === 0 ? "na" : undefined,
    );
  }

  {
    const mediaCount = content.uploadIds.length + content.videos;
    add(
      "media",
      "readability",
      "Imagens e vídeos",
      Math.min(mediaCount, FULL_MEDIA_COUNT) / FULL_MEDIA_COUNT,
      mediaCount === 0
        ? "Nenhuma imagem ou vídeo no conteúdo."
        : mediaCount >= FULL_MEDIA_COUNT
          ? `${mediaCount} imagens/vídeos.`
          : `${mediaCount} imagem(ns)/vídeo(s). Use ao menos ${FULL_MEDIA_COUNT} para a nota máxima.`,
    );
  }

  // ------------------------------------------------------------- Nota final

  const applicable = tests.filter((t) => t.status !== "na");
  const totalWeight = applicable.reduce((sum, t) => sum + t.weight, 0);
  const earned = applicable.reduce((sum, t) => sum + t.weight * t.ratio, 0);
  const score =
    hasPrimary && totalWeight > 0
      ? Math.round((earned / totalWeight) * 100)
      : 0;

  const keywordSummary: KeywordSummary[] = keywords.map((keyword, index) => {
    const count = countKeyword(fullText, keyword);
    return {
      keyword,
      primary: index === 0,
      count,
      density: wordCount > 0 ? (count / wordCount) * 100 : 0,
    };
  });

  return {
    score,
    level: getLevel(score),
    hasKeyword: hasPrimary,
    wordCount,
    tests,
    keywords: keywordSummary,
  };
}
