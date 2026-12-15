// Catálogo de produtos legalizados TerraVerde Botânica
window.TERRAVERDE_CATEGORIES = [
  'Todos',
  'Flores Legalizadas',
  'Óleos & Extratos',
  'Tópicos & Bálsamos',
  'Comestíveis',
];

window.TERRAVERDE_PRODUCTS = [
  {
    id: 'flor-reserva-mata',
    slug: 'flor-reserva-da-mata',
    name: 'Flor de Cannabis Legalizada — Reserva da Mata',
    shortName: 'Flor Reserva da Mata',
    category: 'Flores Legalizadas',
    badge: 'Flor In Natura · Mais Vendida',
    featured: true,
    price: 189.9,
    originalPrice: 219.9,
    image: 'images/flor-reserva.jpg',
    gallery: ['images/flor-reserva.jpg', 'images/hero-banner.jpg'],
    cannabinoids: {
      cbd: '18,4%',
      thc: '< 0,3%',
      cbg: '1,2%',
    },
    profile: 'Equilíbrio & Relaxamento · Híbrida CBD',
    origin: 'Cultivo Indoor Orgânico — Certificado COA',
    batch: 'Lote #TV-2026-041',
    terpenes: ['Mirceno', 'Beta-Cariofileno', 'Alfa-Pineno'],
    aroma: 'Pinho fresco, terra úmida e notas sutis de especiarias amadeiradas.',
    shortDescription:
      'Flores de cannabis ricas em CBD cultivadas em ambiente controlado, curadas lentamente em vidro âmbar e dentro dos limites legais vigentes.',
    description:
      'A Flor Reserva da Mata representa o padrão ouro da botânica legalizada. Colhida manualmente no pico de maturação dos tricomas e submetida a 28 dias de cura artesanal em atmosfera controlada, preserva integralmente o perfil natural de terpenos e canabinoides. Livre de agrotóxicos, metais pesados e solventes, cada lote acompanha certificado laboratorial independente (COA) atestando conformidade legal (THC abaixo de 0,3%).',
    usage:
      'Destinada a uso botânico, aromaterapia ou vaporização conforme orientação profissional e regulamentação vigente. Armazenar no frasco âmbar original em local fresco e ao abrigo da luz.',
    variants: [
      { label: '5g (Frasco Âmbar)', weight: '5g', price: 189.9 },
      { label: '10g (Reserva)', weight: '10g', price: 349.9 },
      { label: '20g (Família)', weight: '20g', price: 649.9 },
    ],
  },
  {
    id: 'flor-brisa-campo',
    slug: 'flor-brisa-do-campo',
    name: 'Flor de Cannabis Legalizada — Brisa do Campo',
    shortName: 'Flor Brisa do Campo',
    category: 'Flores Legalizadas',
    badge: 'Flor In Natura · Diurna',
    featured: true,
    price: 169.9,
    originalPrice: null,
    image: 'images/flor-campo.jpg',
    gallery: ['images/flor-campo.jpg', 'images/flor-reserva.jpg'],
    cannabinoids: {
      cbd: '15,2%',
      thc: '< 0,2%',
      cbg: '1,8%',
    },
    profile: 'Foco & Clareza · Sativa CBD',
    origin: 'Estufa Solar Regenerativa — Certificado COA',
    batch: 'Lote #TV-2026-038',
    terpenes: ['Limoneno', 'Terpinoleno', 'Pineno'],
    aroma: 'Cítrico herbal, capim-limão e notas florais suaves.',
    shortDescription:
      'Botões densos e aromáticos de predominância sativa rica em CBD e CBG, ideais para o bem-estar diurno sem efeito psicoativo.',
    description:
      'Cultivada sob luz solar filtrada em solo vivo orgânico, a Flor Brisa do Campo oferece um buquê vibrante de limoneno e terpinoleno. Sua combinação equilibrada de 15,2% de CBD e 1,8% de CBG promove serenidade e clareza mental ao longo do dia, mantendo o THC rigorosamente abaixo de 0,2% conforme exigência regulatória.',
    usage:
      'Recomendada para rotinas diurnas e práticas de foco ou relaxamento leve, respeitando a prescrição ou finalidade legal autorizada.',
    variants: [
      { label: '5g (Frasco Âmbar)', weight: '5g', price: 169.9 },
      { label: '10g (Reserva)', weight: '10g', price: 319.9 },
      { label: '20g (Família)', weight: '20g', price: 589.9 },
    ],
  },
  {
    id: 'flor-raiz-noturna',
    slug: 'flor-raiz-noturna',
    name: 'Flor de Cannabis Legalizada — Raiz Noturna',
    shortName: 'Flor Raiz Noturna',
    category: 'Flores Legalizadas',
    badge: 'Flor In Natura · Alta Concentração',
    featured: false,
    price: 199.9,
    originalPrice: 229.9,
    image: 'images/flor-reserva.jpg',
    gallery: ['images/flor-reserva.jpg', 'images/flor-campo.jpg'],
    cannabinoids: {
      cbd: '20,1%',
      thc: '< 0,3%',
      cbg: '0,9%',
    },
    profile: 'Descanso Profundo · Indica CBD',
    origin: 'Cultivo Indoor Orgânico — Certificado COA',
    batch: 'Lote #TV-2026-044',
    terpenes: ['Linalol', 'Mirceno', 'Humuleno'],
    aroma: 'Lavanda silvestre, cacau amargo e madeira nobre.',
    shortDescription:
      'Seleção botânica de alta concentração de CBD (20,1%) e terpenos calmantes, pensada para o desacelerar noturno.',
    description:
      'A Raiz Noturna possui flores compactas ricas em tricomas leitosos e aroma envolvente de linalol e madeira nobre. Desenvolvida para oferecer conforto físico e relaxamento ao final do dia, passa por tripla inspeção de qualidade e análise cromatográfica completa.',
    usage:
      'Uso preferencial no período noturno. Conservar bem vedada para preservar o perfil de terpenos voláteis.',
    variants: [
      { label: '5g (Frasco Âmbar)', weight: '5g', price: 199.9 },
      { label: '10g (Reserva)', weight: '10g', price: 369.9 },
      { label: '20g (Família)', weight: '20g', price: 689.9 },
    ],
  },
  {
    id: 'oleo-full-spectrum-1500',
    slug: 'oleo-full-spectrum-1500',
    name: 'Óleo Full Spectrum Botânico — 1500mg',
    shortName: 'Óleo Full Spectrum 1500mg',
    category: 'Óleos & Extratos',
    badge: 'Extrato Integral · CO2 Supercrítico',
    featured: true,
    price: 279.9,
    originalPrice: 310.0,
    image: 'images/oleo-cbd.jpg',
    gallery: ['images/oleo-cbd.jpg', 'images/hero-banner.jpg'],
    cannabinoids: {
      cbd: '50mg/ml',
      thc: '< 0,2%',
      cbg: '2mg/ml',
    },
    profile: 'Efeito Comitiva Completo · Sublingual',
    origin: 'Extração CO2 Supercrítico — Grau Farmacêutico',
    batch: 'Lote #TV-2026-029',
    terpenes: ['Mirceno', 'Cariofileno', 'Limoneno'],
    aroma: 'Herbal puro em base de óleo TCM de coco orgânico.',
    shortDescription:
      'Extrato de espectro completo em conta-gotas graduado, preservando canabinoides menores e terpenos originais da planta.',
    description:
      'Extraído por CO2 supercrítico sem solventes químicos, nosso Óleo Full Spectrum combina alta biodisponibilidade com dosagem precisa via pipeta milimetrada. Formulado em óleo TCM orgânico prensado a frio para absorção estável e sabor suave.',
    usage:
      'Agitar antes de usar. Administrar conforme orientação de profissional habilitado usando a escala graduada do conta-gotas.',
    variants: [
      { label: '30ml (1500mg CBD)', weight: '30ml · 1500mg', price: 279.9 },
      { label: '30ml (3000mg CBD)', weight: '30ml · 3000mg', price: 489.9 },
    ],
  },
  {
    id: 'oleo-cbd-isolado-1000',
    slug: 'oleo-cbd-isolado-1000',
    name: 'Óleo CBD Isolado Pureza Clínica — 1000mg',
    shortName: 'Óleo CBD Isolado 1000mg',
    category: 'Óleos & Extratos',
    badge: '0,0% THC · Sabor Neutro',
    featured: false,
    price: 229.9,
    originalPrice: null,
    image: 'images/oleo-cbd.jpg',
    gallery: ['images/oleo-cbd.jpg'],
    cannabinoids: {
      cbd: '33,3mg/ml',
      thc: '0,0% (Livre)',
      cbg: '0,0%',
    },
    profile: 'Pureza Isolada · Zero THC',
    origin: 'Extração Purificada — Laudo Zero THC',
    batch: 'Lote #TV-2026-033',
    terpenes: ['Formulação Neutra Sem Terpenos'],
    aroma: 'Neutro e leve, ideal para paladares sensíveis.',
    shortDescription:
      'Canabidiol purificado a 99,8% em veículo TCM orgânico, totalmente isento de THC e com sabor neutro.',
    description:
      'Ideal para quem busca os benefícios do canabidiol com garantia absoluta de 0,0% de THC. Passa por cristalização e filtragem múltipla, mantendo pureza farmacêutica e estabilidade de prateleira comprovada em laboratório.',
    usage:
      'Uso sublingual diário com dosador graduado, seguindo recomendação individual.',
    variants: [
      { label: '30ml (1000mg CBD)', weight: '30ml · 1000mg', price: 229.9 },
      { label: '60ml (2000mg CBD)', weight: '60ml · 2000mg', price: 419.9 },
    ],
  },
  {
    id: 'balsamo-topico-calmante',
    slug: 'balsamo-topico-calmante',
    name: 'Bálsamo Tópico Calmante — CBD & Arnica',
    shortName: 'Bálsamo Tópico Calmante',
    category: 'Tópicos & Bálsamos',
    badge: 'Uso Tópico · Recuperação Muscular',
    featured: true,
    price: 159.9,
    originalPrice: null,
    image: 'images/balsamo-topico.jpg',
    gallery: ['images/balsamo-topico.jpg'],
    cannabinoids: {
      cbd: '600mg / pote',
      thc: '< 0,1%',
      cbg: '30mg / pote',
    },
    profile: 'Alívio Localizado · Hidratação Profunda',
    origin: 'Fórmula Botânica Vegana — Testado Dermatologicamente',
    batch: 'Lote #TV-2026-019',
    terpenes: ['Eucaliptol', 'Alfa-Pineno', 'Cariofileno'],
    aroma: 'Alecrim, arnica silvestre e manteiga de karité.',
    shortDescription:
      'Pomada botânica concentrada com 600mg de CBD, arnica montana e óleos essenciais para massagem e conforto localizado.',
    description:
      'Desenvolvido para aplicação direta em articulações, ombros e áreas de tensão muscular, o Bálsamo Tópico Calmante une extrato legalizado de cannabis à arnica montana, óleo de copaíba e manteiga de karité orgânica. Textura aveludada de rápida absorção sem deixar resíduos gordurosos.',
    usage:
      'Aplicar pequena quantidade sobre a pele limpa e massagear suavemente até completa absorção, até 3 vezes ao dia.',
    variants: [
      { label: '50g (600mg CBD)', weight: '50g', price: 159.9 },
      { label: '100g (1200mg CBD)', weight: '100g', price: 279.9 },
    ],
  },
  {
    id: 'gomas-botanicas-equilibrio',
    slug: 'gomas-botanicas-equilibrio',
    name: 'Gomas Botânicas Equilíbrio — CBD & Camomila',
    shortName: 'Gomas Botânicas CBD',
    category: 'Comestíveis',
    badge: 'Vegano · Dose Precisa 25mg',
    featured: true,
    price: 199.0,
    originalPrice: 220.0,
    image: 'images/gomas-botanicas.jpg',
    gallery: ['images/gomas-botanicas.jpg'],
    cannabinoids: {
      cbd: '25mg / goma',
      thc: '0,0%',
      cbg: '2mg / goma',
    },
    profile: 'Praticidade Diária · Sem Açúcar Refinado',
    origin: 'Pectina Vegetal & Extratos Naturais',
    batch: 'Lote #TV-2026-052',
    terpenes: ['Linalol', 'Bisabolol'],
    aroma: 'Maçã verde, camomila e toque herbal suave.',
    shortDescription:
      'Pastilhas de pectina vegetal com dose exata de 25mg de CBD por unidade, combinadas com extrato natural de camomila.',
    description:
      'Pensadas para quem prefere praticidade e dosagem uniforme fora de casa, nossas Gomas Botânicas são feitas com pectina cítrica 100% vegana, adoçadas naturalmente e infusionadas com CBD purificado e camomila. Cada unidade passa por teste de homogeneidade.',
    usage:
      'Consumir 1 unidade ao dia ou conforme orientação. Manter o frasco fechado em local fresco.',
    variants: [
      { label: 'Frasco 30 unidades (750mg)', weight: '30 un', price: 199.0 },
      { label: 'Frasco 60 unidades (1500mg)', weight: '60 un', price: 359.0 },
    ],
  },
  {
    id: 'kit-descoberta-botanico',
    slug: 'kit-descoberta-flores-e-oleo',
    name: 'Kit Descoberta — Flor Legalizada 5g + Óleo 30ml',
    shortName: 'Kit Flor + Óleo Botânico',
    category: 'Flores Legalizadas',
    badge: 'Kit Completo · Economia de 12%',
    featured: false,
    price: 429.9,
    originalPrice: 469.8,
    image: 'images/hero-banner.jpg',
    gallery: ['images/hero-banner.jpg', 'images/flor-reserva.jpg', 'images/oleo-cbd.jpg'],
    cannabinoids: {
      cbd: '18,4% Flor + 1500mg Óleo',
      thc: '< 0,3%',
      cbg: 'Full Spectrum',
    },
    profile: 'Experiência Botânica Completa',
    origin: 'Cultivo & Extração Certificados — Duplo COA',
    batch: 'Lote #TV-2026-K08',
    terpenes: ['Mirceno', 'Pineno', 'Limoneno'],
    aroma: 'Notas terrosas, cítricas e amadeiradas.',
    shortDescription:
      'Combinação exclusiva da Flor de Cannabis Legalizada Reserva da Mata (5g) com o Óleo Full Spectrum 1500mg (30ml).',
    description:
      'Nosso kit introdutório reúne dois dos produtos mais procurados da TerraVerde em embalagem presenteável de madeira e vidro âmbar. Permite explorar tanto o aroma integral da flor in natura quanto a regularidade do extrato sublingual em gotas, com ambos os laudos laboratoriais inclusos.',
    usage:
      'Seguir as orientações individuais de cada item constante no guia botânico impresso que acompanha a caixa.',
    variants: [
      { label: 'Kit Padrão (5g Flor + 30ml Óleo)', weight: 'Kit Completo', price: 429.9 },
    ],
  },
];

