/* eslint-disable */
import { useEffect, useState, type FormEvent } from "react";
import { Menu, X } from "lucide-react";

import { BeforeAfter } from "./before-after";
import { CLINIC, LOCATION, mapsDirectionsUrl, mapsEmbedUrl } from "@/config/clinica";
import { TEAM } from "./content";
import { useScrollReveal } from "./reveal";

const CONTAINER = "mx-auto w-full max-w-[1200px] px-5 sm:px-8";

const treatments = [
  {
    title: "Harmonização Facial",
    image: "/media/tratamento-harmonizacao-sutil.jpg",
    description: "Avaliação dos contornos e das proporções com planejamento individual.",
  },
  {
    title: "Bioestimuladores de Colágeno",
    image: "/media/tratamento-bioestimuladores-colageno.jpg",
    description: "Cuidado gradual da firmeza e da qualidade da pele.",
  },
  {
    title: "Toxina Botulínica",
    image: "/media/tratamento-toxina-botulinica.jpg",
    description: "Planejamento criterioso para suavizar linhas de expressão.",
  },
  {
    title: "Preenchimento Facial",
    image: "/media/tratamento-ultrassom-microfocado.jpg",
    description: "Equilíbrio de contornos com atenção aos traços naturais.",
  },
  {
    title: "Skinbooster",
    image: "/media/tratamento-revitalizacao-drenagem.jpg",
    description: "Hidratação e revitalização avaliadas para cada tipo de pele.",
  },
  {
    title: "Bioestimulação Corporal",
    image: "/media/tratamento-bioestimulacao-corporal.jpg",
    description: "Protocolos corporais definidos conforme região e objetivo.",
  },
] as const;

const specialties = {
  Facial: {
    description:
      "Cuidados faciais planejados a partir da anatomia, da pele e dos movimentos naturais.",
    items: [
      "Avaliação facial",
      "Harmonização sutil",
      "Toxina botulínica",
      "Preenchimento facial",
      "Bioestimuladores",
      "Skinbooster",
    ],
    photos: [
      {
        src: "/media/galeria-2.jpg",
        alt: "Profissional realiza cuidado facial com luvas brancas em ambiente claro",
      },
    ],
  },
  Corporal: {
    description: "Protocolos corporais individualizados com avaliação da pele e da região tratada.",
    items: [
      "Avaliação corporal",
      "Bioestimulação",
      "Cuidado de firmeza",
      "Qualidade da pele",
      "Acompanhamento",
      "Plano de manutenção",
    ],
    photos: [
      {
        src: "/media/espaco-corporal.jpg",
        alt: "Sala de atendimento corporal em tons neutros",
        grayscale: true,
      },
    ],
  },
  Pele: {
    description: "Estratégias para hidratação, uniformidade, textura e suporte da pele.",
    items: [
      "Avaliação da pele",
      "Hidratação profunda",
      "Revitalização",
      "Bioestimuladores",
      "Cuidado pós-procedimento",
      "Plano de home care",
    ],
    photos: [
      {
        src: "/media/espaco-facial.jpg",
        alt: "Sala de atendimento facial com maca e materiais organizados",
        grayscale: true,
      },
    ],
  },
  Protocolos: {
    description: "Combinações de cuidados organizadas por etapa, objetivos e acompanhamento.",
    items: [
      "Protocolo individual",
      "Planejamento integrado",
      "Duas etapas",
      "Reavaliação",
      "Cuidados prévios",
      "Acompanhamento pós",
    ],
    photos: [
      {
        src: "/media/galeria-3.jpg",
        alt: "Avaliação facial realizada em ambiente claro",
      },
    ],
  },
} as const;

const testimonials = [
  [
    "Mariana Costa",
    "Fui recebida com calma e tive tempo para explicar meus objetivos. A avaliação foi clara e o plano foi apresentado sem pressa.",
  ],
  [
    "Juliana Ribeiro",
    "Gostei da atenção aos detalhes e das orientações escritas antes e depois do procedimento. Me senti acompanhada em cada etapa.",
  ],
  [
    "Fernanda Lima",
    "A equipe explicou as possibilidades e também o que não fazia sentido para o meu caso. A abordagem foi cuidadosa e objetiva.",
  ],
  [
    "Camila Teixeira",
    "O atendimento foi pontual e o ambiente muito acolhedor. A reavaliação trouxe segurança para acompanhar a resposta do cuidado.",
  ],
  [
    "Beatriz Martins",
    "Tudo foi explicado de forma simples, desde o preparo até os cuidados posteriores. A experiência foi tranquila do início ao fim.",
  ],
  [
    "Renata Santos",
    "A avaliação levou em conta minha rotina e meus objetivos. O plano ficou claro e a equipe esteve disponível para tirar dúvidas.",
  ],
] as const;

