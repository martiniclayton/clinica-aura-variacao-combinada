import { TREATMENT_DATA, type TreatmentCategory } from "@/config/clinica";

export type { TreatmentCategory } from "@/config/clinica";

export const PROCEDURES_STRIP = [
  "Bioestimuladores de Colágeno",
  "Harmonização Sutil",
  "Toxina Botulínica",
  "Bioestimulação Corporal",
  "Ultrassom Microfocado",
  "Revitalização e Drenagem",
] as const;

export const TREATMENTS = TREATMENT_DATA;

export const CATEGORY_LABEL: Record<TreatmentCategory, string> = {
  facial: "Facial",
  corporal: "Corporal",
};

export const STEPS = [
  {
    title: "Avaliação individualizada",
    description:
      "Escuta atenta dos seus objetivos, análise clínica detalhada e indicação transparente do que realmente faz sentido para o seu momento.",
  },
  {
    title: "Plano personalizado",
    description:
      "Definição de um protocolo sob medida, com etapas, prazos e cuidados prévios explicados de forma simples e objetiva.",
  },
  {
    title: "Execução com acompanhamento",
    description:
      "Procedimento realizado em ambiente tranquilo e seguro, com suporte próximo e revisões programadas no pós-atendimento.",
  },
] as const;

export const DIFFERENTIALS = [
  "Avaliação individualizada antes de indicar qualquer protocolo.",
  "Atendimento com hora marcada, tempo dedicado e ambiente privativo.",
  "Orientações claras sobre indicações, etapas e cuidados prévios.",
  "Acompanhamento próximo e revisões programadas no pós-procedimento.",
] as const;

export const FAQS = [
  {
    question: "Como funciona a avaliação individualizada?",
    answer:
      "Começamos ouvindo seus objetivos sem pressa, avaliamos a qualidade da pele e as expressões em movimento e indicamos com transparência apenas os cuidados que realmente fazem sentido para o seu momento.",
  },
  {
    question: "Como posso agendar minha consulta?",
    answer:
      "O agendamento é feito com hora marcada pelo botão de avaliação ou pelo nosso canal de atendimento. Após escolher o melhor horário, enviamos a confirmação e todas as orientações prévias.",
  },
  {
    question: "Quais são os horários de atendimento?",
    answer:
      "Atendemos de segunda a sexta-feira, das 9h às 19h, e aos sábados, das 9h às 13h. Todos os horários são reservados individualmente para evitar espera e garantir atenção dedicada.",
  },
  {
    question: "Como são definidos os protocolos e valores?",
    answer:
      "Como cada protocolo depende da análise clínica e das necessidades específicas de cada paciente, o plano de tratamento completo, os prazos e os valores são apresentados de forma clara durante a avaliação.",
  },
  {
    question: "Quanto tempo dura a sessão e preciso de afastamento?",
    answer:
      "A maior parte dos procedimentos dura entre 30 e 60 minutos e permite retorno breve às atividades habituais, seguindo cuidados simples entregues por escrito ao final do atendimento.",
  },
  {
    question: "Como funciona o acompanhamento após a sessão?",
    answer:
      "Após o procedimento, nossa equipe permanece disponível para tirar dúvidas e agendamos uma consulta de revisão para acompanhar a resposta da pele e cada detalhe da recuperação.",
  },
] as const;