window.formatBRL = function formatBRL(value) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
};

window.escapeHtml = function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

window.createProductCardHTML = function createProductCardHTML(product) {
  const defaultVariant = product.variants[0];
  const detailUrl = `produto.html?slug=${encodeURIComponent(product.slug)}`;
  const oldPriceHTML = product.originalPrice
    ? `<span class="price-old">${window.formatBRL(product.originalPrice)}</span>`
    : '';

  return `
    <article class="product-card">
      <a href="${detailUrl}" class="product-media">
        <img src="${window.escapeHtml(product.image)}" alt="${window.escapeHtml(product.name)}" loading="lazy" />
        <span class="product-badge">${window.escapeHtml(product.badge)}</span>
      </a>
      <div class="product-body">
        <span class="product-cat">${window.escapeHtml(product.category)}</span>
        <a href="${detailUrl}">
          <h3 class="product-title">${window.escapeHtml(product.name)}</h3>
        </a>
        <span class="product-potency">
          CBD ${window.escapeHtml(product.cannabinoids.cbd)} · THC ${window.escapeHtml(product.cannabinoids.thc)}
        </span>
        <p class="product-excerpt">${window.escapeHtml(product.shortDescription)}</p>
        <div class="product-footer">
          <div class="price-block">
            ${oldPriceHTML}
            <span class="price-current">${window.formatBRL(defaultVariant.price)}</span>
            <span class="price-note">${window.escapeHtml(defaultVariant.weight)}</span>
          </div>
          <div class="product-card-actions">
            <a
              href="${detailUrl}"
              class="icon-view-btn"
              aria-label="Ver detalhes de ${window.escapeHtml(product.shortName)}"
              title="Ver detalhes"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </a>
            <button
              type="button"
              class="icon-add-btn"
              data-quick-add="${window.escapeHtml(product.id)}"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                <path d="M3 6h18"></path>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span>Adicionar</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
};