const faqs = [
  [
    "Como funciona a avaliação?",
    "A avaliação começa com uma conversa sobre seus objetivos, seguida da análise clínica necessária para indicar cuidados adequados ao seu caso.",
  ],
  [
    "Quantas sessões são necessárias?",
    "A quantidade depende da indicação, da área tratada e da resposta individual. Essa informação é apresentada no plano de cuidado.",
  ],
  [
    "Há contraindicações?",
    "Existem contraindicações específicas para cada procedimento. Elas são verificadas na avaliação e podem exigir orientação adicional.",
  ],
  [
    "Qual é o período de recuperação?",
    "Varia conforme o procedimento e o paciente. Os cuidados e a orientação de retorno são explicados antes e depois da sessão.",
  ],
  [
    "O procedimento causa dor?",
    "O desconforto varia. A equipe informa medidas de conforto e adapta a condução ao protocolo indicado.",
  ],
  [
    "Como é definido o plano de cuidado?",
    "As orientações e etapas são explicadas após a avaliação clínica, considerando as necessidades de cada pessoa.",
  ],
  [
    "Como agendar ou remarcar?",
    "Entre em contato pelo WhatsApp da clínica. Nossa equipe confirma disponibilidade e auxilia na remarcação conforme a agenda.",
  ],
] as const;

function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.52 3.48A11.82 11.82 0 0012.07 0C5.55 0 .24 5.31.24 11.83c0 2.08.54 4.12 1.57 5.91L.14 24l6.42-1.68a11.8 11.8 0 005.5 1.4h.01c6.52 0 11.83-5.31 11.83-11.83 0-3.16-1.23-6.13-3.38-8.41zm-8.45 18.2a9.8 9.8 0 01-5.01-1.37l-.36-.21-3.81 1 1.02-3.71-.24-.38a9.79 9.79 0 01-1.5-5.18c0-5.42 4.41-9.83 9.84-9.83a9.77 9.77 0 016.96 2.88 9.76 9.76 0 012.88 6.96c0 5.43-4.41 9.84-9.78 9.84zm5.39-7.36c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.24-.46-2.36-1.46-.87-.78-1.46-1.74-1.63-2.03-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.22 1.36.19 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35z" />
    </svg>
  );
}

