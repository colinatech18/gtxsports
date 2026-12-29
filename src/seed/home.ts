import type { Payload } from "payload";
import { uploadMedia } from "./media";

/**
 * Semeia o conteúdo da HOME (global `home-page`) com os valores da produção,
 * que hoje estão como fallback nos componentes. Sobe as imagens para o R2 e
 * referencia os media ids. Idempotente: pode rodar de novo (updateGlobal).
 *
 * Observação: `depoimentos.itens` não é semeado porque a seção usa o slider de
 * avaliações do Google (reflete a produção).
 */

const REELS = [
  "https://www.instagram.com/reel/DaBbx2RBiWn/",
  "https://www.instagram.com/reel/DaAn5MJomJW/",
  "https://www.instagram.com/reel/DZ51nhtxQGk/",
  "https://www.instagram.com/reel/DZp5ThZo8jN/",
  "https://www.instagram.com/reel/DZXyx8oIKK1/",
  "https://www.instagram.com/reel/DZP57lPoE-Q/",
  "https://www.instagram.com/reel/DZNrXdhJah2/",
  "https://www.instagram.com/reel/DZINEyNozUD/",
];

const SEGMENTS = [
  { path: "img/assets/imagens/futebol.webp", nome: "Futebol", descricao: "Camisas, shorts e meiões com sublimação total.", link: "/segmentos/futebol" },
  { path: "img/assets/imagens/pesca.webp", nome: "Pesca esportiva", descricao: "Proteção UV 50+ com estampas personalizadas.", link: "/segmentos/pesca-esportiva" },
  { path: "img/assets/imagens/fitness-runing.webp", nome: "Fitness & running", descricao: "Tecidos leves e confortáveis para treinos.", link: "/segmentos/fitness-e-running" },
  { path: "img/assets/imagens/ciclismo.webp", nome: "Ciclismo", descricao: "Bretelles e jerseys com ajuste aerodinâmico.", link: "/segmentos/ciclismo" },
  { path: "img/assets/imagens/camisetas.webp", nome: "Camisetas", descricao: "Camisetas para eventos, times e grupos.", link: "/segmentos/camisetas" },
  { path: "img/assets/imagens/corporativo.webp", nome: "Corporativo", descricao: "Uniformes profissionais com a marca da empresa.", link: "/segmentos/corporativo" },
  { path: "img/assets/freepik__chat-queria-pegar-as-medalhas-e-trazer-para-uma-pe__50621.webp", nome: "Medalhas e Troféus", descricao: "Premiações personalizadas com acabamento premium.", link: "https://gtxtrofeusemedalhas.com.br/" },
  { path: "img/assets/bandeiras/banner-01.jpeg", nome: "Bandeiras e Faixas", descricao: "Bandeiras, bandeirões e faixas personalizadas para marcas e eventos.", link: "/bandeiras-bandeiroes-e-faixas" },
];

const SIM_FEATURES = [
  { titulo: "Personalize em tempo real", subtitulo: "Cores, estampas e logomarca" },
  { titulo: "Aprove antes de produzir", subtitulo: "Zero surpresas na entrega" },
  { titulo: "100% online", subtitulo: "Sem precisar ir até a loja" },
  { titulo: "Suporte de designer", subtitulo: "Dedicado ao seu pedido" },
];

const FAQS = [
  { pergunta: "Qual é o pedido mínimo?", resposta: "O pedido mínimo é de <strong>20 peças</strong> por pedido. Esse modelo nos permite oferecer personalização completa com custo acessível para equipes de qualquer tamanho." },
  { pergunta: "Quanto tempo leva para entregar?", resposta: "O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino." },
  { pergunta: "Vocês entregam para todo o Brasil?", resposta: "Sim! Entregamos para todos os estados brasileiros através das principais transportadoras." },
  { pergunta: "Como funciona a personalização?", resposta: "Nossa equipe de designers cria a arte com a identidade visual da sua empresa. Você <strong>aprova 100% do layout</strong> antes da produção iniciar. Zero surpresas na entrega." },
  { pergunta: "Posso pedir tamanhos variados no mesmo pedido?", resposta: "Sim! Você pode misturar tamanhos (P, M, G, GG, XG) no mesmo pedido, desde que o total seja de no mínimo 20 peças." },
  { pergunta: "Qual tipo de tecido é usado?", resposta: "Utilizamos tecidos de <strong>alta performance esportiva</strong> com proteção UV 50+, leves, respiráveis e com sublimação digital que não desbota, mesmo após muitas lavagens." },
  { pergunta: "Como solicito um orçamento?", resposta: "É simples! Clique no botão <strong>Orçamento no WhatsApp</strong>, envie as informações básicas (quantidade, modelo, cores) e nossa equipe retorna em instantes." },
  { pergunta: "As cores da logo serão reproduzidas fielmente?", resposta: "Sim! Nossa impressão digital sublimada reproduz qualquer cor com fidelidade. Envie o arquivo com os códigos das cores (Pantone ou CMYK) para garantir a precisão." },
];

