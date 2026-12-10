import type { Payload } from 'payload';

type SegmentSeed = {
  nome: string;
  slug: string;
  waTexto: string;
  isExtended: boolean;
  minPcs: number;
  hero: {
    imagemUrl?: string;
    videoUrl?: string;
    tag: string;
    titulo: string;
    descricao: string;
    ctaTexto: string;
    simuladorTexto: string;
    simuladorLink: string;
  };
  logos: { titulo: string };
  stats: {
    titulo: string;
    itens: { num: string; label: string }[];
    rodape: string;
  };
  processo: {
    tag: string;
    titulo: string;
    imagemUrl?: string;
    etapas: { icone: string; label: string; desc: string }[];
  };
  galeria: {
    ativo: boolean;
    tag: string;
    titulo: string;
    descricao: string;
  };
  destaques: {
    titulo: string;
    descricao: string;
    imagemUrl?: string;
    itens: { titulo: string; desc: string }[];
  };
  prova: {
    titulo: string;
    descricao: string;
    citacao: string;
    autor: string;
    cargo: string;
  };
  vitrine: {
    titulo: string;
    itens: { titulo: string; descricao: string }[];
    imagens: { url: string }[];
  };
  simuladorCta: { titulo: string; descricao: string };
  faq: {
    titulo: string;
    descricao: string;
    perguntas: { pergunta: string; resposta: string }[];
  };
  ctaFinal: { titulo: string };
  tecnologia?: {
    imagemUrl: string;
    tag: string;
    titulo: string;
    descricao: string;
    features: { icone: string; titulo: string; descricao: string }[];
  };
  segmentoFit?: {
    titulo: string;
    subtitulo: string;
    tabs: {
      chave: string;
      tabLabel: string;
      tabIcon: string;
      panelTitle: string;
      imagemUrl: string;
      features: { titulo: string; descricao: string }[];
    }[];
  };
};