function whatsappUrl(message: string) {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function AuraStructure() {
  useScrollReveal();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<keyof typeof specialties>("Facial");
  const [selectedTreatment, setSelectedTreatment] = useState(treatments[0].title);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [hideFloatingWhatsApp, setHideFloatingWhatsApp] = useState(false);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  useEffect(() => {
    const updateFloatingWhatsApp = () => {
      const blockingSections = document.querySelectorAll("#equipe, footer");
      const hasVisibleSection = Array.from(blockingSections).some((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top < window.innerHeight && bounds.bottom > 0;
      });
      setHideFloatingWhatsApp(hasVisibleSection);
    };

    updateFloatingWhatsApp();
    window.addEventListener("scroll", updateFloatingWhatsApp, { passive: true });
    window.addEventListener("resize", updateFloatingWhatsApp);
    return () => {
      window.removeEventListener("scroll", updateFloatingWhatsApp);
      window.removeEventListener("resize", updateFloatingWhatsApp);
    };
  }, []);

  const selectTreatment = (title: string) => {
    setSelectedTreatment(title);
    document.getElementById("agendamento")?.scrollIntoView({ behavior: "smooth" });
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const consent = data.get("consent");
    const nextErrors: typeof errors = {};
    if (name.length < 2) nextErrors.name = "Informe seu nome.";
    if (phone.replace(/\D/g, "").length < 10) nextErrors.phone = "Informe um WhatsApp com DDD.";
    if (!consent) nextErrors.consent = "Confirme o consentimento para continuar.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      return;
    }
    const text = `Olá! Gostaria de agendar uma avaliação na ${CLINIC.name}.\n\nNome: ${name}\nWhatsApp: ${phone}\nInteresse: ${selectedTreatment}${message ? `\nMensagem: ${message}` : ""}`;
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
  };

  const navLinks = [
    ["Sobre", "#sobre"],
    ["Tratamentos", "#tratamentos"],
    ["Antes e depois", "#antes-depois"],
    ["Equipe", "#equipe"],
    ["Depoimentos", "#depoimentos"],
    ["FAQ", "#faq"],
    ["Contato", "#contato"],
  ] as const;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto grid h-16 w-full max-w-[1200px] grid-cols-[1fr_auto] items-center px-5 sm:px-8 lg:grid-cols-[auto_1fr_auto]">
          <a href="/" aria-label="Página inicial" className="flex h-9 items-center">
            <img src="/media/aura-logo.svg" alt={CLINIC.name} className="h-8 w-auto" />
          </a>
          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center justify-center gap-5">
              {navLinks.map(([label, href]) => (
                <li key={href}>
                  <a
                    className="text-[0.8125rem] font-normal text-foreground/80 hover:text-foreground"
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={whatsappUrl(`Olá! Gostaria de agendar uma avaliação na ${CLINIC.name}.`)}
            target="_blank"
            rel="noreferrer"
            className="hidden h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground lg:inline-flex"
          >
            <WhatsAppIcon className="size-4" /> Agendar
          </a>
          <button
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full border border-border lg:hidden"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav
            aria-label="Menu mobile"
            className="border-t border-border bg-background px-5 pb-5 lg:hidden"
          >
            {navLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-border py-4 text-base"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      <main className="overflow-hidden">
        <section
          className={`${CONTAINER} reveal grid min-h-[620px] items-center gap-8 pt-20 pb-12 sm:pt-20 sm:pb-16 lg:grid-cols-2 lg:gap-12 lg:py-20`}
        >
          <div className="flex flex-col items-start gap-5">
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Estética facial e corporal
            </p>
            <h1 className="type-display max-w-[620px]">
              Naturalidade, cuidado e precisão em cada detalhe
            </h1>
            <p className="type-body text-foreground">Estética facial e corporal em São Paulo</p>
            <a
              href={whatsappUrl(`Olá! Gostaria de agendar uma avaliação na ${CLINIC.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground"
            >
              <WhatsAppIcon /> Agendar avaliação no WhatsApp
            </a>
          </div>
          <figure className="relative">
            <img
              src="/media/hero-poster.jpg"
              alt="Ambiente acolhedor da Clínica Aura"
              className="aspect-[4/5] w-full rounded-[20px] object-cover sm:aspect-[5/4] lg:aspect-[4/5]"
            />
            <span className="absolute bottom-4 left-4 right-auto rounded-full border border-white/70 bg-card/90 px-4 py-3 text-xs uppercase tracking-[0.18em] text-foreground sm:right-4 sm:left-auto">
              Avaliação individual
            </span>
          </figure>
        </section>

        <section className="bg-primary text-primary-foreground" aria-label="Indicadores da clínica">
          <div
            className={`${CONTAINER} grid grid-cols-2 gap-px divide-x divide-white/20 py-5 text-center sm:grid-cols-4`}
          >
            {[
              "5,0 no Google · 128 avaliações",
              "10 anos de experiência",
              "+5 mil pacientes atendidos",
              "Responsável técnica · CRM-SP 148.372",
            ].map((item) => (
              <p key={item} className="px-3 text-sm font-medium leading-6">
                {item}
              </p>
            ))}
          </div>
        </section>

        <section id="sobre" className={`${CONTAINER} scroll-mt-24 py-12 sm:py-16 lg:py-20`}>
          <div className="reveal grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Sobre a clínica
              </p>
              <h2 className="type-headline mt-4">
                Cuidado individual, com naturalidade e precisão.
              </h2>
            </div>
            <p className="type-body text-muted-foreground lg:col-span-7">
              A Clínica Aura oferece avaliação, planejamento e acompanhamento de procedimentos
              faciais e corporais em São Paulo. Nossa prática combina escuta atenta, análise clínica
              e uma condução clara, respeitando características e objetivos de cada paciente.
            </p>
          </div>
          <div className="reveal mt-10 grid gap-px overflow-hidden rounded-[20px] border border-border bg-border sm:grid-cols-2">
            {[
              [
                "Avaliação individual",
                "Cada plano começa pela análise do caso e pela conversa com o paciente.",
              ],
              [
                "Atendimento reservado",
                "Consultas com hora marcada e tempo dedicado à orientação.",
              ],
              [
                "Plano personalizado",
                "Procedimentos indicados conforme necessidades e perfil individual.",
              ],
              [
                "Acompanhamento próximo",
                "Cuidados, reavaliação e orientações ao longo do processo.",
              ],
            ].map(([title, text]) => (
              <article key={title} className="bg-card p-6 sm:p-8">
                <h3 className="type-title">{title}</h3>
                <p className="type-body mt-3 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="especialidades"
          className="border-y border-border bg-card py-12 sm:py-16 lg:py-20"
        >
          <div className={`${CONTAINER}`}>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
              Especialidades
            </p>
            <h2 className="type-headline mt-4">Cuidado completo em diferentes áreas</h2>
            <div
              role="tablist"
              aria-label="Especialidades"
              className="scrollbar-none mt-8 flex gap-2 overflow-x-auto pb-2"
            >
              {(Object.keys(specialties) as Array<keyof typeof specialties>).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls="specialty-panel"
                  onClick={() => setActiveTab(tab)}
                  className={`h-11 shrink-0 rounded-full border px-6 text-sm font-medium ${activeTab === tab ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div
              id="specialty-panel"
              role="tabpanel"
              className="mt-8 grid items-center gap-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="text-base leading-7 text-muted-foreground">
                  {specialties[activeTab].description}
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3">
                  {specialties[activeTab].items.map((item) => (
                    <li key={item} className="border-b border-border pb-3 text-sm">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:col-span-7">
                {specialties[activeTab].photos.map((photo, i) => (
                  <img
                    key={photo.src}
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-full w-full rounded-[16px] object-cover ${photo.grayscale ? "grayscale" : ""} ${i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tratamentos" className={`${CONTAINER} scroll-mt-24 py-12 sm:py-16 lg:py-20`}>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Tratamentos</p>
          <h2 className="type-headline mt-4">Procedimentos para o seu momento</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {treatments.map((item) => (
              <article
                key={item.title}
                className="flex flex-col overflow-hidden rounded-[20px] border border-border bg-card"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="type-title">{item.title}</h3>
                  <p className="mt-3 flex-1 text-base leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => selectTreatment(item.title)}
                    className="mt-5 w-fit border-b border-foreground pb-1 text-sm font-medium"
                  >
                    Saiba mais
                  </button>
                  <a
                    href={whatsappUrl(
                      `Olá! Gostaria de saber mais sobre ${item.title} na ${CLINIC.name}.`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4"
                  >
                    <WhatsAppIcon className="size-4" />
                    Consultar pelo WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          id="antes-depois"
          className="border-y border-border bg-card py-12 sm:py-16 lg:py-20"
        >
          <div className={`${CONTAINER} grid items-center gap-8 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Antes e depois
              </p>
              <h2 className="type-headline mt-4">Cada resultado começa por uma avaliação.</h2>
            </div>
            <div className="lg:col-span-7">
              <BeforeAfter
                beforeSrc="/media/resultado-antes.jpg"
                afterSrc="/media/resultado-depois.jpg"
                beforeAlt="Registro antes do cuidado facial"
                afterAlt="Registro depois do cuidado facial"
              />
              <p className="mt-4 text-sm leading-6 text-muted-foreground">
                Resultados individuais variam. A avaliação individual define o plano de cada
                paciente.
              </p>
            </div>
          </div>
        </section>

        <section id="como-funciona" className={`${CONTAINER} py-12 sm:py-16 lg:py-20`}>
          <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Como funciona</p>
          <h2 className="type-headline mt-4">Do primeiro contato ao cuidado contínuo</h2>
          <ol className="mt-8 grid items-stretch gap-5 md:grid-cols-4">
            {[
              ["Avaliação individual", "Escuta dos objetivos e análise clínica."],
              ["Plano personalizado", "Indicações organizadas para o seu caso."],
              ["Procedimento com acompanhamento", "Execução criteriosa e orientação clara."],
              ["Retorno e manutenção", "Reavaliação e cuidados ao longo do tempo."],
            ].map(([title, text], i) => (
              <li key={title} className="flex h-full min-w-0 flex-col border-t border-border pt-5">
                <span className="text-xs tracking-[0.22em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="type-title mt-4 min-h-[3.25rem]">{title}</h3>
                <p className="type-body mt-3 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-muted py-12 sm:py-16 lg:py-20">
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-2`}>
            <div className="rounded-[20px] border border-border bg-card p-6 sm:p-8">
              <h2 className="type-headline">Para quem é</h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-muted-foreground">
                {[
                  "Quem busca naturalidade",
                  "Quem deseja um plano individual",
                  "Quem valoriza avaliação e acompanhamento",
                ].map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-[20px] border border-border bg-card p-6 sm:p-8">
              <h2 className="type-headline">Para quem não é</h2>
              <ul className="mt-5 space-y-3 text-base leading-7 text-muted-foreground">
                {[
                  "Quem espera resultado garantido",
                  "Quem dispensa avaliação clínica",
                  "Quem busca urgência ou promessas imediatas",
                ].map((x) => (
                  <li key={x}>• {x}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="estrutura" className={`${CONTAINER} py-12 sm:py-16 lg:py-20`}>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Estrutura</p>
              <h2 className="type-headline mt-4">Um ambiente preparado para cuidar com atenção</h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground">
                A clínica conta com salas reservadas para avaliação e atendimento, organização
                próxima e ambientes pensados para acolhimento e privacidade.
              </p>
            </div>
            <div className="lg:col-span-7">
              <img
                src="/media/espaco-recepcao.jpg"
                alt="Recepção ampla e clara com mobiliário de linhas simples"
                loading="lazy"
                className="aspect-[16/9] w-full rounded-[16px] object-cover grayscale"
              />
            </div>
          </div>
        </section>

        <section id="equipe" className="border-y border-border bg-card py-12 sm:py-16 lg:py-20">
          <div className={`${CONTAINER}`}>
            <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Equipe</p>
            <h2 className="type-headline mt-4">Profissionais dedicadas ao cuidado</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TEAM.map((person) => (
                <article
                  key={person.name}
                  className="flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card"
                >
                  <img
                    src={person.photo}
                    alt={person.imageAlt}
                    loading="lazy"
                    className="aspect-[4/5] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="type-title">{person.name}</h3>
                    <p className="mt-2 text-sm font-medium">{person.role}</p>
                    <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                      {person.training}
                    </p>
                    <p className="mt-4 border-t border-border pt-3 text-xs uppercase tracking-[0.12em] text-muted-foreground">
                      {person.registration}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="depoimentos" className={`${CONTAINER} scroll-mt-24 py-12 sm:py-16 lg:py-20`}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Depoimentos
              </p>
              <h2 className="type-headline mt-4">5,0 · 128 avaliações no Google</h2>
            </div>
            <a
              href={CLINIC.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="border-b border-foreground pb-1 text-sm font-medium"
            >
              Avaliações no Google
            </a>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map(([name, quote]) => (
              <article key={name} className="rounded-[20px] border border-border p-6">
                <div aria-label="5 estrelas" className="text-lg tracking-[0.12em]">
                  ★★★★★
                </div>
                <p className="mt-4 text-base leading-7 text-foreground">{quote}</p>
                <div className="mt-5 border-t border-border pt-4">
                  <h3 className="text-sm font-medium">{name}</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    via Google · avaliação de paciente
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="border-y border-border bg-card py-12 sm:py-16 lg:py-20">
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">FAQ</p>
              <h2 className="type-headline mt-4">Perguntas frequentes</h2>
            </div>
            <div className="border-t border-border lg:col-span-7">
              {faqs.map(([question, answer]) => (
                <details key={question} className="border-b border-border py-1">
                  <summary className="cursor-pointer py-5 text-lg font-light outline-none focus-visible:ring-2 focus-visible:ring-ring">
                    {question}
                  </summary>
                  <p className="pb-5 text-base leading-7 text-muted-foreground">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="agendamento" className={`${CONTAINER} scroll-mt-24 py-12 sm:py-16 lg:py-20`}>
          <div className="grid gap-8 rounded-[20px] border border-border bg-card p-6 sm:p-8 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Próximo passo
              </p>
              <h2 className="type-headline mt-4">Conte o que você deseja cuidar</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">
                O envio abre o WhatsApp da clínica com seus dados preenchidos.
              </p>
            </div>
            <form onSubmit={submit} noValidate className="grid gap-5 lg:col-span-7">
              <div>
                <label
                  htmlFor="name"
                  className="text-xs uppercase tracking-[0.22em] text-muted-foreground"
                >
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  aria-invalid={errors.name ? true : undefined}
                  className="mt-2 h-12 w-full rounded-xl border border-input px-4 outline-none focus:border-foreground focus:ring-2 focus:ring-ring"
                />
                {errors.name && <p className="mt-2 text-sm text-destructive">{errors.name}</p>}
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="text-xs uppercase tracking-[0.22em] text-muted-foreground"
                >
                  WhatsApp
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  aria-invalid={errors.phone ? true : undefined}
                  className="mt-2 h-12 w-full rounded-xl border border-input px-4 outline-none focus:border-foreground focus:ring-2 focus:ring-ring"
                />
                {errors.phone && <p className="mt-2 text-sm text-destructive">{errors.phone}</p>}
              </div>
              <div>
                <label
                  htmlFor="treatment"
                  className="text-xs uppercase tracking-[0.22em] text-muted-foreground"
                >
                  Tratamento
                </label>
                <select
                  id="treatment"
                  value={selectedTreatment}
                  onChange={(event) => setSelectedTreatment(event.target.value)}
                  className="mt-2 h-12 w-full rounded-xl border border-input bg-card px-4 outline-none focus:border-foreground focus:ring-2 focus:ring-ring"
                >
                  {treatments.map((item) => (
                    <option key={item.title}>{item.title}</option>
                  ))}
                </select>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="text-xs uppercase tracking-[0.22em] text-muted-foreground"
                >
                  Mensagem opcional
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="mt-2 w-full resize-none rounded-xl border border-input px-4 py-3 outline-none focus:border-foreground focus:ring-2 focus:ring-ring"
                />
              </div>
              <label className="flex items-start gap-3 text-sm leading-6 text-muted-foreground">
                <input
                  name="consent"
                  type="checkbox"
                  aria-invalid={errors.consent ? true : undefined}
                  className="mt-1 size-4 accent-black"
                />
                <span>Concordo em ser contatada pela clínica pelo WhatsApp.</span>
              </label>
              {errors.consent && <p className="-mt-3 text-sm text-destructive">{errors.consent}</p>}
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-medium text-primary-foreground"
              >
                <WhatsAppIcon /> Enviar pelo WhatsApp
              </button>
            </form>
          </div>
        </section>

        <section className="bg-primary text-primary-foreground">
          <div
            className={`${CONTAINER} flex min-h-[280px] flex-col items-center justify-center gap-6 py-12 text-center`}
          >
            <p className="text-xs uppercase tracking-[0.22em] text-primary-foreground/80">
              Avaliação individualizada
            </p>
            <h2 className="type-display max-w-3xl">
              Pronta para conhecer um plano feito para você?
            </h2>
            <a
              href={whatsappUrl(`Olá! Gostaria de agendar uma avaliação na ${CLINIC.name}.`)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white bg-white px-7 text-sm font-medium text-black"
            >
              <WhatsAppIcon /> Agendar avaliação no WhatsApp
            </a>
          </div>
        </section>

        <section id="contato" className="border-b border-border bg-card py-12 sm:py-16 lg:py-20">
          <div className={`${CONTAINER} grid gap-8 lg:grid-cols-12 lg:gap-12`}>
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Localização e contato
              </p>
              <h2 className="type-headline mt-4">Estamos em Cerqueira César</h2>
              <address className="mt-6 space-y-3 text-base leading-7 not-italic">
                {LOCATION.fullAddress}
                <div className="pt-2">
                  Segunda a sexta: 9h às 19h
                  <br />
                  Sábado: 9h às 14h
                  <br />
                  Domingo e feriados: fechado
                </div>
                <div className="pt-2">
                  <a className="block" href={CLINIC.phoneHref}>
                    Telefone: {CLINIC.phone}
                  </a>
                  <a className="block" href={whatsappUrl("Olá!")}>
                    WhatsApp: {CLINIC.phone}
                  </a>
                  <a className="block" href={`mailto:${CLINIC.email}`}>
                    {CLINIC.email}
                  </a>
                  <a className="block" href={CLINIC.instagramUrl} target="_blank" rel="noreferrer">
                    Instagram @{CLINIC.instagramUser}
                  </a>
                </div>
              </address>
              <a
                href={mapsDirectionsUrl()}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex h-12 items-center rounded-full border border-foreground px-7 text-sm font-medium"
              >
                Como chegar
              </a>
            </div>
            <div className="overflow-hidden rounded-[20px] border border-border lg:col-span-7">
              <iframe
                title={`Mapa com a localização da ${CLINIC.name}`}
                src={mapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[360px] w-full border-0 lg:h-[520px]"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="pb-24 sm:pb-28">
        <div className={`${CONTAINER} py-12`}>
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <img src="/media/aura-logo.svg" alt={CLINIC.name} className="h-8 w-auto" />
              <p className="mt-4 max-w-sm text-base leading-7 text-muted-foreground">
                Cuidado individual para a beleza natural de cada paciente.
              </p>
            </div>
            <nav aria-label="Rodapé" className="md:col-span-3">
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Navegação</p>
              <ul className="mt-4 space-y-2">
                {navLinks.map(([label, href]) => (
                  <li key={href}>
                    <a className="text-sm text-muted-foreground hover:text-foreground" href={href}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="text-sm leading-7 text-muted-foreground md:col-span-4">
              <p className="text-xs uppercase tracking-[0.22em] text-foreground">Contato</p>
              <p className="mt-4">{LOCATION.fullAddress}</p>
              <p>{CLINIC.phone}</p>
              <p>{CLINIC.email}</p>
              <p>{CLINIC.hours}</p>
              <p className="mt-3">Responsável técnica: Dra. Helena Prado · CRM-SP 148.372</p>
              <a className="block" href={`https://wa.me/${CLINIC.whatsappNumber}`}>
                WhatsApp
              </a>
              <a className="block" href={CLINIC.instagramUrl} target="_blank" rel="noreferrer">
                Instagram @{CLINIC.instagramUser}
              </a>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <p>{`© ${new Date().getFullYear()} Clínica Aura. Todos os direitos reservados.`}</p>
            <div className="flex gap-5">
              <a href="/privacidade">Privacidade</a>
              <a href="/termos-de-uso">Termos</a>
              <a href={CLINIC.instagramUrl} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </div>
          </div>
        </div>
      </footer>

      {!hideFloatingWhatsApp && (
        <a
          href={whatsappUrl(`Olá! Gostaria de agendar uma avaliação na ${CLINIC.name}.`)}
          target="_blank"
          rel="noreferrer"
          aria-label="Abrir WhatsApp"
          className="fixed right-4 bottom-5 z-30 flex size-14 items-center justify-center rounded-full border border-black/10 bg-primary text-primary-foreground shadow-lg sm:right-6 sm:bottom-6"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      )}
    </>
  );
}
export function AvivahSpecialties() {
  const booking = (() => {
    try {
      return useBooking();
    } catch {
      return { openBooking: () => {} };
    }
  })();
  const openBooking = booking.openBooking;
  return (
    <section id="tratamentos" className={`${CONTAINER} scroll-mt-24 py-12 sm:py-16 lg:py-20`}>
      <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">Tratamentos</p>
      <h2 className="type-headline mt-4">Procedimentos para o seu momento</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {treatments.map((item) => (
          <article
            key={item.title}
            className="flex flex-col overflow-hidden rounded-[20px] border border-border bg-card"
          >
            <img
              src={item.image}
              alt={item.title}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-6">
              <h3 className="type-title">{item.title}</h3>
              <p className="mt-3 flex-1 text-base leading-7 text-muted-foreground">
                {item.description}
              </p>
              <button
                type="button"
                onClick={() => selectTreatment(item.title)}
                className="mt-5 w-fit border-b border-foreground pb-1 text-sm font-medium"
              >
                Saiba mais
              </button>
              <a
                href={whatsappUrl(
                  `Olá! Gostaria de saber mais sobre ${item.title} na ${CLINIC.name}.`,
                )}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4"
              >
                <WhatsAppIcon className="size-4" />
                Consultar pelo WhatsApp
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
