/* eslint-disable */
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Star,
  X,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { BeforeAfter } from "@/components/aura/before-after";
import { buildWhatsAppUrl, useBooking } from "@/components/aura/booking";
import { CONTAINER, SectionHeading } from "@/components/aura/section-heading";
import { CLINIC, LOCATION, mapsDirectionsUrl, mapsEmbedUrl } from "@/config/clinica";

import { CONVERSION_TREATMENTS, NAV_LINKS } from "./content";
import { WhatsAppIcon } from "./whatsapp-icon";

const resultSlides = [
  {
    beforeAfter: true,
    label: "Comparação facial",
  },
  {
    image: "/media/galeria-2.jpg",
    alt: "Cuidado facial em ambiente clínico",
    label: "Pele e hidratação",
  },
  {
    image: "/media/galeria-3.jpg",
    alt: "Tecnologia estética preparada para atendimento",
    label: "Tecnologia estética",
  },
  {
    image: "/media/galeria-4.jpg",
    alt: "Atendimento estético individualizado",
    label: "Cuidado individual",
  },
] as const;

const structurePhotos = [
  { src: "/media/espaco-recepcao.jpg", title: "Recepção", alt: "Recepção da clínica" },
  { src: "/media/espaco-entrada.jpg", title: "Entrada", alt: "Entrada da clínica" },
  {
    src: "/media/espaco-avaliacao.jpg",
    title: "Sala de avaliação",
    alt: "Sala de avaliação da clínica",
  },
  {
    src: "/media/espaco-atendimento.jpg",
    title: "Sala de atendimento",
    alt: "Sala reservada para atendimento",
  },
  {
    src: "/media/espaco-facial.jpg",
    title: "Espaço facial",
    alt: "Espaço preparado para cuidados faciais",
  },
  {
    src: "/media/espaco-corporal.jpg",
    title: "Espaço corporal",
    alt: "Espaço preparado para cuidados corporais",
  },
  { src: "/media/espaco-lounge.jpg", title: "Sala de espera", alt: "Sala de espera da clínica" },
  { src: "/media/espaco-coffee.jpg", title: "Café", alt: "Cantinho do café da clínica" },
] as const;

const team = [
  {
    name: "Dra. Helena Prado",
    role: "Médica · responsável técnica",
    education: "Medicina, harmonização facial e estética avançada",
    registration: "CRM-SP 148.372",
    image: "/media/dra-helena-consultorio.jpg",
    alt: "Dra. Helena Prado no consultório",
  },
  {
    name: "Dra. Sofia Mendes",
    role: "Dermatologista",
    education: "Dermatologia, estética facial",
    registration: "CRM-SP 162.845",
    image: "/media/galeria-1.jpg",
    alt: "Dra. Sofia Mendes",
    imagePosition: "object-[50%_25%]",
  },
  {
    name: "Marina Duarte",
    role: "Biomédica esteta",
    education: "Biomedicina estética, protocolos corporais",
    registration: "CRBM-SP 18.472",
    image: "/media/equipe-marina-duarte.jpg",
    alt: "Marina Duarte, biomédica esteta",
  },
  {
    name: "Paula Ribeiro",
    role: "Fisioterapeuta dermatofuncional",
    education: "Fisioterapia dermatofuncional, pós-procedimento",
    registration: "CREFITO-SP 284.913",
    image: "/media/equipe-paula-ribeiro.jpg",
    alt: "Paula Ribeiro, fisioterapeuta dermatofuncional",
  },
  {
    name: "Larissa Campos",
    role: "Esteticista",
    education: "Estética facial e corporal, limpeza de pele e peeling",
    registration: "Registro profissional de estética",
    image: "/media/equipe-larissa-campos.jpg",
    alt: "Larissa Campos, esteticista",
  },
] as const;