export async function seedHome(payload: Payload): Promise<void> {
  const beneficiosImg = await uploadMedia(
    payload,
    "img/assets/homem-mulher.webp",
    "Uniformes esportivos GTX Sports",
  );
  const medalhasImg = await uploadMedia(
    payload,
    "img/assets/freepik__chat-queria-pegar-as-medalhas-e-trazer-para-uma-pe__50621.webp",
    "Medalhas e troféus personalizados GTX Sports",
  );
  const ctaImg = await uploadMedia(
    payload,
    "img/assets/atleta-2.webp",
    "Atleta GTX Sports",
  );

  const portfolioItens: Array<{ imagem: number; link: string }> = [];
  for (let i = 0; i < REELS.length; i++) {
    const id = await uploadMedia(
      payload,
      `img/assets/bandeiras/instagram/reel-${i + 1}.webp`,
      `Vídeo ${i + 1} do Instagram da GTX Sports`,
    );
    portfolioItens.push({ imagem: id, link: REELS[i] });
  }

  const segmentosItens: Array<{ imagem: number; nome: string; descricao: string; link: string }> = [];
  for (const s of SEGMENTS) {
    const id = await uploadMedia(payload, s.path, `Segmento ${s.nome} — GTX Sports`);
    segmentosItens.push({ imagem: id, nome: s.nome, descricao: s.descricao, link: s.link });
  }

  await payload.updateGlobal({
    slug: "home-page",
    data: {
      hero: {
        videoUrl: "https://gtxsports.com.br/wp-content/uploads/2026/04/filme-otimizado.mp4",
        tag: "Pedido mínimo de 20 peças",
        titulo: "Referência em camisetas e uniformes personalizados <span>em Mato Grosso</span>",
        descricao:
          "Conforto de tecido esportivo, proteção UV 50+ e impressão digital que não desbota. Sua equipe padronizada, sua marca presente em todo lugar.",
        ctaTexto: "Orçamento no WhatsApp",
        simuladorTexto: "Simule seu uniforme",
        simuladorLink: "https://simuladorgtxsports.com/",
      },
      segmentos: {
        titulo: "Uniformes e camisetas para qualquer momento",
        itens: segmentosItens,
      },
      comoFunciona: {
        titulo: "Personalizamos seu uniforme e camiseta<br>do design à entrega",
        etapas: [
          { label: "Passo 1", desc: "Solicite o orçamento pelo WhatsApp com as informações básicas do pedido." },
          { label: "Passo 2", desc: "Nossa equipe cria a arte com a identidade visual da sua empresa." },
          { label: "Passo 3", desc: "Você aprova cada detalhe antes de iniciar a produção. Zero surpresas." },
          { label: "Passo 4", desc: "Produção com impressão digital, corte a laser e envio para todo o Brasil." },
        ],
      },
      beneficios: {
        imagem: beneficiosImg,
        titulo: "Empresa Nº1 em uniformes e camisetas personalizadas",
        descricao:
          "Quando você investe em um uniforme de qualidade, quem ganha é a empresa, o colaborador e o cliente que enxerga profissionalismo.",
        cards: [
          { title: "Identidade visual coerente", desc: "Marca presente em todos os pontos de contato com o cliente." },
          { title: "Impressão 100% digital", desc: "Reprodução perfeita da logomarca. Sem limite de cores." },
          { title: "Cores que não desbotam", desc: "Durabilidade superior. Menos trocas, menos custo." },
          { title: "Entrega em todo o Brasil", desc: "Envio para qualquer estado do Brasil." },
          { title: "A partir de 20 peças", desc: "Pedido mínimo acessível para qualquer tamanho de empresa." },
          { title: "Simulador 3D online", desc: "Visualize e aprove o uniforme antes de produzir." },
        ],
      },
      estatisticas: {
        titulo: "A maior referência em <span>uniformes esportivos</span> personalizados do Brasil",
        itens: [
          { num: "+15", label: "Anos de tradição têxtil e experiência no mercado" },
          { num: "100%", label: "Impressão digital sem limite de cores" },
          { num: "UV 50+", label: "Proteção integrada ao tecido esportivo" },
          { num: "20", label: "Produzimos a partir de 20 peças por modelo" },
        ],
        rodape: "Qualidade que representa sua empresa em todo lugar",
      },
      depoimentos: {
        titulo: "Empresas que já confiam na GTX",
        descricao:
          "Mais de uma década de experiência. Centenas de equipes uniformizadas com qualidade e identidade.",
      },
      medalhas: {
        preTitulo: "Nova linha 2026",
        titulo: "Medalhas e troféus personalizados para premiações memoráveis",
        subtitulo: "Transforme conquistas em lembranças eternas!",
        texto:
          "Produzidos com tecnologia de ponta para garantir acabamento impecável e durabilidade superior em cada peça.",
        lista: [
          { item: "Design exclusivo em cada peça" },
          { item: "Impressão digital UV de alta resolução" },
          { item: "Corte a laser de precisão milimétrica" },
          { item: "Personalização total: formato, cores, texturas e fita" },
        ],
        imagem: medalhasImg,
      },
      portfolio: {
        tag: "Portfólio",
        titulo: "Últimos trabalhos",
        descricao: "Veja os criativos e uniformes mais recentes produzidos pela GTX Sports.",
        itens: portfolioItens,
        botaoTexto: "Ver mais no Instagram",
        botaoLink: "https://www.instagram.com/gtxsports/",
      },
      simuladorCta: {
        titulo: "Veja seu Uniforme antes de Produzir",
        descricao:
          "Acesse o simulador 3D da GTX Sports. Use sua imaginação para criar do seu jeito — sem precisar ir até a loja.",
        link: "https://simuladorgtxsports.com/",
        features: SIM_FEATURES,
      },
      ctaFinal: {
        titulo: "Vista sua equipe<br>com a qualidade.<br><span>Só na GTX Sports.</span>",
        imagemFundo: ctaImg,
      },
      faq: {
        titulo: "Perguntas que todos fazem",
        descricao: "Encontre respostas para as principais dúvidas.",
        perguntas: FAQS,
      },
    } as never,
  });

  payload.logger.info("🌱 Home semeada (conteúdo + mídias).");
}
