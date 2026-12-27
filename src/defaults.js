// Conteúdo padrão do site (os mesmos textos do site original). Tudo aqui pode
// ser editado pelo painel /admin; o que for salvo lá substitui estes valores
// (merge profundo, ver mergeConfig).
//
// Marcadores de texto aceitos nos títulos:
//   *palavra*  → destaque em itálico
//   |          → quebra de linha

export const DEFAULT_CONFIG = {
  settings: {
    nome: 'Dra. Millena Curty',
    whatsapp: '5511927939934',
    whatsappMsg: 'Olá, gostaria de mais informações e agendar minha consulta.',
    instagram: 'dra.millenacurty',
    email: '',
    cro: '',
    cidade: 'São Paulo, SP',
    endereco: 'Rua Fidêncio Ramos, 100, 5º andar, Vila Olímpia',
    cep: '04551-010',
    horario: 'Com hora marcada',
    mapa: 'https://www.google.com/maps/search/?api=1&query=Rua+Fid%C3%AAncio+Ramos%2C+100%2C+Vila+Ol%C3%ADmpia%2C+S%C3%A3o+Paulo+-+SP%2C+04551-010',
    seoTitle: 'Harmonização Facial Natural em São Paulo | Dra. Millena Curty',
    seoDescription: 'Harmonização facial natural em São Paulo com a Dra. Millena Curty, na Vila Olímpia. Avaliação individual e resultados sem exageros. Agende pelo WhatsApp.',
    ogImage: '/img/capa.webp',
    pixelId: '',
    ga4Id: ''
  },

  hero: {
    eyebrow: 'Harmonização facial na Vila Olímpia, São Paulo',
    title: 'A beleza|da sua essência.',
    sub: 'Harmonização facial com técnica, cuidado e respeito à sua individualidade.',
    foto: '/img/capa.webp',
    video: '',
    frase: 'Ninguém percebe o procedimento. Todo mundo percebe você.',
    ctaPrimary: 'Agendar avaliação',
    ctaSecondary: 'Conheça a doutora',
    mostrarIndicadores: false,
    antes: '/img/antes1.webp',
    depois: '/img/depois1.webp',
    note: 'Arraste para comparar o antes e o depois.',
    trust: [
      { num: '+800', label: 'pacientes atendidas' },
      { num: '7 anos', label: 'dedicados à harmonização facial' },
      { num: '5,0', label: 'de nota nas avaliações' }
    ]
  },

  filosofia: {
    title: 'Beleza com identidade.|Cuidado com intenção.',
    lead: 'Uma harmonização facial bem feita não te transforma em outra pessoa. Apenas realça o que você já tem de mais bonito.',
    texto: 'Sou completamente apaixonada por transformar autoestima. Vai muito além de um procedimento estético: é sobre realizar sonhos, entender inseguranças, expectativas e histórias. E não tem nada melhor do que a gente se olhar no espelho e amar aquilo que vê.'
  },

  explorer: {
    title: 'Leitura facial',
    intro: 'Toque em uma região para entender como ela é avaliada. É um mapa de conversa, não uma previsão de resultado.',
    regioes: [
      { nome: 'Terço superior', texto: 'Testa, têmporas e sobrancelhas. Aqui a avaliação olha para linhas de expressão e para o quanto a região sustenta o olhar.', tratamentos: 'Toxina botulínica, bioestimulador de colágeno' },
      { nome: 'Região malar', texto: 'As maçãs do rosto refletem a luz e dão estrutura ao terço médio. Pequenas perdas de volume aqui mudam a leitura do rosto inteiro.', tratamentos: 'Preenchimento facial, bioestimulador de colágeno' },
      { nome: 'Lábios', texto: 'Contorno, volume e hidratação, sempre em proporção com o nariz, o queixo e o sorriso. Nada de lábio padrão.', tratamentos: 'Preenchimento labial' },
      { nome: 'Mento', texto: 'O queixo equilibra o perfil e o terço inferior. Uma projeção bem medida harmoniza nariz e lábios sem mexer neles.', tratamentos: 'Preenchimento facial' },
      { nome: 'Contorno mandibular', texto: 'A linha da mandíbula define o desenho do rosto de frente e de perfil. A avaliação considera estrutura óssea, pele e flacidez.', tratamentos: 'Preenchimento facial, bioestimulador de colágeno, Ulthera' }
    ]
  },

  ciencia: {
    title: 'Por dentro da pele',
    intro: 'Estética facial é anatomia antes de ser técnica. Três ideias que guiam cada avaliação.',
    camadas: 'O rosto é feito de camadas: pele, gordura, músculo e osso. Cada uma envelhece de um jeito, e cada tratamento atua em uma profundidade diferente.',
    colageno: 'O colágeno é a rede que dá firmeza à pele. Com o passar dos anos, o corpo produz menos, e a rede fica mais espaçada. Alguns tratamentos estimulam a própria pele a produzir de novo.',
    avaliacao: 'Nenhum plano começa pela agulha. Começa por escutar o que você quer, analisar o rosto inteiro e só então decidir, junto com você.'
  },

  espaco: {
    title: 'Clínica na|Vila Olímpia.',
    texto: 'Atendimento com hora marcada, em um espaço pensado para você se sentir em casa: tempo para conversar, escutar o que você deseja e planejar com calma.',
    itens: ['Rua Fidêncio Ramos, 100, 5º andar', 'Vila Olímpia, São Paulo, SP', 'CEP 04551-010'],
    fotos: [{ src: '/img/clinica.webp' }]
  },

  millena: {
    eyebrow: 'Quem cuida de você',
    foto: '/img/millena.webp',
    badge: 'Cirurgiã-dentista',
    title: 'Dra. Millena Curty',
    resumo: 'Harmonização facial com naturalidade, elegância e respeito à beleza de cada paciente.',
    bio1: 'Sou completamente apaixonada por transformar autoestima. Sempre falo que vai muito além de um procedimento estético: é sobre realizar sonhos, entender inseguranças, expectativas e histórias.',
    bio2: 'Acredito que uma harmonização facial bem feita não te transforma em outra pessoa, apenas realça o que você já tem de mais bonito. Esse é o meu propósito: naturalidade, sempre respeitando a beleza e a individualidade de cada paciente.',
    credentials: [
      'Especialista em Harmonização Orofacial',
      '7 anos de atuação em harmonização facial',
      '+800 pacientes atendidas'
    ],
    cta: 'Conheça a doutora'
  },

  metodo: {
    nome: 'Método Essência',
    frase: 'Antes de pensar em agulhas, a Dra. Millena olha para quem você é.',
    texto: 'Cada plano nasce de quatro princípios que guiam todas as decisões, da primeira conversa ao retorno.',
    pilares: [
      { titulo: 'Leitura facial', texto: 'Análise das proporções, da estrutura e de como o seu rosto se move quando você fala e sorri.' },
      { titulo: 'Sutileza', texto: 'Doses e volumes na medida certa. O objetivo é que notem você, não o procedimento.' },
      { titulo: 'Identidade', texto: 'O plano respeita os traços que fazem de você quem você é. Nada de rosto padrão.' },
      { titulo: 'Cuidado contínuo', texto: 'Retorno e acompanhamento para ajustar e manter o resultado ao longo do tempo.' }
    ]
  },

  agenda: {
    ativo: true,
    dias: 'seg, ter, qua, qui, sex, sab',
    inicio: '09:00',
    fim: '18:00',
    duracao: 60,
    antecedenciaHoras: 12,
    diasFuturos: 21,
    bloqueios: ''
  },

  galeria: {
    eyebrow: 'Resultados',
    ativo: true,
    title: 'Resultados que valorizam|sua essência.',
    intro: 'Realçar a sua beleza sem te transformar em outra pessoa, sem exageros, com naturalidade. Arraste a linha sobre a foto para comparar.',
    disclaimer: 'Resultados variam de pessoa para pessoa e dependem de avaliação individual.',
    cta: 'Quero conversar sobre o meu caso',
    items: [
      { before: '/img/caso1-antes.webp', after: '/img/caso1-depois.webp', titulo: '', categoria: '' },
      { before: '/img/caso2-antes.webp', after: '/img/caso2-depois.webp', titulo: '', categoria: '' },
      { before: '/img/caso3-antes.webp', after: '/img/caso3-depois.webp', titulo: '', categoria: '' },
      { before: '/img/caso4-antes.webp', after: '/img/caso4-depois.webp', titulo: '', categoria: '' },
      { before: '/img/caso5-antes.webp', after: '/img/caso5-depois.webp', titulo: '', categoria: '' },
      { before: '/img/caso6-antes.webp', after: '/img/caso6-depois.webp', titulo: '', categoria: '' }
    ]
  },

  procedimentos: {
    eyebrow: 'Procedimentos',
    title: 'Procedimentos',
    destaqueTitulo: 'Cuidados que respeitam|o seu desenho.',
    intro: 'Cada tratamento é uma ferramenta, não um pacote. A avaliação decide quais fazem sentido para você, e quais não fazem.',
    cta: 'Tirar dúvidas no WhatsApp',
    items: [
      { title: 'Full Face', desc: 'Plano integrado com múltiplas técnicas conversando entre si. Reestruturação facial completa com resultado natural e duradouro.', icon: '', foto: '', destaque: true },
      { title: 'Rinomodelação', desc: 'Correção sutil do contorno nasal sem cirurgia. Preenchimento estratégico que harmoniza o perfil respeitando sua identidade.', icon: '', foto: '', destaque: true },
      { title: 'Preenchimento Labial', desc: 'Lábios em proporção com o resto do rosto. Volume sob medida. Nada de "lábio de novela".', icon: '', foto: '', destaque: true },
      { title: 'Bioestimulador de Colágeno', desc: 'Reativa o colágeno que a sua pele produz cada vez menos. Firmeza que aparece devagar e dura anos.', icon: '', foto: '', destaque: false },
      { title: 'Ulthera', desc: 'Ultrassom microfocado que estimula colágeno em camadas profundas. Lifting sem cirurgia, sem downtime.', icon: '', foto: '', destaque: false }
    ]
  },

  depoimentos: {
    eyebrow: 'Depoimentos',
    ativo: true,
    title: 'O que dizem as pacientes',
    cta: 'Quero minha história',
    items: [
      { imagem: '/img/depoimento1.webp', origem: 'WhatsApp', texto: '', nome: '', role: '' },
      { imagem: '/img/depoimento2.webp', origem: 'Google', texto: '', nome: '', role: '' },
      { imagem: '/img/depoimento3.webp', origem: 'WhatsApp', texto: '', nome: '', role: '' },
      { imagem: '/img/depoimento4.webp', origem: 'Google', texto: '', nome: '', role: '' },
      { imagem: '/img/depoimento5.webp', origem: 'WhatsApp', texto: '', nome: '', role: '' },
      { imagem: '/img/depoimento6.webp', origem: 'Instagram', texto: '', nome: '', role: '' }
    ]
  },

  processo: {
    eyebrow: 'Como funciona',
    title: 'Do primeiro olá ao resultado.',
    steps: [
      { title: 'Conversa', desc: 'Você chama no WhatsApp e encontramos o melhor horário para a sua avaliação.' },
      { title: 'Avaliação', desc: 'Conversamos sobre o que te incomoda, o que você deseja e o que é indicado para o seu rosto. Não existe protocolo igual para todas.' },
      { title: 'Procedimento', desc: 'Feito com anestesia, no ritmo que o seu rosto pede, e pode ser planejado por etapas.' },
      { title: 'Acompanhamento', desc: 'Acompanho a sua evolução e, quando indicado, agendamos um retorno para avaliar o resultado.' }
    ]
  },

  faq: {
    eyebrow: 'Dúvidas frequentes',
    title: 'Suas dúvidas, com carinho.',
    items: [
      { q: 'Tenho medo de ficar artificial. Como funciona a avaliação?', a: 'Esse é um cuidado muito importante para mim. Na consulta, conversamos sobre o que te incomoda, o que você deseja melhorar e o que realmente é indicado para o seu rosto. Não existe um protocolo igual para todas as pessoas.' },
      { q: 'Preciso fazer todos os procedimentos de uma vez?', a: 'Não. O planejamento pode ser realizado por etapas, conforme a avaliação, suas necessidades e as indicações clínicas.' },
      { q: 'Quanto tempo dura o resultado?', a: 'Depende do procedimento, do produto utilizado e das características de cada pessoa. Durante a consulta, explico as expectativas realistas, a duração estimada e os cuidados necessários.' },
      { q: 'Tenho medo de sentir dor. Os procedimentos doem?', a: 'Os procedimentos são realizados com anestesia, para minimizar qualquer desconforto.' },
      { q: 'Posso voltar à minha rotina logo depois?', a: 'Na maioria dos casos, sim. Alguns procedimentos podem causar leve inchaço, vermelhidão ou pequenos hematomas nos primeiros dias, que costumam ser passageiros. Você recebe todas as orientações para conciliar o tratamento com a sua agenda.' },
      { q: 'Quais cuidados devo ter após o procedimento?', a: 'Os cuidados variam conforme o procedimento realizado. Ao final do atendimento, você recebe orientações personalizadas, como evitar atividade física intensa, exposição ao sol ou calor excessivo por um período, para garantir a melhor recuperação e resultado.' },
      { q: 'Existe alguma contraindicação?', a: 'Sim. Algumas condições de saúde, uso de determinados medicamentos, gestação e amamentação podem contraindicar certos procedimentos. Por isso, a avaliação completa do seu histórico é feita antes de qualquer indicação.' },
      { q: 'Tenho acompanhamento depois do procedimento?', a: 'Sim. Acompanho a sua evolução após o atendimento e fico à disposição para tirar dúvidas. Quando indicado, agendamos um retorno para avaliar o resultado e fazer eventuais ajustes.' },
      { q: 'Onde fica a clínica e como faço para agendar?', a: 'A clínica fica na Rua Fidêncio Ramos, 100, 5º andar, Vila Olímpia, São Paulo. Para agendar, fale com a equipe pelo WhatsApp: você recebe as informações de disponibilidade e as orientações para confirmar sua consulta.' }
    ]
  },

  form: {
    eyebrow: 'Agendamento',
    title: 'Sua avaliação começa|por uma conversa.',
    desc: 'Conte o que você deseja. A Dra. Millena avalia o seu rosto e indica, com honestidade, o que faz sentido para você.',
    cta: 'Agendar pelo WhatsApp',
    waTitle: 'Falar no WhatsApp',
    waSub: 'resposta em até 1 hora',
    formTitle: 'Reserve sua avaliação',
    formSub: 'Seus dados ficam só com a nossa equipe.',
    submit: 'Quero conversar com a Millena',
    legal: 'Ao enviar, você concorda em receber contato pelo WhatsApp. Seus dados são confidenciais.'
  },

  footer: {
    tag: 'Harmonização facial e estética avançada. Cirurgiã-dentista especialista em Harmonização Orofacial.'
  }
};

// O que ainda é demonstrativo: o painel marca como "Exemplo" e o site não
// publica como fato enquanto não for substituído pelo conteúdo real.
export const DEMO = {
  millena: { credentials: structuredClone(DEFAULT_CONFIG.millena.credentials) },
  hero: { trust: structuredClone(DEFAULT_CONFIG.hero.trust) }
};

function isPlainObject(v) {
  return v && typeof v === 'object' && !Array.isArray(v);
}

// Merge profundo: objetos se misturam, arrays e valores simples são substituídos.
export function mergeConfig(base, override) {
  if (!isPlainObject(override)) return structuredClone(base);
  const out = structuredClone(base);
  for (const [k, v] of Object.entries(override)) {
    if (isPlainObject(v) && isPlainObject(out[k])) out[k] = mergeConfig(out[k], v);
    else if (v !== undefined && v !== null) out[k] = v;
  }
  return out;
}