export const TESTIMONIALS = {
  featured: {
    name: "Camila Rezende",
    treatment: "Bioestimuladores e toxina botulínica",
    tag: "Avaliação e Protocolo Facial",
    date: "há 2 semanas",
    quote:
      "Na minha primeira consulta, eu ainda tinha receio de ficar com o rosto marcado ou artificial. A Dra. Helena analisou minhas expressões em movimento, explicou o porquê de cada etapa do protocolo e até descartou procedimentos que eu achava que precisava. O processo todo durou cerca de quarenta minutos, com muita calma, e semanas depois o resultado apareceu de forma tão gradual que parecia apenas uma pele bem descansada.",
  },
  // TROCAR: o tratamento de cada paciente abaixo é um exemplo.
  others: [
    {
      name: "Mariana Teixeira",
      treatment: "Ultrassom Microfocado",
      tag: "Ultrassom Microfocado",
      date: "há 1 mês",
      quote:
        "O acompanhamento nos dias seguintes foi o que mais me deu tranquilidade. Recebi as orientações por escrito logo ao sair e, na revisão de quinze dias, cada detalhe da recuperação foi conferido com atenção.",
    },
    {
      name: "Beatriz Moura",
      treatment: "Harmonização Sutil",
      tag: "Harmonização Sutil",
      date: "há 3 semanas",
      quote:
        "Fui atendida exatamente no horário marcado, sem sala de espera cheia. O ambiente silencioso e a escuta atenta da equipe tornaram a consulta leve do início ao fim.",
    },
  ],
} as const;

// Esteira "Resultados reais": cada foto leva o nome do procedimento.
// TROCAR: fotos ilustrativas. Use fotos reais de resultados da clínica.
export const RESULTS_GALLERY = [
  {
    src: "/media/galeria-1.jpg",
    caption: "Harmonização Sutil",
    alt: "Avaliação clínica facial individualizada em consultório",
  },
  {
    src: "/media/galeria-2.jpg",
    caption: "Bioestimuladores de Colágeno",
    alt: "Preparo e hidratação da pele antes do protocolo",
  },
  {
    src: "/media/galeria-3.jpg",
    caption: "Ultrassom Microfocado",
    alt: "Equipamento de ultrassom microfocado preparado para atendimento",
  },
  {
    src: "/media/galeria-4.jpg",
    caption: "Revitalização e Drenagem",
    alt: "Sessão de drenagem facial e cuidado pós-procedimento",
  },
  {
    src: "/media/tratamento-bioestimuladores-colageno.jpg",
    caption: "Bioestimuladores de Colágeno",
    alt: "Médica marcando pontos de aplicação no rosto de uma paciente",
  },
  {
    src: "/media/tratamento-harmonizacao-sutil.jpg",
    caption: "Harmonização Sutil",
    alt: "Médica avaliando o contorno do rosto de uma paciente",
  },
  {
    src: "/media/tratamento-toxina-botulinica.jpg",
    caption: "Toxina Botulínica",
    alt: "Avaliação das linhas de expressão na testa de uma paciente",
  },
  {
    src: "/media/tratamento-bioestimulacao-corporal.jpg",
    caption: "Bioestimulação Corporal",
    alt: "Profissional avaliando a pele do braço de uma paciente",
  },
  {
    src: "/media/tratamento-ultrassom-microfocado.jpg",
    caption: "Ultrassom Microfocado",
    alt: "Equipamento de ultrassom microfocado ao lado da maca",
  },
  {
    src: "/media/tratamento-revitalizacao-drenagem.jpg",
    caption: "Revitalização e Drenagem",
    alt: "Mãos preparando ativos para a sessão de drenagem",
  },
] as const;

// ---------------------------------------------------------------------------
// TROCAR: formação, especializações, anos de experiência e números são
// EXEMPLOS para o modelo. Substitua pelos dados reais da médica responsável.
// ---------------------------------------------------------------------------
export const DOCTOR = {
  name: "Dra. Helena Vasconcelos",
  specialty: "Medicina Estética e Dermatologia",
  registration: "CRM-SP 184.920 · RQE 92.410",
  photo: "/media/dra-helena-consultorio.jpg",
  bio: "Há mais de 13 anos dedicada à medicina estética, a Dra. Helena conduz pessoalmente cada avaliação e cada procedimento da clínica. Seu trabalho une olhar clínico, técnica atualizada e uma escuta sem pressa, para indicar apenas o que faz sentido para você.",
  stats: [
    { value: "13+", label: "anos de experiência" },
    { value: "5.000+", label: "procedimentos realizados" },
  ],
  credentials: [
    "Graduação em Medicina pela Universidade de São Paulo (USP)",
    "Residência médica em Dermatologia",
    "Pós-graduação em Medicina Estética",
    "Pós-graduação em Cosmiatria e Laser",
    "Especialização em bioestimuladores de colágeno e harmonização facial",
    "Membro titular da Sociedade Brasileira de Dermatologia (SBD)",
  ],
} as const;