const SEGMENT_DATA: SegmentSeed[] = [
  // ═══════════════════════════════════════
  // 1. PESCA ESPORTIVA
  // ═══════════════════════════════════════
  {
    nome: 'Pesca Esportiva',
    slug: 'pesca-esportiva',
    waTexto: 'Camisas de Pesca',
    isExtended: true,
    minPcs: 10,
    hero: {
      imagemUrl: '/img/assets/pescaria/hero-pescaria-1.jpeg',
      tag: 'Proteção UV 50+',
      titulo: 'Camisa de pesca personalizada com <br><span>máxima proteção</span>',
      descricao: 'Camisa de pesca com proteção UV 50+, sublimação total e design exclusivo. Tecido dry-fit leve, respirável e com cores que não desbotam. Entregue no Brasil todo.',
      ctaTexto: 'Orçamento no WhatsApp',
      simuladorTexto: 'Simule seu Uniforme',
      simuladorLink: 'https://simuladorgtxsports.com/simulador3d/masculino/pesca/pesca-040',
    },
    logos: { titulo: 'Pescadores que confiam na <span>GTX Sports</span>' },
    stats: {
      titulo: 'A maior referência em <span>camisas de pesca</span> personalizadas do Brasil',
      itens: [
        { num: '+15', label: 'Anos de tradição têxtil vestindo pescadores em todo o Brasil' },
        { num: '100%', label: 'Sublimação digital: estampe qualquer arte sem limite de cores' },
        { num: 'UV 50+', label: 'Proteção solar integrada ao tecido dry-fit' },
        { num: '10', label: 'Produzimos a partir de 10 peças por modelo' },
      ],
      rodape: 'A camisa que protege você do sol e representa seu grupo na água',
    },
    processo: {
      tag: 'Da ideia à pescaria',
      titulo: 'Criamos sua camisa de pesca personalizada, <span>do design à entrega</span>',
      imagemUrl: '/img/assets/pescaria/sem-fundo/magnific__background__30066.png',
      etapas: [
        { icone: 'file', label: 'Solicite o orçamento', desc: 'Nos chame no WhatsApp com a arte, cores e quantidade de camisas.' },
        { icone: 'pen', label: 'Desenvolvimento do layout', desc: 'Nossa equipe cria o design da sua camisa de pesca com a identidade do seu grupo.' },
        { icone: 'check', label: 'Aprovação', desc: 'Você aprova cada detalhe antes de iniciar a produção. Zero surpresas.' },
        { icone: 'truck', label: 'Produção e entrega', desc: 'Sublimação total, corte a laser e envio das camisas para todo o Brasil.' },
        { icone: 'users', label: 'Grupo pronto', desc: 'Sua equipe uniformizada com proteção UV, pronta pra cair na água.' },
      ],
    },
    galeria: {
      ativo: true,
      tag: 'Feita pra quem pesca de verdade',
      titulo: 'Sua camisa de pesca. <br>Seu estilo na água.',
      descricao: 'Camisas de pesca com proteção UV 50+ produzidas pela GTX Sports.',
    },
    destaques: {
      titulo: 'A camisa de pesca ideal pro seu <span>grupo</span> está aqui!',
      descricao: 'Quando você investe em uma camisa de qualidade, quem ganha é o pescador, com proteção, conforto e identidade na água.',
      imagemUrl: '/img/assets/pescaria/sem-fundo/modelos.png',
      itens: [
        { titulo: 'Proteção UV 50+ real', desc: 'Proteção solar integrada ao tecido, não é apenas tratamento superficial.' },
        { titulo: 'Sublimação 100% digital', desc: 'Estampe peixes, logos e artes exclusivas com cores vivas que não desbotam.' },
        { titulo: 'Tecido dry-fit respirável', desc: 'Leve, secagem rápida e confortável mesmo sob sol forte o dia inteiro.' },
        { titulo: 'A partir de 10 peças', desc: 'Pedido mínimo ideal para grupos de pesca, torneios e equipes.' },
        { titulo: 'Simulador 3D online', desc: 'Monte sua camisa de pesca e veja como fica antes de produzir.' },
        { titulo: 'Entrega em todo o Brasil', desc: 'Enviamos suas camisas pra qualquer estado do Brasil.' },
      ],
    },
    prova: {
      titulo: 'Pescadores que já<br><span>vestem GTX</span>',
      descricao: 'Mais de 15 anos de tradição têxtil vestindo grupos de pesca com qualidade e proteção.',
      citacao: '"A camisa é super leve, protege muito do sol e a estampa ficou incrível mesmo depois de várias pescarias. O grupo inteiro adorou."',
      autor: 'Mundo dos lubrificantes',
      cargo: 'Cliente GTX',
    },
    vitrine: {
      titulo: 'Camisas de pesca<br><span>personalizadas UV 50+</span>',
      itens: [
        { titulo: 'Manga longa UV', descricao: 'Proteção total para braços e corpo o dia inteiro' },
        { titulo: 'Estampa exclusiva', descricao: 'Arte com peixes, logos e design do seu grupo' },
        { titulo: 'Grupo completo', descricao: 'Uniforme igual pra toda a equipe de pesca' },
      ],
      imagens: [
        { url: '/img/assets/Foto%2001.jpeg' },
        { url: '/img/assets/Foto%2008.jpeg' },
        { url: '/img/assets/Foto%2010.jpeg' },
      ],
    },
    simuladorCta: {
      titulo: 'Monte sua camisa de pesca antes de produzir',
      descricao: 'Acesse o simulador 3D da GTX Sports. Escolha cores, coloque sua arte e veja como vai ficar, sem sair de casa.',
    },
    faq: {
      titulo: 'Tudo sobre a camisa que protege seu grupo',
      descricao: 'As principais dúvidas que pescadores fazem antes de uniformizar a equipe pra água.',
      perguntas: [
        { pergunta: 'Qual é o pedido mínimo para camisas de pesca?', resposta: 'O pedido mínimo é de <strong>10 peças</strong>. Ideal para grupos de pesca, torneios e equipes esportivas.' },
        { pergunta: 'Quanto tempo leva para entregar?', resposta: 'O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino.' },
        { pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Sim! Entregamos para todos os estados brasileiros através das principais transportadoras.' },
        { pergunta: 'Como funciona a personalização da camisa de pesca?', resposta: 'Nossa equipe cria a arte com peixes, logos e as cores que você quiser. Você aprova <strong>100% do layout antes</strong> da produção começar. Sem surpresas.' },
        { pergunta: 'A camisa de pesca possui proteção UV?', resposta: 'Sim! Todos os nossos tecidos possuem <strong>proteção UV 50+</strong> integrada ao tecido, ideal para longas horas de exposição ao sol na água.' },
      ],
    },
    ctaFinal: { titulo: 'Vista seu grupo<br>com proteção e estilo.<br><span>Só na GTX Sports.</span>' },
    tecnologia: {
      imagemUrl: '/img/assets/pescaria/sem-fundo/magnific__background__30068.png',
      tag: 'Tecnologia + proteção',
      titulo: 'A camisa que <span>encara o sol com você</span>',
      descricao: 'Camisas de pesca desenvolvidas com tecido esportivo de alta performance: proteção UV 50+ integrada ao tecido, secagem rápida e a arte do seu grupo estampada em sublimação total, prontas pra encarar longas horas na água.',
      features: [
        { icone: 'sun', titulo: 'Proteção UV 50+ real', descricao: 'Fator de proteção solar integrado ao tecido, não é tratamento superficial. Essencial pra longas horas debaixo do sol na água.' },
        { icone: 'wind', titulo: 'Tecido dry-fit respirável', descricao: 'Leve, com secagem ultra rápida e circulação de ar, mantém o pescador fresco e confortável do amanhecer ao fim da tarde.' },
        { icone: 'print', titulo: 'Sublimação digital total', descricao: 'Peixes, logos, nomes e patrocínios em alta definição, com cores vivas que não desbotam mesmo após muitas pescarias e lavagens.' },
        { icone: 'bolt', titulo: 'Resistente ao sol e à água', descricao: 'Suporta sol forte, suor, água e lavagens frequentes sem perder a cor, a forma ou a qualidade da estampa.' },
      ],
    },
    segmentoFit: {
      titulo: 'Perfeita pra cada <span>tipo de pescaria</span>',
      subtitulo: 'Do barco ao pesqueiro, da confraria ao torneio, camisas que vestem cada grupo de pesca com proteção e identidade.',
      tabs: [
        {
          chave: 'esportiva',
          tabLabel: 'Pesca Esportiva & Torneios',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
          panelTitle: 'Camisas para pesca esportiva, torneios e competições',
          imagemUrl: '/img/assets/pescaria/sem-fundo/magnific__background__30067.png',
          features: [
            { titulo: 'Identidade da equipe na água', descricao: 'Camisa padronizada com a arte e as cores do seu time, da concentração à premiação.' },
            { titulo: 'Proteção pra longas jornadas', descricao: 'UV 50+ e dry-fit pra aguentar o dia inteiro de competição sob sol forte.' },
            { titulo: 'Nome e patrocinadores estampados', descricao: 'Logos de apoiadores e nome de cada atleta aplicados em sublimação total.' },
            { titulo: 'Tecido leve que não atrapalha o arremesso', descricao: 'Liberdade de movimento e respirabilidade pra render do primeiro ao último lance.' },
            { titulo: 'A partir de 10 peças', descricao: 'Pedido mínimo ideal pra equipes e clubes de pesca esportiva.' },
          ],
        },
        {
          chave: 'grupos',
          tabLabel: 'Grupos & Confrarias de Pesca',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
          panelTitle: 'Camisas para grupos de amigos, confrarias e clubes de pesca',
          imagemUrl: '/img/assets/pescaria/sem-fundo/magnific__background__30071.png',
          features: [
            { titulo: 'O grupo todo uniformizado', descricao: 'Mesma camisa pra toda a galera, criando identidade e aquela foto de pescaria inesquecível.' },
            { titulo: 'Arte personalizada com peixes e logos', descricao: 'Sua confraria estampada do jeito que vocês quiserem, com peixes, brasões e apelidos.' },
            { titulo: 'Conforto pro fim de semana inteiro', descricao: 'Tecido leve e respirável pra encarar o feriadão de pescaria sem desconforto.' },
            { titulo: 'Proteção UV 50+ pra todos', descricao: 'Cada integrante protegido do sol durante horas dentro ou à beira da água.' },
            { titulo: 'A partir de 10 peças', descricao: 'Pedido mínimo acessível pra grupos de amigos e confrarias.' },
          ],
        },
        {
          chave: 'pesqueiros',
          tabLabel: 'Pesqueiros & Turismo de Pesca',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
          panelTitle: 'Uniformes para pesqueiros, guias e turismo de pesca',
          imagemUrl: '/img/assets/pescaria/sem-fundo/magnific__background__30069.png',
          features: [
            { titulo: 'Marca do pesqueiro em cada peça', descricao: 'Identidade visual do seu pesque-pague ou pousada de pesca aplicada com fidelidade.' },
            { titulo: 'Uniforme pra equipe e guias', descricao: 'Guias, monitores e atendentes identificados, transmitindo profissionalismo ao cliente.' },
            { titulo: 'Camisas pra revenda e brindes', descricao: 'Produza lotes pra vender aos visitantes ou presentear clientes fiéis.' },
            { titulo: 'Proteção UV 50+ pro dia inteiro ao ar livre', descricao: 'Tecido esportivo que protege equipe e clientes durante toda a operação.' },
            { titulo: 'A partir de 10 peças', descricao: 'Pedido mínimo acessível pra pesqueiros e operações de turismo de pesca.' },
          ],
        },
        {
          chave: 'embarcada',
          tabLabel: 'Pesca Embarcada & Alto-Mar',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="3"/><line x1="12" y1="22" x2="12" y2="8"/><path d="M5 12H2a10 10 0 0 0 20 0h-3"/></svg>',
          panelTitle: 'Camisas para pesca embarcada, alto-mar e pesca oceânica',
          imagemUrl: '/img/assets/pescaria/sem-fundo/magnific__background__30066.png',
          features: [
            { titulo: 'Proteção reforçada pro sol do mar', descricao: 'UV 50+ integrada pra encarar o reflexo do sol na água durante horas em alto-mar.' },
            { titulo: 'Manga longa que protege de verdade', descricao: 'Cobertura total de braços e corpo pra quem passa o dia inteiro embarcado.' },
            { titulo: 'Secagem rápida mesmo com respingos', descricao: 'Tecido dry-fit que seca rápido e não pesa com a água do mar.' },
            { titulo: 'Identidade da tripulação', descricao: 'Nome do barco, logos e arte personalizada pra toda a tripulação.' },
            { titulo: 'A partir de 10 peças', descricao: 'Pedido mínimo ideal pra tripulações e grupos de pesca oceânica.' },
          ],
        },
      ],
    },
  },

  // ═══════════════════════════════════════
  // 2. CICLISMO
  // ═══════════════════════════════════════
  {
    nome: 'Ciclismo',
    slug: 'ciclismo',
    waTexto: 'Uniformes de Ciclismo',
    isExtended: true,
    minPcs: 10,
    hero: {
      imagemUrl: '/img/assets/ciclismo-segmento.webp',
      videoUrl: '/img/assets/ciclismo/magnific_cinematic-shot-of-two-cyc_ubTg1NiQLD.mp4',
      tag: 'Uniforme de ciclismo',
      titulo: 'O uniforme que faz sua equipe <span>pedalar com estilo</span>',
      descricao: 'Bretelle e camisa de ciclismo com sublimação total, tecido de alta performance e design 100% personalizado. Aerodinâmica, conforto e proteção em cada pedalada. Entregue no Brasil todo.',
      ctaTexto: 'Orçamento no WhatsApp',
      simuladorTexto: 'Simule seu uniforme',
      simuladorLink: 'https://simuladorgtxsports.com/simulador3d/masculino/ciclismo/bike-064',
    },
    logos: { titulo: 'Ciclistas que confiam na <span>GTX Sports</span>' },
    stats: {
      titulo: 'A maior referência em <span>uniformes de ciclismo</span> personalizados do Brasil',
      itens: [
        { num: '+15', label: 'Anos de tradição têxtil vestindo ciclistas e equipes em todo o Brasil' },
        { num: '100%', label: 'Sublimação digital: estampe qualquer arte sem limite de cores' },
        { num: 'UV 50+', label: 'Proteção solar integrada ao tecido de alta performance' },
        { num: '10', label: 'Produzimos a partir de 10 peças por modelo' },
      ],
      rodape: 'O uniforme que veste seu time com identidade e performance em cada pedalada',
    },
    processo: {
      tag: 'Do design à pedalada',
      titulo: 'Criamos seu uniforme de ciclismo personalizado, <span>do design à entrega</span>',
      imagemUrl: '/img/assets/ciclismo/modelo-02.png',
      etapas: [
        { icone: 'file', label: 'Solicite o orçamento', desc: 'Nos chame no WhatsApp com logo, cores e quantidade de peças do seu time.' },
        { icone: 'pen', label: 'Desenvolvimento do layout', desc: 'Nossa equipe cria o design do uniforme com a identidade visual do seu time ou grupo de ciclismo.' },
        { icone: 'check', label: 'Aprovação', desc: 'Você aprova cada detalhe antes de iniciar a produção. Zero surpresas.' },
        { icone: 'truck', label: 'Produção e entrega', desc: 'Sublimação total, corte a laser e envio dos uniformes para todo o Brasil.' },
        { icone: 'users', label: 'Grupo pronto', desc: 'Seu time uniformizado com performance e identidade, pronto pra pedalar.' },
      ],
    },
    galeria: {
      ativo: true,
      tag: 'Feita pra quem pedala de verdade',
      titulo: 'Sua equipe, seu grupo,<br><span>sua identidade na estrada</span>',
      descricao: 'Camisas e bretelles de ciclismo personalizados produzidos pela GTX Sports.',
    },
    destaques: {
      titulo: 'O uniforme de ciclismo ideal pro seu <span>time</span> está aqui!',
      descricao: 'Quando você investe em um uniforme de qualidade, quem ganha é o ciclista, com aerodinâmica, conforto e identidade em cada pedalada.',
      imagemUrl: '/img/assets/ciclismo/modelo-07.png',
      itens: [
        { titulo: 'Tecido de alta performance', desc: 'Tecido aerodinâmico, leve e elástico, desenvolvido para maximizar o desempenho no ciclismo.' },
        { titulo: 'Sublimação 100% digital', desc: 'Estampe logos, escudos e artes exclusivas com cores vivas que não desbotam mesmo após muitas lavagens.' },
        { titulo: 'Dry-fit respirável e elástico', desc: 'Liberdade de movimento, secagem rápida e conforto em treinos longos e competições.' },
        { titulo: 'A partir de 10 peças', desc: 'Pedido mínimo ideal para equipes de ciclismo, grupos de treino e eventos esportivos.' },
        { titulo: 'Simulador 3D online', desc: 'Monte seu uniforme de ciclismo e veja exatamente como vai ficar antes de produzir.' },
        { titulo: 'Entrega em todo o Brasil', desc: 'Enviamos seus uniformes para qualquer estado do Brasil.' },
      ],
    },
    prova: {
      titulo: 'Ciclistas que já<br><span>vestem GTX</span>',
      descricao: 'Mais de 15 anos de tradição têxtil vestindo equipes de ciclismo com qualidade, performance e identidade.',
      citacao: '"Qualidade impecável nos uniformes de ciclismo. Arte fiel ao projeto, tecido de alta performance e caimento perfeito. Nossa equipe adorou o resultado!"',
      autor: 'Mundo dos lubrificantes',
      cargo: 'Cliente GTX',
    },
    vitrine: {
      titulo: 'Uniformes de ciclismo<br><span>personalizados</span>',
      itens: [
        { titulo: 'Bretelle de ciclismo', descricao: 'Alças integradas, cós alto e tecido compressivo para maior conforto em longas pedaladas' },
        { titulo: 'Camisa de ciclismo', descricao: 'Corte aerodinâmico, bolsos traseiros e zíper frontal para máxima performance' },
        { titulo: 'Conjunto completo', descricao: 'Camisa + bretelle com design integrado e identidade visual do seu time' },
        { titulo: 'Estampa exclusiva', descricao: 'Arte com logos, escudos e design 100% personalizado para seu grupo' },
      ],
      imagens: [{ url: '' }, { url: '' }, { url: '' }, { url: '' }],
    },
    simuladorCta: {
      titulo: 'Monte seu uniforme de ciclismo antes de produzir',
      descricao: 'Acesse o simulador 3D da GTX Sports. Escolha cores, coloque sua arte e veja como vai ficar, sem sair de casa.',
    },
    faq: {
      titulo: 'Tudo sobre o uniforme que pedala com você',
      descricao: 'Tecido, performance e personalização: o que ciclistas perguntam antes de fechar o pedido.',
      perguntas: [
        { pergunta: 'Qual é o pedido mínimo para uniformes de ciclismo?', resposta: 'O pedido mínimo é de <strong>10 peças</strong>. Ideal para equipes de ciclismo, grupos de treino e eventos esportivos.' },
        { pergunta: 'Quanto tempo leva para entregar?', resposta: 'O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino.' },
        { pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Sim! Entregamos para todos os estados brasileiros através das principais transportadoras.' },
        { pergunta: 'Como funciona a personalização do uniforme de ciclismo?', resposta: 'Nossa equipe cria a arte com logos, escudos e as cores do seu time. Você aprova <strong>100% do layout antes</strong> da produção começar. Sem surpresas.' },
        { pergunta: 'O uniforme de ciclismo possui proteção UV?', resposta: 'Sim! Todos os nossos tecidos possuem <strong>proteção UV 50+</strong> integrada, ideal para treinos e competições ao ar livre com longa exposição ao sol.' },
      ],
    },
    ctaFinal: { titulo: 'Vista seu time com<br>performance e identidade.<br><span>Só na GTX Sports.</span>' },
    tecnologia: {
      imagemUrl: '/img/assets/ciclismo/modelo-01.png',
      tag: 'Tecnologia + identidade',
      titulo: 'O uniforme que <span>pedala com você</span>',
      descricao: 'Camisa e bretelle de ciclismo desenvolvidos com tecido aerodinâmico de alta performance: leve, elástico e respirável, agora com o logo, as cores e a identidade da sua equipe ou grupo de pedal estampados em cada peça.',
      features: [
        { icone: 'sun', titulo: 'Proteção UV 50+', descricao: 'Tecido com fator de proteção solar integrado. Essencial para pedaladas longas e treinos ao ar livre sob o sol.' },
        { icone: 'wind', titulo: 'Tecido aerodinâmico e leve', descricao: 'Tecnologia que reduz o atrito com o vento e favorece a evaporação do suor. Conforto e performance em cada pedalada.' },
        { icone: 'print', titulo: 'Sublimação digital total', descricao: 'Logos, patrocínios e artes exclusivas em alta definição, com cores vivas que não desbotam mesmo após muitas lavagens.' },
        { icone: 'bolt', titulo: 'Alta resistência ao uso contínuo', descricao: 'Suporta treinos diários, suor e lavagens frequentes sem perder a forma, o caimento ou a qualidade da estampa.' },
      ],
    },
    segmentoFit: {
      titulo: 'Perfeito para o <span>seu pedal</span>',
      subtitulo: 'Da equipe competitiva ao grupo de pedal de fim de semana, uniformes que vestem cada tipo de ciclista com performance e identidade.',
      tabs: [
        {
          chave: 'equipes',
          tabLabel: 'Equipes & Times de Ciclismo',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 100-2 1 1 0 000 2z" fill="currentColor"/><path d="M12 17.5V14l-3-3 4-3 2 3h3"/></svg>',
          panelTitle: 'Uniformes para equipes e times de ciclismo competitivo',
          imagemUrl: '/img/assets/ciclismo/modelo-03.png',
          features: [
            { titulo: 'Camisa e bretelle padronizados', descricao: 'Conjunto completo com a mesma identidade para toda a equipe cruzar a linha de chegada unida.' },
            { titulo: 'Logo e cores do time', descricao: 'Reprodução fiel da identidade da equipe, do patrocinador às cores do uniforme.' },
            { titulo: 'Tecido compressivo de performance', descricao: 'Aerodinâmica e suporte muscular para provas e treinos de alta intensidade.' },
            { titulo: 'Nomes e numeração individuais', descricao: 'Cada ciclista com sua identificação, do líder ao apoio.' },
            { titulo: 'A partir de 10 peças', descricao: 'Pedido mínimo acessível para equipes de ciclismo de qualquer porte.' },
          ],
        },
        {
          chave: 'grupos',
          tabLabel: 'Grupos de Pedal & Bike Clubs',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
          panelTitle: 'Uniformes para grupos de pedal, bike clubs e pedaladas em grupo',
          imagemUrl: '/img/assets/ciclismo/modelo-04.png',
          features: [
            { titulo: 'Identidade do grupo de pedal', descricao: 'Nome, logo e cores do bike club estampados com fidelidade em cada peça.' },
            { titulo: 'Visibilidade com cores fortes', descricao: 'Sublimação total que destaca o grupo na estrada e nas fotos do pedal.' },
            { titulo: 'Conforto para longas distâncias', descricao: 'Bretelle com forro ergonômico e camisa respirável para pedais de fim de semana.' },
            { titulo: 'Bolsos traseiros funcionais', descricao: 'Espaço para nutrição, celular e ferramentas durante o trajeto.' },
            { titulo: 'A partir de 10 peças', descricao: 'Pedido mínimo acessível para grupos de pedal de qualquer tamanho.' },
          ],
        },
        {
          chave: 'assessorias',
          tabLabel: 'Assessorias & Treinamento',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="M4 22l5-7 4 3-3 4"/><path d="M9 15l-3-4 4-4 5 4 3-2"/></svg>',
          panelTitle: 'Uniformes para assessorias esportivas e treinadores de ciclismo',
          imagemUrl: '/img/assets/ciclismo/modelo-05.png',
          features: [
            { titulo: 'Identidade visual da assessoria', descricao: 'Logo, cores e nome do treinamento estampados com fidelidade total em cada peça.' },
            { titulo: 'Proteção UV 50+ integrada', descricao: 'Tecido esportivo que protege contra o sol em treinos e provas ao ar livre.' },
            { titulo: 'Uniforme técnico para a equipe', descricao: 'Treinadores e atletas com a mesma identidade, do aquecimento à competição.' },
            { titulo: 'Tecido leve para alta performance', descricao: 'Secagem rápida e conforto do treino de base à prova mais longa.' },
            { titulo: 'A partir de 10 peças', descricao: 'Pedido mínimo acessível para assessorias de qualquer porte.' },
          ],
        },
        {
          chave: 'eventos',
          tabLabel: 'Eventos & Provas',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
          panelTitle: 'Camisas para provas de ciclismo, granfondos e eventos esportivos',
          imagemUrl: '/img/assets/ciclismo/modelo-06.png',
          features: [
            { titulo: 'Camisas para provas e granfondos', descricao: 'Identidade visual marcante para a sua prova, desafio ou cicloturismo.' },
            { titulo: 'Kit do participante personalizado', descricao: 'Camisa exclusiva com o nome do evento, patrocinadores e edição.' },
            { titulo: 'Proteção UV 50+ integrada', descricao: 'Tecido esportivo que protege os ciclistas do sol durante todo o percurso.' },
            { titulo: 'Produção em grande quantidade', descricao: 'Estrutura para atender eventos com centenas de inscritos no prazo.' },
            { titulo: 'Cores vivas de alta visibilidade', descricao: 'Sublimação total que destaca o evento nas fotos e nas redes sociais.' },
          ],
        },
      ],
    },
  },

  // ═══════════════════════════════════════
  // 3. FUTEBOL
  // ═══════════════════════════════════════
  {
    nome: 'Futebol',
    slug: 'futebol',
    waTexto: 'Camisetas de Futebol',
    isExtended: true,
    minPcs: 10,
    hero: {
      imagemUrl: '/img/assets/futebol-segmento.webp',
      tag: 'A partir de 10 peças',
      titulo: 'Uniformes de futebol <br>do jeito que você <span>sempre quis</span>',
      descricao: 'Camisa, shorts e meião com sublimação total. Cores firmes, tecido que aguenta o jogo inteiro e design 100% do seu time. Entregue no Brasil todo.',
      ctaTexto: 'Orçamento no WhatsApp',
      simuladorTexto: 'Simule seu uniforme',
      simuladorLink: 'https://simuladorgtxsports.com/simulador3d/masculino/futebol/fut-063',
    },
    logos: { titulo: 'Times que confiam na <span>GTX Sports</span>' },
    stats: {
      titulo: 'A maior referência em <span>camisas para futebol</span> personalizadas do Brasil',
      itens: [
        { num: '+15', label: 'Anos vestindo times e escolinhas de futebol em todo o Brasil' },
        { num: '100%', label: 'Sublimação digital: escudo, número e cores sem limite' },
        { num: 'UV 50+', label: 'Proteção solar integrada ao tecido esportivo' },
        { num: '10', label: 'Produzimos a partir de 10 peças por modelo' },
      ],
      rodape: 'O uniforme que seu time merece, do campo ao pódio',
    },
    processo: {
      tag: 'Do campo ao pódio',
      titulo: 'Criamos o fardamento do seu time, <span>do design à entrega</span>',
      imagemUrl: '/img/assets/futebol/img-futebol-02.png',
      etapas: [
        { icone: 'file', label: 'Solicite o orçamento', desc: 'Nos chame no WhatsApp com as cores, escudo e quantidade de jogadores.' },
        { icone: 'pen', label: 'Desenvolvimento do layout', desc: 'Nossa equipe cria a arte da camisa, shorts e meião com a identidade do seu time.' },
        { icone: 'check', label: 'Aprovação', desc: 'Você aprova cada detalhe antes de iniciar a produção. Zero surpresas.' },
        { icone: 'truck', label: 'Produção e entrega', desc: 'Sublimação total, corte a laser e envio do kit completo para todo o Brasil.' },
        { icone: 'users', label: 'Time pronto', desc: 'Jogadores uniformizados com camisa, shorts e meião, prontos pra entrar em campo.' },
      ],
    },
    galeria: {
      ativo: true,
      tag: 'Feita pra quem joga de verdade',
      titulo: 'Seu time. Seu escudo.<br><span>Sua identidade no campo.</span>',
      descricao: 'Camisas, shorts e meiões personalizados produzidos pela GTX Sports.',
    },
    destaques: {
      titulo: 'O kit completo pro seu <span>time de futebol</span> está aqui!',
      descricao: 'Quando você investe em um fardamento de qualidade, quem ganha é o time, o jogador e a torcida que enxerga identidade.',
      imagemUrl: '/img/assets/futebol/img-futebol-03.png',
      itens: [
        { titulo: 'Identidade do time no campo', desc: 'Escudo, cores e nome estampados em camisa, shorts e meião.' },
        { titulo: 'Sublimação 100% digital', desc: 'Escudo, números e patrocínios com cores vivas que não desbotam.' },
        { titulo: 'Tecido que aguenta o jogo', desc: 'Resistente a atrito, suor e lavagens sem perder cor nem forma.' },
        { titulo: 'A partir de 10 kits', desc: 'Pedido mínimo ideal para escolinhas, peladas e times amadores.' },
        { titulo: 'Simulador 3D online', desc: 'Monte a camisa do seu time e veja como fica antes de produzir.' },
        { titulo: 'Entrega em todo o Brasil', desc: 'Enviamos o kit completo pra qualquer estado do Brasil.' },
      ],
    },
    prova: {
      titulo: 'Times que já<br><span>vestem GTX</span>',
      descricao: 'Mais de 15 anos fardando times de futebol com qualidade, identidade e tradição.',
      citacao: '"O tecido é leve, respirável e aguenta o campeonato inteiro sem desbotar. Os jogadores adoraram a qualidade e o caimento da camisa."',
      autor: 'Mundo dos lubrificantes',
      cargo: 'Cliente GTX',
    },
    vitrine: {
      titulo: 'Kit Completo de Futebol<br><span>Camisa, Shorts e Meião.</span>',
      itens: [
        { titulo: 'Camisa de jogo', descricao: 'Sublimação total com escudo e numeração' },
        { titulo: 'Shorts esportivo', descricao: 'Tecido leve com elastano e personalização total' },
        { titulo: 'Meião personalizado', descricao: 'Nas cores do time, com reforço e conforto' },
        { titulo: 'Kit completo', descricao: 'Camisa + shorts + meião com a cara do seu time' },
      ],
      imagens: [{ url: '' }, { url: '' }, { url: '' }, { url: '' }],
    },
    simuladorCta: {
      titulo: 'Monte a camisa do seu time antes de produzir',
      descricao: 'Acesse o simulador 3D da GTX Sports. Escolha cores, coloque o escudo e veja como vai ficar, sem sair de casa.',
    },
    faq: {
      titulo: 'Tudo sobre o kit que veste seu time',
      descricao: 'Camisa, shorts e meião: o que técnicos e dirigentes precisam saber antes do fardamento.',
      perguntas: [
        { pergunta: 'Qual é o pedido mínimo para fardamento de futebol?', resposta: 'O pedido mínimo é de <strong>10 kits</strong> (camisa + shorts + meião). Ideal para escolinhas, times amadores e equipes de pelada.' },
        { pergunta: 'Quanto tempo leva para entregar?', resposta: 'O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino.' },
        { pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Sim! Entregamos para todos os estados brasileiros através das principais transportadoras.' },
        { pergunta: 'Como funciona a personalização do fardamento?', resposta: 'Nossa equipe cria a arte com as cores, escudo e numeração do seu time. Você aprova <strong>100% do layout antes</strong> da produção começar. Sem surpresas.' },
        { pergunta: 'O fardamento possui proteção UV?', resposta: 'Sim! Todos os nossos tecidos possuem <strong>proteção UV 50+</strong> integrada, ideal para treinos e jogos ao ar livre sob o sol.' },
      ],
    },
    ctaFinal: { titulo: 'Vista seu time<br>com a qualidade.<br><span>Só na GTX Sports.</span>' },
    tecnologia: {
      imagemUrl: '/img/assets/futebol/img-futebol-01.png',
      tag: 'Tecnologia + identidade',
      titulo: 'O fardamento que <span>joga com seu time</span>',
      descricao: 'Camisa, shorts e meião desenvolvidos com tecido esportivo tecnológico de alta performance: o mesmo material usado por atletas profissionais, agora com o escudo, as cores e a identidade do seu time estampados em cada peça.',
      features: [
        { icone: 'sun', titulo: 'Proteção UV 50+', descricao: 'Tecido com fator de proteção solar integrado. Essencial para treinos e jogos sob o sol, do meio-dia ao fim de tarde.' },
        { icone: 'wind', titulo: 'Tecido respirável e leve', descricao: 'Tecnologia que favorece a circulação de ar e a evaporação do suor. Conforto e leveza do aquecimento ao apito final.' },
        { icone: 'print', titulo: 'Sublimação digital total', descricao: 'Escudo, números, nomes e patrocínios em alta definição, com cores vivas que não desbotam mesmo após muitas lavagens.' },
        { icone: 'bolt', titulo: 'Alta resistência ao jogo', descricao: 'Suporta atrito, suor e o campeonato inteiro sem perder a forma, o caimento ou a qualidade da estampa.' },
      ],
    },
    segmentoFit: {
      titulo: 'Perfeito para o <span>seu time</span>',
      subtitulo: 'Do campo de várzea ao gramado oficial, fardamentos que vestem cada categoria do futebol com qualidade e identidade.',
      tabs: [
        {
          chave: 'amadores',
          tabLabel: 'Times Amadores & Peladas',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14 14 0 0 0 0 20"/><path d="M12 2a14 14 0 0 1 0 20"/><path d="M2 12h20"/></svg>',
          panelTitle: 'Fardamentos para times amadores, peladas e campeonatos de bairro',
          imagemUrl: '/img/assets/camisetas-galeria/FUTEBOL%20111125.webp',
          features: [
            { titulo: 'Camisa, shorts e meião padronizados', descricao: 'Kit completo com a mesma identidade pra todo o elenco entrar em campo unido.' },
            { titulo: 'Escudo e cores do time', descricao: 'Reprodução fiel da identidade do seu time, do logo às cores do uniforme.' },
            { titulo: 'Numeração e nomes nas costas', descricao: 'Cada jogador com seu número e nome, do titular ao reserva.' },
            { titulo: 'Tecido que aguenta o campeonato', descricao: 'Resistente a atrito, divididas e lavagens frequentes sem desbotar.' },
            { titulo: 'A partir de 10 kits', descricao: 'Pedido mínimo acessível para times amadores e grupos de pelada.' },
          ],
        },
        {
          chave: 'escolinhas',
          tabLabel: 'Escolinhas & Categorias de Base',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
          panelTitle: 'Fardamentos para escolinhas de futebol e categorias de base',
          imagemUrl: '/img/assets/camisetas-galeria/FUTEBOL%20221025.webp',
          features: [
            { titulo: 'Uniformes para todas as idades', descricao: 'Tamanhos do sub-7 ao adulto, com a mesma identidade visual para toda a escolinha.' },
            { titulo: 'Identidade da escolinha estampada', descricao: 'Logo, nome e cores aplicados com qualidade duradoura em cada peça.' },
            { titulo: 'Conjuntos de treino e jogo', descricao: 'Modelos diferentes pro treino da semana e pro dia do jogo, sob a mesma marca.' },
            { titulo: 'Reposição fácil ao longo da temporada', descricao: 'Mesmo modelo, mesmas cores, mesma identidade em qualquer pedido futuro.' },
            { titulo: 'Tecido respirável e seguro pras crianças', descricao: 'Leveza, secagem rápida e conforto pros pequenos atletas em treinos e jogos.' },
          ],
        },
        {
          chave: 'atleticas',
          tabLabel: 'Atléticas & Universitários',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>',
          panelTitle: 'Fardamentos para atléticas universitárias e equipes de faculdade',
          imagemUrl: '/img/assets/camisetas-galeria/ATL%C3%89TICAS%20101225.webp',
          features: [
            { titulo: 'Brasão e cores da atlética', descricao: 'Identidade institucional aplicada com fidelidade em cada peça do kit.' },
            { titulo: 'Uniforme pra interatléticas', descricao: 'Pronto pra calourada, jogos universitários, copas internas e interatléticas.' },
            { titulo: 'Numeração e nome de cada atleta', descricao: 'Personalização individual pra toda a equipe, do goleiro ao reserva.' },
            { titulo: 'Tecido resistente ao uso intenso', descricao: 'Aguenta a rotina pesada de treinos, jogos e festas universitárias.' },
            { titulo: 'A partir de 10 kits', descricao: 'Pedido mínimo acessível para qualquer atlética, do interior à capital.' },
          ],
        },
        {
          chave: 'empresas',
          tabLabel: 'Times de Empresa & Confraternização',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
          panelTitle: 'Fardamentos para times de empresa, copas internas e confraternização',
          imagemUrl: '/img/assets/camisetas-galeria/UNIFORMES%20ESPORTIVOS.webp',
          features: [
            { titulo: 'Marca da empresa no campo', descricao: 'Logo e cores corporativas estampados no fardamento do time da firma.' },
            { titulo: 'Kits pra copas internas', descricao: 'Camisa, shorts e meião pra campeonatos entre departamentos e filiais.' },
            { titulo: 'Confraternização e eventos esportivos', descricao: 'Uniformes exclusivos pra peladas de confraternização e eventos da empresa.' },
            { titulo: 'Padronização entre equipes', descricao: 'Cada setor com sua cor, todos sob a mesma identidade visual da marca.' },
            { titulo: 'A partir de 10 kits', descricao: 'Pedido mínimo acessível pra empresas de qualquer porte.' },
          ],
        },
      ],
    },
  },

  // ═══════════════════════════════════════
  // 4. FUTEBOL AMERICANO
  // ═══════════════════════════════════════
  {
    nome: 'Futebol Americano',
    slug: 'futebol-americano',
    waTexto: 'Uniformes de Futebol Americano',
    isExtended: false,
    minPcs: 20,
    hero: {
      imagemUrl: '/img/assets/futebol-segmento.webp',
      tag: 'A partir de 20 peças',
      titulo: 'O <span>jersey de futebol americano</span> que sua<br> equipe sempre quis',
      descricao: 'Jerseys de futebol americano com sublimação total. Cores firmes, tecido que aguenta o jogo inteiro e design 100% da sua equipe. Entregue no Brasil todo.',
      ctaTexto: 'Orçamento no WhatsApp',
      simuladorTexto: 'Simule seu uniforme',
      simuladorLink: 'https://simuladorgtxsports.com/',
    },
    logos: { titulo: 'Equipes que confiam na <span>GTX Sports</span>' },
    stats: {
      titulo: 'A maior referência em <span>jerseys de futebol americano</span> personalizados do Brasil',
      itens: [
        { num: '+15', label: 'Anos vestindo equipes esportivas em todo o Brasil' },
        { num: '100%', label: 'Sublimação digital: escudo, número e cores sem limite' },
        { num: 'UV 50+', label: 'Proteção solar integrada ao tecido esportivo' },
        { num: '20', label: 'Produzimos a partir de 20 peças por modelo' },
      ],
      rodape: 'O jersey que sua equipe merece, do treino ao game day',
    },
    processo: {
      tag: 'Do treino ao game day',
      titulo: 'Criamos o jersey da sua equipe, <span>do design à entrega</span>',
      etapas: [
        { icone: 'file', label: 'Solicite o orçamento', desc: 'Nos chame no WhatsApp com as cores, escudo e quantidade de jogadores.' },
        { icone: 'pen', label: 'Desenvolvimento do layout', desc: 'Nossa equipe cria a arte do jersey com a identidade visual da sua equipe.' },
        { icone: 'check', label: 'Aprovação', desc: 'Você aprova cada detalhe antes de iniciar a produção. Zero surpresas.' },
        { icone: 'truck', label: 'Produção e entrega', desc: 'Sublimação total, corte a laser e envio dos jerseys para todo o Brasil.' },
        { icone: 'users', label: 'Equipe pronta', desc: 'Jogadores uniformizados com identidade visual, prontos pra entrar em campo.' },
      ],
    },
    galeria: { ativo: false, tag: '', titulo: '', descricao: '' },
    destaques: {
      titulo: 'O jersey ideal pra sua <span>equipe de futebol americano</span> está aqui!',
      descricao: 'Quando você investe em um jersey de qualidade, quem ganha é a equipe, o jogador e a torcida que enxerga identidade.',
      itens: [
        { titulo: 'Identidade da equipe no campo', desc: 'Escudo, cores, nome e numeração estampados no jersey com fidelidade total.' },
        { titulo: 'Sublimação 100% digital', desc: 'Escudo, números e patrocínios com cores vivas que não desbotam.' },
        { titulo: 'Tecido que aguenta o jogo', desc: 'Resistente a atrito, suor e lavagens sem perder cor nem forma.' },
        { titulo: 'A partir de 20 peças', desc: 'Pedido mínimo ideal para times universitários, amadores e franquias.' },
        { titulo: 'Simulador 3D online', desc: 'Monte o jersey da sua equipe e veja como fica antes de produzir.' },
        { titulo: 'Entrega em todo o Brasil', desc: 'Enviamos os jerseys pra qualquer estado do Brasil.' },
      ],
    },
    prova: {
      titulo: 'Equipes que já<br><span>vestem GTX</span>',
      descricao: 'Mais de 15 anos vestindo equipes esportivas com qualidade, identidade e tradição.',
      citacao: '"O tecido é leve, respirável e aguenta o campeonato inteiro sem desbotar. Os jogadores adoraram a qualidade e o caimento do jersey."',
      autor: 'Mundo dos lubrificantes',
      cargo: 'Cliente GTX',
    },
    vitrine: {
      titulo: 'Jerseys de Futebol Americano<br><span>personalizados</span>',
      itens: [
        { titulo: 'Jersey de jogo', descricao: 'Sublimação total com escudo e numeração da equipe' },
        { titulo: 'Jersey de treino', descricao: 'Tecido leve e respirável para os treinos da semana' },
        { titulo: 'Jersey manga longa', descricao: 'Versão com proteção extra para clima frio ou exposição ao sol' },
        { titulo: 'Kit completo', descricao: 'Jerseys padronizados pra toda a equipe' },
      ],
      imagens: [{ url: '' }, { url: '' }, { url: '' }, { url: '' }],
    },
    simuladorCta: {
      titulo: 'Monte o jersey da sua equipe antes de produzir',
      descricao: 'Acesse o simulador 3D da GTX Sports. Escolha cores, coloque o escudo e veja como vai ficar, sem sair de casa.',
    },
    faq: {
      titulo: 'Tudo sobre o jersey que aguenta o jogo',
      descricao: 'Como produzimos jerseys de futebol americano que resistem ao contato e ao campeonato inteiro.',
      perguntas: [
        { pergunta: 'Qual é o pedido mínimo para jerseys de futebol americano?', resposta: 'O pedido mínimo é de <strong>20 peças</strong>. Ideal para times universitários, amadores e franquias de futebol americano.' },
        { pergunta: 'Quanto tempo leva para entregar?', resposta: 'O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino.' },
        { pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Sim! Entregamos para todos os estados brasileiros através das principais transportadoras.' },
        { pergunta: 'Como funciona a personalização do jersey?', resposta: 'Nossa equipe cria a arte com as cores, escudo e numeração da sua equipe. Você aprova <strong>100% do layout antes</strong> da produção começar. Sem surpresas.' },
        { pergunta: 'O jersey possui proteção UV?', resposta: 'Sim! Todos os nossos tecidos possuem <strong>proteção UV 50+</strong> integrada, ideal para treinos e jogos ao ar livre sob o sol.' },
      ],
    },
    ctaFinal: { titulo: 'Vista sua equipe<br>com qualidade.<br><span>Só na GTX Sports.</span>' },
  },

  // ═══════════════════════════════════════
  // 5. FITNESS & RUNNING
  // ═══════════════════════════════════════
  {
    nome: 'Fitness e Running',
    slug: 'fitness-e-running',
    waTexto: 'Camisetas de Fitness e Running',
    isExtended: true,
    minPcs: 20,
    hero: {
      imagemUrl: '/img/assets/fitness-segmento.webp',
      tag: 'A partir de 20 peças',
      titulo: 'Roupas fitness personalizadas que <br>acompanham sua <span>performance</span>',
      descricao: 'Camisetas, regatas e shorts para fitness e corrida com sublimação total. Tecido dry-fit leve, respirável e com design 100% personalizado. Entregue no Brasil todo.',
      ctaTexto: 'Orçamento no WhatsApp',
      simuladorTexto: 'Simule seu uniforme',
      simuladorLink: 'https://simuladorgtxsports.com/simulador3d/masculino/camisetas/cam-050',
    },
    logos: { titulo: 'Academias e assessorias que confiam na <span>GTX Sports</span>' },
    stats: {
      titulo: 'A maior referência em <span>roupas fitness e running</span> personalizadas do Brasil',
      itens: [
        { num: '+15', label: 'Anos de tradição têxtil vestindo atletas em todo o Brasil' },
        { num: '100%', label: 'Sublimação digital: logo, cores e arte sem limite' },
        { num: 'UV 50+', label: 'Proteção solar integrada ao tecido dry-fit' },
        { num: '20', label: 'Produzimos a partir de 20 peças por modelo' },
      ],
      rodape: 'O uniforme que sua equipe merece, do treino à competição',
    },
    processo: {
      tag: 'Do treino à prova',
      titulo: 'Criamos o uniforme da sua equipe fitness, <span>do design à entrega</span>',
      imagemUrl: '/img/assets/fitness-running/img-02.webp',
      etapas: [
        { icone: 'file', label: 'Solicite o orçamento', desc: 'Nos chame no WhatsApp com logo, cores e quantidade de peças.' },
        { icone: 'pen', label: 'Desenvolvimento do layout', desc: 'Nossa equipe cria o design das peças com a identidade da sua academia ou assessoria.' },
        { icone: 'check', label: 'Aprovação', desc: 'Você aprova cada detalhe antes de iniciar a produção. Zero surpresas.' },
        { icone: 'truck', label: 'Produção e entrega', desc: 'Sublimação total, corte a laser e envio das peças para todo o Brasil.' },
        { icone: 'users', label: 'Equipe pronta', desc: 'Seus alunos e atletas uniformizados, prontos pro treino e pra competição.' },
      ],
    },
    galeria: {
      ativo: true,
      tag: 'Feita pra quem treina de verdade',
      titulo: 'Sua academia, seu grupo,<br><span>sua identidade</span>',
      descricao: 'Camisetas e regatas fitness e de corrida produzidas pela GTX Sports.',
    },
    destaques: {
      titulo: 'O uniforme ideal pra sua <span>equipe fitness</span> está aqui!',
      descricao: 'Quando você investe em um uniforme de qualidade, quem ganha é o atleta, com conforto, liberdade de movimento e identidade.',
      imagemUrl: '/img/assets/fitness-running/img-05.png',
      itens: [
        { titulo: 'Tecido dry-fit de alta performance', desc: 'Leve, respirável e com secagem rápida, ideal pra treinos intensos e corridas.' },
        { titulo: 'Sublimação 100% digital', desc: 'Logo, cores e arte da sua marca com qualidade que não desbota.' },
        { titulo: 'Proteção UV 50+', desc: 'Proteção solar integrada ao tecido, ideal para treinos e corridas ao ar livre.' },
        { titulo: 'A partir de 20 peças', desc: 'Pedido mínimo ideal para academias, assessorias e grupos de corrida.' },
        { titulo: 'Simulador 3D online', desc: 'Monte o uniforme da sua equipe e veja como fica antes de produzir.' },
        { titulo: 'Entrega em todo o Brasil', desc: 'Enviamos seus uniformes pra qualquer estado do Brasil.' },
      ],
    },
    prova: {
      titulo: 'Equipes fitness que já<br><span>vestem GTX</span>',
      descricao: 'Mais de 15 anos de tradição têxtil vestindo atletas com qualidade e performance.',
      citacao: '"O tecido é muito leve e seca super rápido. Nossos alunos amaram a qualidade e a estampa ficou perfeita mesmo depois de meses de treino."',
      autor: 'Mundo dos lubrificantes',
      cargo: 'Cliente GTX',
    },
    vitrine: {
      titulo: 'Roupas de fitness &amp; running<br><span>personalizadas</span>',
      itens: [
        { titulo: 'Camiseta dry-fit', descricao: 'Leve e respirável para treinos de alta intensidade' },
        { titulo: 'Regata performance', descricao: 'Liberdade total de movimento para musculação e crossfit' },
        { titulo: 'Camiseta de corrida', descricao: 'Sublimação total com o logo da sua assessoria ou grupo de corrida' },
        { titulo: 'Kit completo da equipe', descricao: 'Uniforme igual pra toda a turma, do treino à linha de chegada' },
      ],
      imagens: [{ url: '' }, { url: '' }, { url: '' }, { url: '' }],
    },
    simuladorCta: {
      titulo: 'Monte o uniforme da sua equipe fitness antes de produzir',
      descricao: 'Acesse o simulador 3D da GTX Sports. Escolha cores, coloque a sua arte e veja como vai ficar, sem sair de casa.',
    },
    faq: {
      titulo: 'Tudo sobre as roupas que treinam com sua equipe',
      descricao: 'As perguntas que academias e assessorias de corrida fazem antes de uniformizar a turma.',
      perguntas: [
        { pergunta: 'Qual é o pedido mínimo para roupas fitness e de corrida?', resposta: 'O pedido mínimo é de <strong>20 peças</strong>. Ideal para academias, estúdios, assessorias esportivas e grupos de corrida.' },
        { pergunta: 'Quanto tempo leva para entregar?', resposta: 'O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino.' },
        { pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Sim! Entregamos para todos os estados brasileiros através das principais transportadoras.' },
        { pergunta: 'Como funciona a personalização das roupas fitness?', resposta: 'Nossa equipe cria a arte com o logo, as cores e a identidade da sua academia ou assessoria. Você aprova <strong>100% do layout antes</strong> da produção começar. Sem surpresas.' },
        { pergunta: 'As peças possuem proteção UV?', resposta: 'Sim! Todos os nossos tecidos possuem <strong>proteção UV 50+</strong> integrada, ideal para treinos ao ar livre, corridas de rua e provas sob o sol.' },
      ],
    },
    ctaFinal: { titulo: 'Vista sua equipe fitness<br>com performance e estilo.<br><span>Só na GTX Sports.</span>' },
    tecnologia: {
      imagemUrl: '/img/assets/fitness-running/img-01.webp',
      tag: 'Tecnologia esportiva + identidade',
      titulo: 'A roupa que <span>treina com você</span>',
      descricao: 'Nossas roupas fitness e de corrida são desenvolvidas com tecido esportivo tecnológico de alta performance: dry-fit leve, respirável e com a identidade visual da sua academia, estúdio ou assessoria estampada em cada peça.',
      features: [
        { icone: 'sun', titulo: 'Proteção UV 50+', descricao: 'Tecido com fator de proteção solar integrado. Essencial para treinos ao ar livre, corridas de rua e provas longas sob o sol.' },
        { icone: 'wind', titulo: 'Tecido dry-fit respirável', descricao: 'Tecnologia que favorece a circulação de ar e a evaporação do suor. Leveza e secagem rápida mesmo nos treinos de alta intensidade.' },
        { icone: 'print', titulo: 'Sublimação digital total', descricao: 'Estampa de alta definição em qualquer área do tecido, com cores vivas que não desbotam. Logo e identidade da sua equipe preservados por muito mais tempo.' },
        { icone: 'bolt', titulo: 'Alta resistência ao uso contínuo', descricao: 'Suporta lavagens frequentes e treinos diários sem perder a forma, o caimento ou a qualidade da estampa.' },
      ],
    },
    segmentoFit: {
      titulo: 'Perfeito para o <span>seu segmento</span>',
      subtitulo: 'Da academia à linha de chegada, roupas que representam sua equipe com qualidade e performance.',
      tabs: [
        {
          chave: 'academias',
          tabLabel: 'Academias & Estúdios',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M3 9v6"/><path d="M21 9v6"/><path d="M6.5 9.5v5"/><path d="M17.5 9.5v5"/></svg>',
          panelTitle: 'Uniformes para academias, estúdios e personal trainers',
          imagemUrl: '/img/assets/camisetas-galeria/CAMISETAS%20FITNESS.webp',
          features: [
            { titulo: 'Uniforme para personal trainers', descricao: 'Equipe técnica com identidade visual única e tecido de alta performance.' },
            { titulo: 'Camisas com a marca da academia', descricao: 'Branding presente em cada treino dos seus alunos.' },
            { titulo: 'Tecido respirável para treinos intensos', descricao: 'Circulação de ar superior. Menos suor, mais foco no treino.' },
            { titulo: 'Musculação, funcional e pilates', descricao: 'Modelos para cada modalidade, todos sob a mesma identidade visual.' },
            { titulo: 'A partir de 20 peças', descricao: 'Pedido mínimo acessível para academias e estúdios de qualquer porte.' },
          ],
        },
        {
          chave: 'assessorias',
          tabLabel: 'Assessorias & Grupos de Corrida',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="M4 22l5-7 4 3-3 4"/><path d="M9 15l-3-4 4-4 5 4 3-2"/></svg>',
          panelTitle: 'Uniformes para assessorias esportivas e grupos de corrida',
          imagemUrl: '/img/assets/fitness-running/img-03.png',
          features: [
            { titulo: 'Identidade visual da assessoria', descricao: 'Logo, cores e nome do grupo estampados com fidelidade total em cada peça.' },
            { titulo: 'Proteção UV 50+ integrada', descricao: 'Tecido esportivo que protege contra o sol em treinos e provas ao ar livre.' },
            { titulo: 'Numeração e nomes individuais', descricao: 'Personalização única em cada peça, do corredor casual ao atleta competitivo.' },
            { titulo: 'Visibilidade com cores fortes', descricao: 'Sublimação total que destaca seu grupo na largada e na chegada.' },
            { titulo: 'Tecido leve para longas distâncias', descricao: 'Secagem rápida e conforto do aquecimento ao pós-prova.' },
          ],
        },
        {
          chave: 'crossfit',
          tabLabel: 'Crossfit & Treino Funcional',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
          panelTitle: 'Uniformes para boxes de crossfit e treino funcional',
          imagemUrl: '/img/assets/fitness-running/img-04.png',
          features: [
            { titulo: 'Liberdade total de movimento', descricao: 'Modelagem pensada para WODs, levantamentos e treinos de alta intensidade.' },
            { titulo: 'Camisetas e regatas do box', descricao: 'A marca do seu box presente em cada treino e competição.' },
            { titulo: 'Tecido que aguenta o treino pesado', descricao: 'Resistente a atrito, suor e lavagens frequentes sem perder a forma.' },
            { titulo: 'Kit para times e equipes', descricao: 'Uniforme padronizado para campeonatos internos e externos.' },
            { titulo: 'Sublimação 100% digital', descricao: 'Arte e cores sem limite, com qualidade que não desbota.' },
          ],
        },
        {
          chave: 'eventos',
          tabLabel: 'Corridas & Eventos Esportivos',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
          panelTitle: 'Camisetas para corridas de rua, maratonas e eventos esportivos',
          imagemUrl: '/img/assets/camisetas-galeria/MOVE.webp',
          features: [
            { titulo: 'Camisetas para corridas e maratonas', descricao: 'Identidade visual marcante para a sua prova, tour ou desafio coletivo.' },
            { titulo: 'Kit do participante personalizado', descricao: 'Camiseta exclusiva com o nome do evento, patrocinadores e edição.' },
            { titulo: 'Proteção UV 50+ integrada', descricao: 'Tecido esportivo que protege os participantes do sol durante todo o percurso.' },
            { titulo: 'Produção em grande quantidade', descricao: 'Estrutura para atender eventos com centenas de inscritos no prazo.' },
            { titulo: 'Cores vivas de alta visibilidade', descricao: 'Sublimação total que destaca o evento nas fotos e nas redes sociais.' },
          ],
        },
      ],
    },
  },

  // ═══════════════════════════════════════
  // 6. CORPORATIVO
  // ═══════════════════════════════════════
  {
    nome: 'Corporativo',
    slug: 'corporativo',
    waTexto: 'Uniformes Corporativos',
    isExtended: true,
    minPcs: 20,
    hero: {
      imagemUrl: '/img/assets/bg-corporativo.png',
      tag: 'A partir de 20 peças',
      titulo: 'Uniformes para empresas de <span>alta durabilidade</span>',
      descricao: 'Conforto de tecido esportivo, proteção UV 50+ e impressão digital que não desbota. Sua equipe padronizada, sua marca presente em todo lugar.',
      ctaTexto: 'Orçamento no WhatsApp',
      simuladorTexto: 'Simule seu uniforme',
      simuladorLink: 'https://simuladorgtxsports.com/simulador3d/masculino/uniformes/social-013',
    },
    logos: { titulo: 'Empresas que já confiam na <span>GTX Sports</span>' },
    stats: {
      titulo: 'A maior referência em <span>uniformes corporativos</span> personalizados do Brasil',
      itens: [
        { num: '+30', label: 'Anos de tradição têxtil uniformizando empresas em todo o Brasil' },
        { num: '100%', label: 'Impressão digital: logo, cores e marca da empresa sem limite' },
        { num: 'UV 50+', label: 'Proteção solar integrada ao tecido esportivo' },
        { num: '20', label: 'Produzimos a partir de 20 peças por modelo' },
      ],
      rodape: 'O uniforme que representa sua empresa em cada ponto de contato com o cliente',
    },
    processo: {
      tag: 'Personalizamos seu uniforme',
      titulo: 'Você não precisa se preocupar com nada. <span>A GTX cuida de tudo</span> — do design à entrega.',
      imagemUrl: '/img/assets/uniformes-mkt/social-wyknet-masculina.png',
      etapas: [
        { icone: 'file', label: 'Solicite o orçamento', desc: 'Preencha o formulário ou nos chame no WhatsApp com as informações básicas.' },
        { icone: 'pen', label: 'Desenvolvimento do layout', desc: 'Nossa equipe cria a arte com a identidade visual da sua empresa.' },
        { icone: 'check', label: 'Aprovação', desc: 'Você aprova cada detalhe antes de iniciar a produção. Zero surpresas.' },
        { icone: 'truck', label: 'Produção & Envio', desc: 'Impressão digital 100%, corte a laser e envio para todo o Brasil.' },
        { icone: 'users', label: 'Equipe pronta', desc: 'Colaboradores uniformizados com qualidade, conforto e a cara da sua empresa.' },
      ],
    },
    galeria: {
      ativo: true,
      tag: 'Performance esportiva. Presença corporativa.',
      titulo: 'Os uniformes GTX são desenvolvidos para <span>performar em qualquer ambiente</span>',
      descricao: 'Da recepção ao campo, do escritório à operação.',
    },
    destaques: {
      titulo: 'Os melhores uniformes para <span>empresas</span> estão aqui!',
      descricao: 'Quando você investe em um uniforme de qualidade, quem ganha é a empresa, o colaborador e o cliente que enxerga profissionalismo.',
      imagemUrl: '/img/assets/pataf-woman.png',
      itens: [
        { titulo: 'Identidade visual coerente', desc: 'Marca presente em todos os pontos de contato com o cliente.' },
        { titulo: 'Impressão 100% digital', desc: 'Reprodução perfeita da logomarca. Sem limite de cores.' },
        { titulo: 'Cores que não desbotam', desc: 'Durabilidade superior. Menos trocas, menos custo.' },
        { titulo: 'A partir de 20 peças', desc: 'Pedido mínimo acessível para qualquer tamanho de empresa.' },
        { titulo: 'Simulador 3D online', desc: 'Visualize e aprove o uniforme antes de produzir.' },
        { titulo: 'Entrega em todo o Brasil', desc: 'Produção em Cuiabá, envio para qualquer estado.' },
      ],
    },
    prova: {
      titulo: 'Empresas que já<br><span>confiam na GTX</span>',
      descricao: 'Mais de uma década de experiência. Centenas de equipes uniformizadas com qualidade e identidade.',
      citacao: '"Adorei o atendimento e a qualidade do material é maravilhosa! O tecido é respirável e demonstrou ser muito duradouro, o que é essencial para o nosso dia a dia. Além disso, os uniformes foram muito bem aceitos por nossos funcionários. Recomendo com certeza!"',
      autor: 'Mundo dos Lubrificantes',
      cargo: 'Cliente GTX — Cuiabá, MT',
    },
    vitrine: {
      titulo: 'Uniformes corporativos<br><span>personalizados com sua marca</span>',
      itens: [
        { titulo: 'Camiseta corporativa', descricao: 'Logo da empresa com impressão digital de alta fidelidade' },
        { titulo: 'Polo corporativa', descricao: 'Acabamento profissional e logo bordado ou sublimado' },
        { titulo: 'Kit corporativo completo', descricao: 'Uniforme padronizado para toda a equipe com identidade visual da marca' },
        { titulo: 'Camiseta para evento empresarial', descricao: 'Peça exclusiva para feiras, convenções e eventos da empresa' },
      ],
      imagens: [{ url: '' }, { url: '' }, { url: '' }, { url: '' }],
    },
    simuladorCta: {
      titulo: 'Veja seu Uniforme antes de produzir',
      descricao: 'Acesse o simulador 3D da GTX Sports e use sua imaginação para criar do seu jeito. Personalize cores, estampas e logomarca em tempo real, com suporte de um designer dedicado ao seu pedido.',
    },
    faq: {
      titulo: 'Tudo o que você precisa saber',
      descricao: 'Sua equipe merece um uniforme que represente sua empresa de verdade. Tire suas dúvidas antes de pedir o orçamento.',
      perguntas: [
        { pergunta: 'Qual é o pedido mínimo?', resposta: 'O pedido mínimo é de <strong>20 peças por modelo</strong>. Isso nos permite manter a qualidade de produção e os melhores preços para você.' },
        { pergunta: 'Quanto tempo leva para entregar?', resposta: 'O prazo médio de produção é de <strong>30 dias úteis</strong> após a aprovação do layout. O frete varia de acordo com a região de entrega.' },
        { pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Sim! Produzimos em <strong>Cuiabá - MT</strong> e entregamos para todos os estados do Brasil através de transportadoras parceiras.' },
        { pergunta: 'Como funciona a personalização?', resposta: 'Você nos envia a logo e as referências de cores da sua marca. Nossa equipe cria o layout e você aprova antes de produzir. Usamos <strong>impressão digital 100%</strong>, o que permite reprodução fiel das cores sem limitações.' },
        { pergunta: 'Posso pedir tamanhos variados no mesmo pedido?', resposta: 'Sim! O pedido mínimo é de 20 peças no total, e você pode distribuir entre os tamanhos que precisar (P, M, G, GG, XGG).' },
        { pergunta: 'Qual tipo de tecido é usado?', resposta: 'Utilizamos tecido de <strong>alta performance</strong> com proteção UV 50+, tecnologia dry-fit para secagem rápida e alta resistência ao uso diário.' },
        { pergunta: 'Como solicito um orçamento?', resposta: 'É simples! Preencha o formulário nesta página ou nos chame diretamente no WhatsApp. O orçamento é <strong>gratuito e sem compromisso</strong>.' },
        { pergunta: 'As cores da logo serão reproduzidas fielmente?', resposta: 'Sim! Nossa impressão digital não tem limite de cores e reproduz com fidelidade qualquer logomarca. Você aprova o layout antes da produção para garantir que tudo esteja exatamente como esperado.' },
      ],
    },
    ctaFinal: { titulo: 'Sua equipe merece um uniforme<br>que <span>represente sua empresa</span> de verdade.' },
    tecnologia: {
      imagemUrl: '/img/assets/uniformes-mkt/casal-audaz.png',
      tag: 'Performance esportiva + presença corporativa',
      titulo: 'O uniforme que <span>trabalha com sua equipe</span>',
      descricao: 'Os uniformes GTX são desenvolvidos para performar em qualquer ambiente — da recepção ao campo, do escritório à operação. Tecido esportivo de alta performance com a marca da sua empresa em cada peça.',
      features: [
        { icone: 'sun', titulo: 'Proteção UV 50+', descricao: 'Tecido com fator de proteção solar integrado. Essencial para quem trabalha ao sol — especialmente em Cuiabá. Indicado para equipes de campo, agro e vendas externas.' },
        { icone: 'wind', titulo: 'Tecido leve e respirável', descricao: 'Performance esportiva aplicada ao ambiente corporativo. Secagem ultra rápida, dispensa passadoria no dia a dia e mantém o colaborador confortável em jornadas longas.' },
        { icone: 'print', titulo: 'Impressão digital sem limites', descricao: 'Logomarca aplicada com fidelidade total, sem limite de cores. Cores integradas ao tecido que não desbotam com lavagens frequentes.' },
        { icone: 'bolt', titulo: 'Alta resistência ao uso contínuo', descricao: 'Mantém o aspecto novo com uso diário e frequente. Durabilidade superior que reduz trocas e custo a longo prazo.' },
      ],
    },
    segmentoFit: {
      titulo: 'Uniformes para empresas de <span>todos os segmentos</span>',
      subtitulo: 'Independentemente do seu setor, temos o modelo certo para a sua equipe.',
      tabs: [
        {
          chave: 'empresas',
          tabLabel: 'Escritórios & Equipes',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
          panelTitle: 'Camisas sociais e polos com a identidade da sua marca',
          imagemUrl: '/img/assets/uniformes-mkt/social-upsmart-feminina.png',
          features: [
            { titulo: 'Elegância e identidade da marca', descricao: 'Camisas sociais e polos com acabamento profissional para representar sua empresa.' },
            { titulo: 'Conforto que não amassa', descricao: 'Tecido esportivo de alta performance que mantém o caimento durante todo o expediente.' },
            { titulo: 'Cores que não desbotam', descricao: 'Impressão digital com cores integradas ao tecido, ideais para uso diário.' },
            { titulo: 'Padronização entre departamentos', descricao: 'Cores e modelos diferentes por equipe, todos sob a mesma identidade visual.' },
            { titulo: 'A partir de 20 peças', descricao: 'Pedido mínimo acessível para empresas de qualquer porte.' },
          ],
        },
        {
          chave: 'saude',
          tabLabel: 'Saúde & Bem-Estar',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
          panelTitle: 'Camisetas e polos para academias, clínicas e profissionais da área',
          imagemUrl: '/img/assets/uniformes-mkt/polo-santa-elisa-feminina.png',
          features: [
            { titulo: 'Identidade visual para academias', descricao: 'Camisetas com a marca da academia que acompanham a rotina de treino e performance.' },
            { titulo: 'Conforto, leveza e tecnologia', descricao: 'Tecido respirável e dry-fit, ideal para profissionais em movimento.' },
            { titulo: 'Uniformes para clínicas e consultórios', descricao: 'Identidade profissional para médicos, enfermeiros e equipe de apoio.' },
            { titulo: 'Resistente a lavagens frequentes', descricao: 'Tecido pensado para a alta rotina de higienização da área da saúde.' },
            { titulo: 'Profissionalismo em cada atendimento', descricao: 'Uniforme alinhado transmite confiança ao paciente e ao aluno.' },
          ],
        },
        {
          chave: 'comercial',
          tabLabel: 'Comercial & Vendas',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
          panelTitle: 'Uniformes para equipes de vendas, bares, restaurantes e atendimento',
          imagemUrl: '/img/assets/comercial-gtx.png',
          features: [
            { titulo: 'Equipes de vendas alinhadas', descricao: 'Uniformes modernos para equipes que representam sua marca, com tecnologia e visual alinhado.' },
            { titulo: 'Bares, restaurantes e atendimento', descricao: 'Uniformes leves e confortáveis para restaurantes, lanchonetes, hamburguerias e bares.' },
            { titulo: 'Conforto que segura o turno inteiro', descricao: 'Tecido leve, respirável e com secagem rápida.' },
            { titulo: 'Eventos, feiras e ações promocionais', descricao: 'Equipe identificada e marca em destaque em cada ponto de contato.' },
            { titulo: 'Reposição rápida e padronizada', descricao: 'Mesmo modelo, mesma cor, mesma identidade em qualquer pedido futuro.' },
          ],
        },
        {
          chave: 'agro',
          tabLabel: 'Agro & Pequeno Empreendedor',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v8"/><path d="M5 8c0 4 3 7 7 7s7-3 7-7"/><path d="M5 22s2-6 7-6 7 6 7 6"/></svg>',
          panelTitle: 'Uniformes resistentes para o trabalho no campo e equipes técnicas',
          imagemUrl: '/img/assets/agro-drone.png',
          features: [
            { titulo: 'Resistência para o trabalho no campo', descricao: 'Desenvolvidos para o uso intenso em propriedades, lavouras e operações externas.' },
            { titulo: 'Proteção UV 50+ integrada', descricao: 'Tecido esportivo que protege contra o sol em jornadas longas ao ar livre.' },
            { titulo: 'Conforto térmico para o calor', descricao: 'Alta durabilidade combinada com tecido respirável, ideal pro clima do agro.' },
            { titulo: 'Técnicos, instaladores e eletricistas', descricao: 'Uniformes personalizados para equipes de serviços e manutenção, autônomos e pequenas equipes.' },
            { titulo: 'Logo da empresa em cada peça', descricao: 'Marca aplicada com fidelidade, com cores que não desbotam mesmo sob sol forte e suor.' },
          ],
        },
      ],
    },
  },

  // ═══════════════════════════════════════
  // 7. CAMISETAS (EVENTOS)
  // ═══════════════════════════════════════
  {
    nome: 'Camisetas para Eventos',
    slug: 'camisetas',
    waTexto: 'Camisetas Personalizadas',
    isExtended: true,
    minPcs: 20,
    hero: {
      imagemUrl: '/img/assets/camisetas-page/hero-camisetas.png',
      tag: 'A partir de 20 peças',
      titulo: 'Camisetas personalizadas <br>para eventos e grupos<br> com <span>sua marca</span>',
      descricao: 'Camisetas personalizadas para eventos, grupos e times com sublimação total. Identidade visual única, tecido de qualidade e design exclusivo. Entregue no Brasil todo.',
      ctaTexto: 'Orçamento no WhatsApp',
      simuladorTexto: 'Simule sua camiseta',
      simuladorLink: 'https://simuladorgtxsports.com/simulador3d/masculino/camisetas/cam-050',
    },
    logos: { titulo: 'Eventos, grupos e times que confiam na <span>GTX Sports</span>' },
    stats: {
      titulo: 'A maior referência em <span>camisetas personalizadas para eventos, grupos e times</span> do Brasil',
      itens: [
        { num: '+15', label: 'Anos de tradição têxtil' },
        { num: '100%', label: 'Sublimação digital' },
        { num: 'UV 50+', label: 'Proteção solar integrada' },
        { num: '20', label: 'Peças mínimas por modelo' },
      ],
      rodape: 'A camiseta que o seu evento ou time merece, do design à entrega',
    },
    processo: {
      tag: 'Da arte ao evento',
      titulo: 'Criamos a camiseta do seu evento ou time, <span>do design à entrega</span>',
      imagemUrl: '/img/assets/camisetas-page/process-camisetas.png',
      etapas: [
        { icone: 'file', label: 'Solicite o orçamento', desc: 'Nos chame no WhatsApp com o logo, cores e quantidade de peças do seu evento ou grupo.' },
        { icone: 'pen', label: 'Desenvolvimento do layout', desc: 'Nossa equipe cria o design com a identidade visual do seu evento, grupo ou time.' },
        { icone: 'check', label: 'Aprovação', desc: 'Você aprova cada detalhe antes de iniciar a produção. Zero surpresas.' },
        { icone: 'truck', label: 'Produção e entrega', desc: 'Sublimação total, corte a laser e envio das camisetas para todo o Brasil.' },
        { icone: 'users', label: 'Grupo com sua camiseta', desc: 'Seu evento, time ou grupo vestindo a mesma identidade, do primeiro ao último participante.' },
      ],
    },
    galeria: {
      ativo: true,
      tag: '',
      titulo: 'Para cada momento,<br>a camisa certa',
      descricao: 'Escolha o segmento que mais combina com o seu projeto.',
    },
    destaques: {
      titulo: 'A camiseta ideal pro seu <span>evento, grupo ou time</span> está aqui!',
      descricao: 'Quando você investe em uma camiseta de qualidade, quem ganha é o grupo inteiro, com identidade visual forte, conforto real e a sua marca presente em todo lugar.',
      imagemUrl: '/img/assets/camisetas-page/benefits-camisetas.png',
      itens: [
        { titulo: 'Identidade visual do grupo', desc: 'Todos vestindo a mesma peça: logo, cores e estilo que representam seu evento ou time.' },
        { titulo: 'Sublimação 100% digital', desc: 'Reprodução perfeita da arte. Sem limite de cores, com qualidade que não desbota.' },
        { titulo: 'Proteção UV 50+', desc: 'Tecido esportivo com proteção solar integrada, ideal pra eventos ao ar livre.' },
        { titulo: 'A partir de 20 peças', desc: 'Pedido mínimo acessível para grupos, times e eventos de qualquer tamanho.' },
        { titulo: 'Simulador 3D online', desc: 'Monte a camiseta do seu grupo e veja como vai ficar antes de produzir.' },
        { titulo: 'Entrega em todo o Brasil', desc: 'Entregamos as camisetas pro seu evento em qualquer estado.' },
      ],
    },
    prova: {
      titulo: 'Eventos e times que já<br><span>vestem GTX</span>',
      descricao: 'Mais de 15 anos de tradição têxtil vestindo grupos, times e eventos em todo o Brasil.',
      citacao: '"Fizemos camisetas para o nosso evento corporativo e o resultado foi impressionante. A estampa ficou fiel à arte, o tecido é de qualidade e entregaram no prazo. Com certeza vamos repetir!"',
      autor: 'RB marketing digital',
      cargo: 'Cliente GTX — São Paulo, SP',
    },
    vitrine: {
      titulo: 'Camisetas para eventos, grupos<br><span>e times personalizadas</span>',
      itens: [
        { titulo: 'Camiseta para evento', descricao: 'Design exclusivo com a identidade visual do seu evento' },
        { titulo: 'Kit para grupo', descricao: 'Camisetas iguais para todos, com logo, nome e cores do grupo' },
        { titulo: 'Camiseta de time', descricao: 'Identidade completa pro seu time, com logo, cores e nome de cada jogador' },
        { titulo: 'Camiseta corporativa', descricao: 'Camiseta para eventos empresariais com a marca da empresa' },
      ],
      imagens: [{ url: '' }, { url: '' }, { url: '' }, { url: '' }],
    },
    simuladorCta: {
      titulo: 'Monte a camiseta do seu evento antes de produzir',
      descricao: 'Acesse o simulador 3D da GTX Sports. Escolha cores, adicione o logo do seu evento ou time e veja como vai ficar, sem sair de casa.',
    },
    faq: {
      titulo: 'Tudo sobre a camiseta do seu evento',
      descricao: 'As respostas que grupos, times e eventos esportivos buscam antes de fechar o pedido.',
      perguntas: [
        { pergunta: 'Qual é o pedido mínimo para camisetas de eventos ou times?', resposta: 'O pedido mínimo é de <strong>20 peças</strong>. Ideal para grupos, times esportivos, eventos corporativos e confraternizações.' },
        { pergunta: 'Quanto tempo leva para entregar?', resposta: 'O prazo médio é de <strong>15 a 25 dias úteis</strong> após a aprovação do layout, dependendo da quantidade e do estado de destino. Planeje com antecedência para garantir a camiseta pronta no dia do evento.' },
        { pergunta: 'Vocês entregam para todo o Brasil?', resposta: 'Sim! Entregamos para todos os estados brasileiros através das principais transportadoras.' },
        { pergunta: 'Como funciona a personalização da camiseta para eventos e times?', resposta: 'Nossa equipe cria o layout com o logo, cores e identidade visual do seu evento ou time. Você aprova <strong>100% do design antes</strong> da produção começar. Sem surpresas.' },
        { pergunta: 'As camisetas têm proteção UV?', resposta: 'Sim! Todos os nossos tecidos possuem <strong>proteção UV 50+</strong> integrada, ideal para eventos ao ar livre e atividades esportivas.' },
      ],
    },
    ctaFinal: { titulo: 'Vista seu evento,<br>grupo ou time do jeito certo.<br><span>Só na GTX Sports.</span>' },
    tecnologia: {
      imagemUrl: '/img/assets/camisetas-page/tech-camisetas.png',
      tag: 'Tecnologia + identidade',
      titulo: 'A camisa que <span>trabalha com você</span>',
      descricao: 'Nossas camisas personalizadas são desenvolvidas com tecido esportivo tecnológico de alta performance: o mesmo material usado por atletas profissionais, agora com a sua identidade visual.',
      features: [
        { icone: 'sun', titulo: 'Proteção UV 50+', descricao: 'Tecido com fator de proteção solar integrado. Essencial para quem trabalha ao sol: personal trainers, profissionais de saúde, corredores e mais.' },
        { icone: 'wind', titulo: 'Tecido respirável e leve', descricao: 'Tecnologia que favorece a circulação de ar e reduz o acúmulo de suor. Fundamental em cidades quentes.' },
        { icone: 'print', titulo: 'Impressão digital total', descricao: 'Estampa de alta definição em qualquer área do tecido, com cores vivas que não desbotam. Sua identidade visual preservada por muito mais tempo.' },
        { icone: 'bolt', titulo: 'Alta resistência ao uso contínuo', descricao: 'Suporta lavagens frequentes e uso intenso sem perder a forma ou a qualidade da estampa.' },
      ],
    },
    segmentoFit: {
      titulo: 'Perfeito para o <span>seu segmento</span>',
      subtitulo: 'Da academia à sala de aula, camisas que representam com qualidade e identidade.',
      tabs: [
        {
          chave: 'fitness',
          tabLabel: 'Fitness & Academias',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M3 9v6"/><path d="M21 9v6"/><path d="M6.5 9.5v5"/><path d="M17.5 9.5v5"/></svg>',
          panelTitle: 'Uniformes para academias e fitness',
          imagemUrl: '/img/assets/camisetas-page/tab-academias.png',
          features: [
            { titulo: 'Uniforme para personal trainers', descricao: 'Equipes com identidade visual única e tecido de alta performance.' },
            { titulo: 'Camisas com a marca da academia', descricao: 'Branding presente em cada treino dos seus alunos.' },
            { titulo: 'Tecido respirável para treinos intensos', descricao: 'Circulação de ar superior. Menos suor, mais foco no treino.' },
            { titulo: 'Crossfit, funcional e musculação', descricao: 'Grupos de treino com uniforme próprio e visual marcante.' },
            { titulo: 'Branding que fortalece sua marca', descricao: 'Cada treino vira uma vitrine para o seu negócio fitness.' },
          ],
        },
        {
          chave: 'corrida',
          tabLabel: 'Corrida & Eventos',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4" r="2"/><path d="M4 22l5-7 4 3-3 4"/><path d="M9 15l-3-4 4-4 5 4 3-2"/></svg>',
          panelTitle: 'Uniformes para corridas, grupos e eventos esportivos',
          imagemUrl: '/img/assets/camisetas-page/tab-grupo-canopus.png',
          features: [
            { titulo: 'Camisetas para corridas e maratonas', descricao: 'Identidade visual marcante para grupos de corrida e equipes amadoras.' },
            { titulo: 'Eventos esportivos personalizados', descricao: 'Camisas exclusivas para a sua corrida, tour ou desafio coletivo.' },
            { titulo: 'Proteção UV 50+ integrada', descricao: 'Tecido esportivo que protege contra o sol em treinos e provas ao ar livre.' },
            { titulo: 'Numeração e nomes individuais', descricao: 'Personalização única em cada peça, do corredor casual ao atleta competitivo.' },
            { titulo: 'Visibilidade com cores fortes', descricao: 'Sublimação total que destaca seu grupo na largada e na chegada.' },
          ],
        },
        {
          chave: 'saude',
          tabLabel: 'Saúde & Bem-Estar',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
          panelTitle: 'Uniformes para clínicas, consultórios e bem-estar',
          imagemUrl: '/img/assets/camisetas-page/tab-saude.png',
          features: [
            { titulo: 'Uniformes para clínicas e consultórios', descricao: 'Identidade profissional para médicos, enfermeiros e equipe de apoio.' },
            { titulo: 'Camisas com logo da clínica', descricao: 'Marca aplicada com fidelidade e durabilidade resistente a lavagens frequentes.' },
            { titulo: 'Tecido confortável para longas jornadas', descricao: 'Toque suave e respirabilidade essenciais em ambientes hospitalares.' },
            { titulo: 'Identificação por cor de equipe', descricao: 'Setores com cores próprias para fácil identificação visual.' },
            { titulo: 'Profissionalismo em cada atendimento', descricao: 'Uniforme alinhado transmite confiança ao paciente.' },
          ],
        },
        {
          chave: 'escolas',
          tabLabel: 'Escolas & Faculdades',
          tabIcon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>',
          panelTitle: 'Uniformes para escolas, atléticas e turmas',
          imagemUrl: '/img/assets/camisetas-page/tab-escolas.png',
          features: [
            { titulo: 'Uniformes escolares personalizados', descricao: 'Brasão e cores institucionais aplicados com qualidade duradoura.' },
            { titulo: 'Camisetas para atléticas universitárias', descricao: 'Time pronto para campeonatos, festas e eventos internos.' },
            { titulo: 'Identidade da turma ou formatura', descricao: 'Camisetas exclusivas para gincanas, festas e momentos especiais.' },
            { titulo: 'Resistência ao uso diário', descricao: 'Tecido pensado para durar todo o ano letivo sem desbotar.' },
            { titulo: 'A partir de 20 peças', descricao: 'Pedido mínimo acessível para turmas, atléticas e grupos escolares.' },
          ],
        },
      ],
    },
  },
];

/**
 * Popula a coleção `segmentos` com os dados iniciais.
 *
 * Por padrão é NÃO destrutivo: se já existir qualquer segmento, não faz nada.
 * Com `{ reset: true }` apaga todos os segmentos existentes e recria a partir de SEGMENT_DATA
 * (descarta edições feitas no admin).
 *
 * Não é chamado automaticamente (nem no `onInit`): precisa ser invocado manualmente.
 */
export async function seedSegmentos(
  payload: Payload,
  options: { reset?: boolean } = {},
): Promise<void> {
  const { reset = false } = options;

  const existing = await payload.find({
    collection: 'segmentos',
    limit: 100,
    depth: 0,
  });

  if (existing.totalDocs > 0) {
    if (!reset) {
      payload.logger.info(
        `⏭️  Segmentos já populada (${existing.totalDocs} documento(s)). Nada a fazer. Use --reset para apagar e recriar.`,
      );
      return;
    }

    payload.logger.warn(`♻️  --reset: apagando ${existing.totalDocs} segmento(s) existente(s)...`);
    for (const doc of existing.docs) {
      await payload.delete({ collection: 'segmentos', id: doc.id });
    }
  }

  payload.logger.info(`🌱 Populando coleção Segmentos com ${SEGMENT_DATA.length} segmentos...`);

  for (const seg of SEGMENT_DATA) {
    try {
      await payload.create({
        collection: 'segmentos',
        data: seg as never,
      });
      payload.logger.info(`  ✓ Criado: ${seg.nome} (${seg.slug})`);
    } catch (err) {
      payload.logger.error(`  ✗ Falha ao criar ${seg.slug}: ${err}`);
    }
  }

  payload.logger.info('🌱 Seed de Segmentos concluído.');
}