const reviews = [
  {
    name: "Mariana Costa",
    text: "Desde a primeira avaliação me senti acolhida. O plano foi explicado com calma, sem pressa e sem promessas exageradas. O resultado ficou natural, do jeito que eu queria.",
  },
  {
    name: "Juliana Ribeiro",
    text: "O que mais gostei foi a honestidade: me disseram o que fazia sentido para o meu caso e o que não fazia. Ambiente lindo e equipe muito cuidadosa.",
  },
  {
    name: "Fernanda Lima",
    text: "Fui indicada por uma amiga e entendi o porquê. Atendimento pontual, acompanhamento depois do procedimento e um cuidado que fez toda a diferença.",
  },
  {
    name: "Camila Teixeira",
    text: "Tinha receio de ficar artificial e saí tranquila: tudo foi feito aos poucos, respeitando o meu rosto. Voltei para a manutenção sem pensar duas vezes.",
  },
  {
    name: "Beatriz Martins",
    text: "A avaliação foi detalhada e sem empurrar procedimento. Saí com um plano claro, prazos combinados e a sensação de estar em boas mãos.",
  },
  {
    name: "Renata Santos",
    text: "Equipe atenciosa do agendamento ao pós-procedimento. O espaço é lindo, o atendimento é pontual e o resultado ficou do jeito que eu imaginava.",
  },
] as const;

const faqs = [
  {
    question: "Como funciona a avaliação individualizada?",
    answer:
      "A conversa considera seus objetivos, histórico e necessidades. As possibilidades e indicações são explicadas antes de qualquer decisão.",
  },
  {
    question: "Quantas sessões são necessárias?",
    answer:
      "A quantidade varia conforme o protocolo indicado e a avaliação individual. O plano é conversado com você, sem definir um número fechado antes da análise.",
  },
  {
    question: "Há contraindicações?",
    answer:
      "Gestação, alergias e condições de saúde são avaliadas individualmente. Informe seu histórico à equipe para que a indicação seja feita com cuidado.",
  },
  {
    question: "Como é a recuperação?",
    answer:
      "Os cuidados e o retorno são orientados conforme o procedimento e a avaliação individual, sem prazo de recuperação garantido.",
  },
  {
    question: "Os procedimentos doem?",
    answer:
      "O desconforto varia conforme a técnica, a região e a sensibilidade de cada pessoa. As medidas de conforto são conversadas antes do procedimento.",
  },
  {
    question: "Como funcionam os preços e o parcelamento?",
    answer:
      "Os valores e as condições de parcelamento são apresentados na avaliação, conforme o plano individual.",
  },
  {
    question: "Como posso agendar?",
    answer:
      "Preencha o formulário desta página para abrir uma mensagem no WhatsApp. Nossa equipe pode conversar com você sobre horários e orientações.",
  },
] as const;

function WhatsAppButton({
  children,
  treatment,
  ariaLabel,
  className = "",
  variant = "primary",
  onClick,
}: {
  children: ReactNode;
  treatment?: string;
  ariaLabel?: string;
  className?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
}) {
  const href = buildWhatsAppUrl({
    name: "",
    phone: "",
    treatment: treatment ?? "Agendar uma avaliação",
    notes: "",
  });
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        variant === "primary"
          ? "border-black bg-black text-white hover:bg-white hover:text-black"
          : "border-black bg-white text-black hover:bg-black hover:text-white"
      } ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
    </a>
  );
}