// ---------------------------------------------------------------------------
// TROCAR: fotos TEMPORÁRIAS de banco de imagens (Unsplash). Substitua pelas
// fotos reais do espaço da clínica, mantendo os arquivos em public/media.
// ---------------------------------------------------------------------------
export const CLINIC_PHOTOS = [
  {
    src: "/media/espaco-recepcao.jpg",
    caption: "Recepção",
    alt: "Recepção ampla e clara, com poltronas e um jardim interno",
  },
  {
    src: "/media/espaco-entrada.jpg",
    caption: "Entrada",
    alt: "Hall de entrada com poltronas e portas de vidro",
  },
  {
    src: "/media/espaco-avaliacao.jpg",
    caption: "Sala de avaliação",
    alt: "Consultório com mesa de atendimento e poltronas",
  },
  {
    src: "/media/espaco-atendimento.jpg",
    caption: "Sala de atendimento",
    alt: "Sala reservada com maca e poltronas",
  },
  {
    src: "/media/espaco-facial.jpg",
    caption: "Sala de estética facial",
    alt: "Sala com maca e equipamentos para tratamentos faciais",
  },
  {
    src: "/media/espaco-corporal.jpg",
    caption: "Sala de estética corporal",
    alt: "Sala com maca para tratamentos corporais",
  },
  {
    src: "/media/espaco-lounge.jpg",
    caption: "Sala de espera",
    alt: "Ambiente de espera com poltrona e bancada",
  },
  {
    src: "/media/espaco-coffee.jpg",
    caption: "Coffee",
    alt: "Cantinho do café com máquina e xícaras",
  },
] as const;

// Rodapé
export const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Especialidades", href: "#procedimentos" },
  { label: "Resultados reais", href: "#resultados-reais" },
  { label: "Quem cuida de você", href: "#quem-cuida" },
  { label: "Conheça a clínica", href: "#conheca" },
  { label: "Como Funciona", href: "#clinica" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "Dúvidas Frequentes", href: "#faq" },
  { label: "Localização", href: "#localizacao" },
] as const;

// Menu do topo, na ordem da página. `inline` = aparece na barra em telas
// largas; todos aparecem no menu aberto pelo botão.
export const HEADER_LINKS = [
  { label: "Início", href: "#inicio", inline: true },
  { label: "Especialidades", href: "#tratamentos", inline: true },
  { label: "Resultados", href: "#resultados", inline: true },
  { label: "Como funciona", href: "#como-funciona", inline: true },
  { label: "Sobre", href: "#estrutura", inline: true },
  { label: "Tecnologia", href: "#tecnologia", inline: true },
  { label: "Equipe", href: "#equipe", inline: true },
  { label: "Depoimentos", href: "#depoimentos", inline: false },
  { label: "FAQ", href: "#faq", inline: false },
  { label: "Localização", href: "#localizacao", inline: false },
] as const;

export const BEFORE_AFTER_PHOTOS = [
  {
    before: "/media/resultado-antes.jpg",
    after: "/media/resultado-depois.jpg",
  },
] as const;

// Esteira "Resultados reais": cada foto leva o nome do procedimento.
// TROCAR: fotos ilustrativas. Use fotos reais de resultados da clínica.