function Carousel({
  label,
  children,
  className = "",
  slideClassName = "",
  total,
}: {
  label: string;
  children: (index: number) => ReactNode;
  className?: string;
  slideClassName?: string;
  total: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const updateActive = () => {
    const track = trackRef.current;
    if (!track) return;
    const slides = Array.from(track.children);
    if (!slides.length) return;
    const trackLeft = track.getBoundingClientRect().left;
    let closest = 0;
    let distance = Number.POSITIVE_INFINITY;
    slides.forEach((slide, index) => {
      const currentDistance = Math.abs(slide.getBoundingClientRect().left - trackLeft);
      if (currentDistance < distance) {
        distance = currentDistance;
        closest = index;
      }
    });
    setActive(closest);
  };

  const goTo = (index: number) => {
    const track = trackRef.current;
    const slide = track?.children.item(index) as HTMLElement | null;
    if (!track || !slide) return;
    const left =
      slide.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    track.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
    setActive(index);
  };

  return (
    <div className={className}>
      <div
        ref={trackRef}
        role="region"
        aria-label={label}
        className="scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 pb-3"
        onScroll={updateActive}
      >
        {Array.from({ length: total }, (_, index) => (
          <div key={index} className={`box-border min-w-0 shrink-0 snap-start ${slideClassName}`}>
            {children(index)}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Slide anterior em ${label}`}
            onClick={() => goTo(Math.max(0, active - 1))}
            disabled={active === 0}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label={`Próximo slide em ${label}`}
            onClick={() => goTo(Math.min(total - 1, active + 1))}
            disabled={active >= total - 1}
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
        <div
          className="flex items-center gap-2"
          role="group"
          aria-label={`Selecionar slide de ${label}`}
        >
          {Array.from({ length: total }, (_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Ir para slide ${index + 1} de ${label}`}
              aria-current={active === index ? "true" : undefined}
              onClick={() => goTo(index)}
              className={`size-2.5 rounded-full transition-colors ${
                active === index ? "bg-primary" : "bg-border hover:bg-muted-foreground"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const navigation = [
  ["Tratamentos", "#procedimentos"],
  ["Resultados", "#resultados"],
  ["Como funciona", "#como-funciona"],
  ["Sobre", "#sobre"],
  ["Equipe", "#equipe"],
  ["Depoimentos", "#depoimentos"],
  ["FAQ", "#faq"],
  ["Contato", "#contato"],
] as const;

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div className="mx-auto max-w-[1400px] border-b border-border bg-white text-foreground shadow-sm">
        <div
          className={`${CONTAINER} grid h-16 grid-cols-[1fr_auto] items-center lg:grid-cols-[auto_1fr_auto]`}
        >
          <a href="#inicio" aria-label="Clínica Aura — início" className="justify-self-start">
            <img src="/media/aura-logo.svg" alt="Clínica Aura" className="h-8 w-auto sm:h-9" />
          </a>
          <nav aria-label="Navegação principal" className="hidden lg:flex lg:justify-center">
            <ul className="flex items-center gap-3 xl:gap-4">
              {navigation.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-xs whitespace-nowrap hover:underline xl:text-[0.8125rem]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center justify-end gap-2">
            <WhatsAppButton className="!hidden px-5 lg:!inline-flex">
              Agendar avaliação
            </WhatsAppButton>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((value) => !value)}
              className="flex size-10 items-center justify-center rounded-full lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav
            id="menu-mobile"
            aria-label="Menu"
            className="border-t border-border bg-background px-5 pb-5 text-foreground"
          >
            <ul className="grid sm:grid-cols-2">
              {navigation.map(([label, href]) => (
                <li key={href} className="border-b border-border">
                  <a
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-base"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="scroll-mt-24 bg-background pt-[5.5rem]">
      <div
        className={`${CONTAINER} grid items-center gap-7 pb-8 pt-5 sm:gap-10 sm:pb-10 lg:grid-cols-2 lg:gap-16 lg:py-12`}
      >
        <div className="flex min-w-0 flex-col items-start gap-5 sm:gap-6">
          <span className="text-sm font-medium text-muted-foreground">
            Clínica Aura · Estética avançada
          </span>
          <h1 className="type-display max-w-xl break-words text-foreground">
            Beleza natural, com plano feito para você
          </h1>
          <p className="max-w-lg text-base leading-7 text-muted-foreground">
            Medicina estética personalizada em Cerqueira César, São Paulo.
          </p>
          <WhatsAppButton className="w-full sm:w-auto">Agendar avaliação</WhatsAppButton>
        </div>
        <div className="min-w-0">
          <BeforeAfter
            beforeSrc="/media/resultado-antes.jpg"
            afterSrc="/media/resultado-depois.jpg"
            beforeAlt="Comparação antes do cuidado"
            afterAlt="Comparação depois do cuidado"
          />
        </div>
      </div>
    </section>
  );
}

function TrustBand() {
  const items = [
    { value: "5,0 no Google · 128 avaliações", stars: true },
    { value: "10 anos de experiência" },
    { value: "+5 mil pacientes atendidos" },
    { value: "Responsável técnica com registro profissional · CRM-SP 148.372" },
  ] as const;

  return (
    <section aria-label="Informações da clínica" className="bg-neutral-950 py-6 text-white sm:py-8">
      <ul className={`${CONTAINER} grid grid-cols-2 gap-5 text-center md:grid-cols-4 md:gap-6`}>
        {items.map((item) => (
          <li key={item.value} className="flex min-w-0 flex-col items-center justify-center gap-2">
            {item.stars ? (
              <span className="flex items-center gap-1" aria-label="5 estrelas">
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} className="size-4 fill-white text-white" aria-hidden="true" />
                ))}
              </span>
            ) : null}
            <span className="type-small">{item.value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Procedures() {
  const { openBooking } = useBooking();

  return (
    <section id="procedimentos" className="scroll-mt-24 bg-card py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Tratamentos" title="Caminhos de cuidado para diferentes objetivos">
          Cada recomendação começa com uma conversa e uma avaliação individual.
        </SectionHeading>
      </div>
      <div className="procedures-mosaic mt-8 grid grid-cols-1 lg:mt-12 lg:grid-cols-3">
        {CONVERSION_TREATMENTS.map((treatment) => (
          <article key={treatment.title} className="group relative aspect-[4/3] overflow-hidden">
            <img
              src={treatment.image}
              alt={treatment.alt}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-calm group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-scrim-card" aria-hidden="true" />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-5 text-white sm:p-7">
              <h3 className="type-title">{treatment.title}</h3>
              <p className="mt-2 max-w-md text-base leading-6 text-white/85">
                {treatment.description}
              </p>
              <button
                type="button"
                onClick={() => openBooking(treatment.title)}
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white underline underline-offset-4 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-white"
              >
                Saiba mais
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="resultados" className="scroll-mt-24 bg-background py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Resultados e antes e depois" title="Cada cuidado é individual">
          Veja as áreas de cuidado e converse com a equipe sobre uma avaliação personalizada.
        </SectionHeading>
        <Carousel
          label="resultados e áreas de cuidado"
          total={resultSlides.length}
          className="mt-8"
          slideClassName="w-[82%] sm:w-[47%] lg:basis-[calc((100%-3rem)/4)]"
        >
          {(index) => {
            const slide = resultSlides[index];
            return (
              <figure className="h-full min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
                {slide.beforeAfter ? (
                  <div className="grid grid-cols-2">
                    <div className="relative min-w-0">
                      <img
                        src="/media/resultado-antes.jpg"
                        alt="Antes"
                        loading="lazy"
                        className="aspect-[2/3] w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-black">
                        Antes
                      </span>
                    </div>
                    <div className="relative min-w-0">
                      <img
                        src="/media/resultado-depois.jpg"
                        alt="Depois"
                        loading="lazy"
                        className="aspect-[2/3] w-full object-cover"
                      />
                      <span className="absolute top-3 right-3 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-black">
                        Depois
                      </span>
                    </div>
                  </div>
                ) : (
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                )}
                <figcaption className="px-4 py-3 text-sm font-medium text-foreground">
                  {slide.label}
                </figcaption>
              </figure>
            );
          }}
        </Carousel>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">
          Resultados individuais variam. A avaliação individual define o plano de cada paciente.
        </p>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    ["01", "Avaliação individual", "Conversamos sobre objetivos, histórico e necessidades."],
    ["02", "Plano personalizado", "Explicamos possibilidades e definimos um cuidado adequado."],
    ["03", "Procedimento com acompanhamento", "Você recebe orientações claras antes e depois."],
    [
      "04",
      "Retorno e manutenção",
      "Acompanhamos a evolução e ajustamos o plano quando necessário.",
    ],
  ] as const;

  return (
    <section id="como-funciona" className="scroll-mt-24 bg-card py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Como funciona" title="Quatro etapas de cuidado" />
        <ol className="mt-8 grid items-stretch gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {steps.map(([number, title, text]) => (
            <li
              key={number}
              className="flex h-full min-w-0 flex-col rounded-2xl border border-border bg-background p-6"
            >
              <span className="type-small text-muted-foreground">{number}</span>
              <h3 className="type-title mt-4 min-h-[3.25rem] break-words text-foreground">
                {title}
              </h3>
              <p className="type-body mt-3 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Structure() {
  return (
    <section id="estrutura" className="scroll-mt-24 bg-background py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Estrutura" title="Espaços preparados para acolher">
          Ambientes tranquilos para conversar, planejar e receber cada pessoa com cuidado.
        </SectionHeading>
        <Carousel
          label="estrutura e ambientes da clínica"
          total={structurePhotos.length}
          className="mt-8"
          slideClassName="w-[82%] sm:w-[47%] lg:basis-[calc((100%-3rem)/4)]"
        >
          {(index) => {
            const photo = structurePhotos[index];
            return (
              <figure className="h-full min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="px-4 py-3 text-base font-medium text-foreground">
                  {photo.title}
                </figcaption>
              </figure>
            );
          }}
        </Carousel>
      </div>
    </section>
  );
}

function AboutTeam() {
  return (
    <section id="sobre" className="scroll-mt-24 bg-card py-14 sm:py-20">
      <div className={CONTAINER}>
        <div className="max-w-3xl">
          <span className="text-sm font-medium text-muted-foreground">Sobre</span>
          <h2 className="type-headline mt-3 text-foreground">Cuidado atento, com naturalidade</h2>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            A Dra. Helena Prado e a equipe da Clínica Aura recebem cada pessoa com escuta e atenção
            às suas necessidades. Cada plano começa com uma avaliação cuidadosa, informação clara e
            espaço para tirar dúvidas.
          </p>
        </div>
        <div
          id="equipe"
          className="mt-10 grid scroll-mt-24 items-stretch gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3"
        >
          {team.map((member) => (
            <article
              key={member.name}
              className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-background"
            >
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden bg-neutral-100">
                <img
                  src={member.image}
                  alt={member.alt}
                  loading="lazy"
                  className={`size-full object-cover ${"imagePosition" in member ? member.imagePosition : "object-center"}`}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="min-w-0 break-words text-xl leading-snug font-medium text-foreground sm:text-2xl">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-muted-foreground">{member.role}</p>
                <p className="mt-3 text-base leading-7 text-foreground">{member.education}</p>
                {"registration" in member ? (
                  <p className="mt-auto pt-3 text-sm text-muted-foreground">
                    {member.registration}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ name, text }: { name: string; text: string }) {
  return (
    <article className="flex h-full min-w-0 flex-col rounded-2xl border border-border bg-background p-5 sm:p-6">
      <div role="img" aria-label="5 de 5 estrelas" className="text-sm tracking-widest text-black">
        ★★★★★
      </div>
      <blockquote className="type-body mt-4 flex-1 text-foreground">“{text}”</blockquote>
      <footer className="mt-5 border-t border-border pt-4">
        <p className="type-small text-foreground">{name}</p>
        <p className="type-small mt-1 text-muted-foreground">via Google · avaliação de paciente</p>
      </footer>
    </article>
  );
}

function Testimonials() {
  return (
    <section id="depoimentos" className="scroll-mt-24 bg-background py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Depoimentos" title="Relatos de cuidado e atenção" />
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="text-3xl font-medium text-foreground">5,0</span>
          <span className="flex gap-0.5" role="img" aria-label="5 de 5 estrelas">
            {Array.from({ length: 5 }, (_, index) => (
              <Star key={index} className="size-4 fill-black text-black" aria-hidden="true" />
            ))}
          </span>
          <span className="text-sm text-muted-foreground">128 avaliações no Google</span>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Cl%C3%ADnica+Aura"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-foreground underline underline-offset-4"
          >
            Avaliações no Google
          </a>
        </div>
        <Carousel
          label="depoimentos"
          total={reviews.length}
          className="mt-8"
          slideClassName="w-[88%] sm:w-[47%] lg:basis-[calc((100%-2rem)/3)]"
        >
          {(index) => <ReviewCard name={reviews[index].name} text={reviews[index].text} />}
        </Carousel>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-card py-14 sm:py-20">
      <div className={`${CONTAINER} max-w-4xl`}>
        <SectionHeading eyebrow="Dúvidas frequentes" title="Perguntas antes da sua avaliação" />
        <div className="mt-8 divide-y divide-border border-y border-border">
          {faqs.map(({ question, answer }) => (
            <details key={question} className="group py-1">
              <summary className="type-title flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-foreground marker:hidden focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
                <span className="min-w-0 break-words">{question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-2xl font-light transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="type-body pb-5 pr-10 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section id="agendamento" className="scroll-mt-24 bg-background py-14 sm:py-20">
      <div className={CONTAINER}>
        <div className="mx-auto max-w-2xl rounded-2xl border border-border bg-white p-5 sm:p-8 lg:p-10">
          <span className="text-sm font-medium text-muted-foreground">Próximo passo</span>
          <h2 className="type-headline mt-3 text-foreground">
            Vamos conversar sobre o seu cuidado?
          </h2>
          <p className="mt-3 text-base leading-7 text-muted-foreground">
            Preencha seus dados. A mensagem será preparada no WhatsApp, sem envio de dados a um
            servidor.
          </p>
          <div className="mt-7">
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-card py-12 sm:py-16">
      <div
        className={`${CONTAINER} flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center`}
      >
        <div>
          <span className="text-sm font-medium text-muted-foreground">
            Um próximo passo, no seu tempo
          </span>
          <h2 className="type-headline mt-2 text-foreground">Fale com a equipe pelo WhatsApp</h2>
        </div>
        <WhatsAppButton>Agendar avaliação</WhatsAppButton>
      </div>
    </section>
  );
}

function Contact() {
  const [legal, setLegal] = useState<"privacidade" | "termos" | null>(null);
  const [showFloating, setShowFloating] = useState(false);
  const floatingRef = useRef<HTMLAnchorElement>(null);
  const directWhatsappUrl = buildWhatsAppUrl({
    name: "",
    phone: "",
    treatment: "Agendar uma avaliação",
    notes: "",
  });

  useEffect(() => {
    const updateFloating = () => {
      const desktop = window.matchMedia("(min-width: 768px)").matches;
      const pastHero = window.scrollY > 560;
      let overlapsContent = false;

      if (!desktop && pastHero) {
        const button = floatingRef.current;
        if (button) {
          const previousPointerEvents = button.style.pointerEvents;
          button.style.pointerEvents = "none";
          const inset = window.innerWidth >= 640 ? 24 : 16;
          const x = window.innerWidth - inset - 24;
          const y = window.innerHeight - inset - 24;
          const target = document.elementFromPoint(x, y);
          const text = document.caretRangeFromPoint?.(x, y)?.startContainer;
          overlapsContent =
            (text?.nodeType === Node.TEXT_NODE && Boolean(text.textContent?.trim())) ||
            Boolean(target?.closest("a, button, input, textarea, select, iframe, footer"));
          button.style.pointerEvents = previousPointerEvents;
        }
      }

      setShowFloating(desktop || (pastHero && !overlapsContent));
    };

    updateFloating();
    window.addEventListener("scroll", updateFloating, { passive: true });
    window.addEventListener("resize", updateFloating);
    return () => {
      window.removeEventListener("scroll", updateFloating);
      window.removeEventListener("resize", updateFloating);
    };
  }, []);

  return (
    <>
      <section id="contato" className="scroll-mt-24 bg-white py-14 sm:py-20">
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex min-w-0 flex-col items-start">
            <img src="/media/aura-logo.svg" alt="Clínica Aura" className="mb-8 h-10 w-auto" />
            <span className="text-sm font-medium text-muted-foreground">Fale conosco</span>
            <h2 className="type-headline mt-3 max-w-lg text-foreground">Vamos cuidar de você</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
              Converse com nossa equipe e conheça as possibilidades de cuidado.
            </p>
            <ul className="mt-7 flex flex-col gap-4 text-base leading-7 text-foreground">
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0" aria-hidden="true" />
                <a href={CLINIC.phoneHref} className="underline underline-offset-4">
                  Telefone · {CLINIC.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <WhatsAppIcon className="size-4 shrink-0" />
                <a
                  ref={floatingRef}
                  href={directWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  WhatsApp · {CLINIC.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <a href={`mailto:${CLINIC.email}`} className="underline underline-offset-4">
                  {CLINIC.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                <span>{LOCATION.fullAddress}</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="size-4 shrink-0" aria-hidden="true" />
                <a
                  href={`https://www.instagram.com/${CLINIC.instagramUser}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  @{CLINIC.instagramUser}
                </a>
              </li>
              {LOCATION.hours.map((item) => (
                <li key={item.days} className="text-sm text-muted-foreground">
                  {item.days} · {item.time}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex min-w-0 flex-col gap-4">
            <h3 className="text-xl font-medium text-foreground sm:text-2xl">Como chegar</h3>
            <div className="min-h-[320px] overflow-hidden rounded-2xl border border-border bg-card sm:min-h-[420px]">
              <iframe
                title={`Mapa de localização da ${CLINIC.name}`}
                src={mapsEmbedUrl()}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="block min-h-[320px] w-full border-0 sm:min-h-[420px]"
              />
            </div>
            <a
              href={mapsDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-black px-5 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <MapPin className="size-4" aria-hidden="true" />
              Abrir mapa e obter rota
            </a>
          </div>
        </div>
        <footer
          className={`${CONTAINER} mt-12 border-t border-border pt-6 pb-24 text-sm text-muted-foreground`}
        >
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex flex-col items-start gap-3">
              <img src="/media/aura-logo.svg" alt="Clínica Aura" className="h-8 w-auto" />
              <p>{LOCATION.fullAddress}</p>
              <a href={`mailto:${CLINIC.email}`} className="underline underline-offset-4">
                {CLINIC.email}
              </a>
              <a href={CLINIC.phoneHref} className="underline underline-offset-4">
                Telefone · {CLINIC.phone}
              </a>
              <a
                href={directWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                WhatsApp · {CLINIC.phone}
              </a>
              <a
                href={`https://www.instagram.com/${CLINIC.instagramUser}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 underline underline-offset-4"
              >
                <Instagram className="size-4" aria-hidden="true" />@{CLINIC.instagramUser}
              </a>
              <p>{CLINIC.hours}</p>
              <p>Dra. Helena Prado · CRM-SP 148.372 · responsável técnica</p>
            </div>
            <nav aria-label="Navegação do rodapé" className="grid grid-cols-2 gap-3">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="hover:text-foreground">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex flex-col items-start gap-3 md:items-end">
              <button
                type="button"
                onClick={() => setLegal("privacidade")}
                className="cursor-pointer hover:text-foreground"
              >
                Privacidade
              </button>
              <button
                type="button"
                onClick={() => setLegal("termos")}
                className="cursor-pointer hover:text-foreground"
              >
                Termos
              </button>
              <p className="text-left md:text-right">
                © {new Date().getFullYear()} {CLINIC.name}. Todos os direitos reservados.
              </p>
            </div>
          </div>
        </footer>
      </section>
      {legal ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLegal(null);
          }}
        >
          <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-6 text-foreground sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <h2 id="legal-title" className="type-title">
                {legal === "privacidade" ? "Política de Privacidade" : "Termos de Uso"}
              </h2>
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => setLegal(null)}
                className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-5 text-base leading-7 text-muted-foreground">
              {legal === "privacidade"
                ? "As informações enviadas pelo site são utilizadas apenas para atendimento e contato solicitados. Dados pessoais não são vendidos e podem ser solicitados para atualização ou exclusão pelos canais da clínica."
                : "As informações deste site são informativas e não substituem avaliação clínica individual. Procedimentos, indicações e resultados podem variar conforme cada pessoa."}
            </p>
          </div>
        </div>
      ) : null}
      <a
        href={directWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Clínica Aura pelo WhatsApp"
        aria-hidden={!showFloating}
        tabIndex={showFloating ? 0 : -1}
        className={`fixed right-5 bottom-5 z-40 flex size-12 items-center justify-center rounded-full bg-black text-white shadow-lg transition-[opacity,transform] duration-300 hover:scale-105 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:right-8 sm:bottom-8 ${
          showFloating ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <WhatsAppIcon className="size-6" />
      </a>
    </>
  );
}

export function RenatoStructure() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustBand />
        <Procedures />
        <Results />
        <HowItWorks />
        <Structure />
        <AboutTeam />
        <Testimonials />
        <FAQ />
        <BookingSection />
        <FinalCta />
        <Contact />
      </main>
    </>
  );
}