export const TEAM = [
  {
    name: "Dra. Helena Prado",
    role: "Responsável técnica",
    training: "Medicina · harmonização facial e estética avançada",
    registration: "CRM-SP 148.372",
    photo: "/media/dra-helena-consultorio.jpg",
    imageAlt: "Retrato da Dra. Helena Prado, responsável técnica",
  },
  {
    name: "Dra. Sofia Mendes",
    role: "Dermatologia",
    training: "Estética facial",
    registration: "CRM-SP 162.845",
    photo: "/media/galeria-1.jpg",
    imageAlt: "Retrato da Dra. Sofia Mendes, dermatologista",
  },
  {
    name: "Marina Duarte",
    role: "Biomedicina estética",
    training: "Protocolos corporais",
    registration: "CRBM-SP 18.472",
    photo: "/media/equipe-marina-duarte.jpg",
    imageAlt: "Retrato de Marina Duarte, profissional de biomedicina estética",
  },
  {
    name: "Paula Ribeiro",
    role: "Fisioterapia dermatofuncional",
    training: "Pós-procedimento",
    registration: "CREFITO-SP 284.913",
    photo: "/media/equipe-paula-ribeiro.jpg",
    imageAlt: "Retrato de Paula Ribeiro, profissional de fisioterapia dermatofuncional",
  },
] as const;

// ---------------------------------------------------------------------------
// TROCAR: fotos TEMPORÁRIAS de banco de imagens (Unsplash). Substitua pelas
// fotos reais do espaço da clínica, mantendo os arquivos em public/media.
// ---------------------------------------------------------------------------

export const CONVERSION_TREATMENTS = [
  {
    title: "Harmonização Facial",
    image: "/media/tratamento-harmonizacao-sutil.jpg",
    alt: "Avaliação individual de contorno facial",
    description:
      "Uma avaliação de proporções e possibilidades que respeita os traços e a expressão de cada pessoa.",
  },
  {
    title: "Bioestimuladores de Colágeno",
    image: "/media/tratamento-bioestimuladores-colageno.jpg",
    alt: "Preparação de um protocolo de cuidado facial",
    description:
      "Planejamento individual para as necessidades da pele, com acompanhamento ao longo das etapas.",
  },
  {
    title: "Toxina Botulínica",
    image: "/media/tratamento-toxina-botulinica.jpg",
    alt: "Avaliação das linhas de expressão",
    description:
      "Análise dos movimentos e das características individuais antes de conversar sobre possibilidades.",
  },
  {
    title: "Preenchimento Facial",
    image: "/media/galeria-1.jpg",
    alt: "Avaliação facial em ambiente clínico",
    description:
      "Uma conversa sobre contorno e equilíbrio, com indicação definida após avaliação individual.",
  },
  {
    title: "Skinbooster",
    image: "/media/galeria-2.jpg",
    alt: "Preparação para um cuidado facial",
    description:
      "Cuidado voltado à hidratação da pele, considerando suas características e necessidades.",
  },
  {
    title: "Bioestimulação Corporal",
    image: "/media/tratamento-bioestimulacao-corporal.jpg",
    alt: "Avaliação individual da pele em área corporal",
    description:
      "Planejamento corporal definido conforme a região, a pele e os objetivos de cada pessoa.",
  },
  {
    title: "Ultrassom Microfocado",
    image: "/media/tratamento-ultrassom-microfocado.jpg",
    alt: "Equipamento de ultrassom microfocado preparado para atendimento",
    description:
      "Tecnologia não invasiva indicada após avaliação da pele, da flacidez e das áreas de interesse.",
  },
  {
    title: "Revitalização e Drenagem",
    image: "/media/tratamento-revitalizacao-drenagem.jpg",
    alt: "Preparação de ativos para cuidado corporal",
    description:
      "Cuidado corporal personalizado para apoiar a textura da pele e a sensação de leveza.",
  },
  {
    title: "Cuidados de Pele",
    image: "/media/banner-pele-natural.jpg",
    alt: "Cuidado de pele em ambiente clínico",
    description:
      "Uma rotina de cuidados definida pela avaliação das necessidades e características da pele.",
  },
] as const;
