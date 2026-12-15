/* eslint-disable */
import { getRouteApi, Link } from "@tanstack/react-router";
import {
  CalendarDays,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Navigation,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  UserRoundCheck,
  UsersRound,
} from "lucide-react";
import { useRef, useState, type ReactNode } from "react";

import { CLINIC, LOCATION, mapsDirectionsUrl, mapsEmbedUrl } from "@/config/clinica";

import { buildWhatsAppUrl, useBooking } from "./booking";
import {
  BEFORE_AFTER_PHOTOS,
  CLINIC_PHOTOS,
  DOCTOR,
  FAQS,
  TESTIMONIALS,
  TREATMENTS,
  type TreatmentCategory,
} from "./content";
import { GoogleReviews, Stars } from "./google-reviews";
import { WhatsAppIcon } from "./whatsapp-icon";
import { pillButtonVariants } from "./pill-button";
import { revealDelay } from "./reveal";
import { CONTAINER } from "./section-heading";

const routeApi = getRouteApi("/");

function BookButton({ treatment, className = "" }: { treatment?: string; className?: string }) {
  const { openBooking } = useBooking();
  return (
    <button
      type="button"
      onClick={() => openBooking(treatment)}
      className={`${pillButtonVariants({ variant: "primary" })} ${className}`}
    >
      Agendar avaliação
    </button>
  );
}

function WhatsAppLink({
  className = "",
  showPhone = true,
}: {
  className?: string;
  showPhone?: boolean;
}) {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`${pillButtonVariants({ variant: "primary" })} ${className}`}
    >
      <WhatsAppIcon className="size-5" />
      WhatsApp{showPhone ? ` ${CLINIC.phone}` : ""}
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="type-eyebrow inline-flex items-center gap-3 text-muted-foreground">
      <span className="h-px w-8 bg-foreground/30" />
      {children}
    </span>
  );
}

export function ReferenceHome() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Treatments />
      <BeforeAfterCarousel />
      <Evaluation />
      <Technology />
      <CareMethod />
      <Protocols />
      <Team />
      <Testimonials />
      <Faq />
      <FinalCta />
      <LocationSection />
      <FloatingWhatsApp />
    </>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="scroll-mt-24 bg-background pt-20 pb-10 sm:pt-28 sm:pb-6 lg:flex lg:h-[100svh] lg:items-center lg:justify-center lg:p-0"
    >
      <div className={`${CONTAINER} !max-w-[1400px]`}>
        <div className="grid overflow-hidden rounded-[24px] border border-border bg-secondary lg:min-h-[560px] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="reveal flex flex-col justify-center px-5 py-6 text-foreground sm:px-10 sm:py-12 lg:px-14">
            <Eyebrow>Cuidado individualizado</Eyebrow>
            <h1 className="type-display mt-3 max-w-2xl text-foreground sm:mt-7">
              Naturalidade, cuidado e precisão em cada detalhe
            </h1>
            <p className="mt-4 font-medium text-foreground">
              Estética facial e corporal em São Paulo
            </p>
            <p className="type-body mt-2 max-w-lg text-muted-foreground">
              Avaliação individual e cuidados pensados para respeitar seus objetivos.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row">
              <WhatsAppLink className="w-full px-5 sm:w-auto" showPhone={false} />
              <a
                href="#tratamentos"
                className={`${pillButtonVariants({ variant: "outline" })} w-full px-5 sm:w-auto`}
              >
                Ver tratamentos
              </a>
            </div>
          </div>
          <div className="relative h-[220px] px-5 pb-5 sm:h-[300px] lg:h-auto lg:px-0 lg:pb-0">
            <div className="absolute inset-y-0 right-5 left-5 overflow-hidden rounded-[1.5rem] border border-border bg-muted sm:inset-y-8 sm:right-[-3%] sm:left-5 lg:inset-y-10 lg:left-0 lg:right-[-8%] lg:rounded-t-full">
              <img
                src="/media/hero-poster.jpg"
                alt="Ambiente de atendimento da clínica"
                className="size-full object-cover object-[54%_50%]"
                width={1200}
                height={1500}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  const items = [
    { icon: Star, label: "5,0 no Google · 128 avaliações", detail: "Avaliações de pacientes" },
    { icon: CalendarDays, label: "10 anos", detail: "de atuação" },
    { icon: UsersRound, label: "+5 mil", detail: "pacientes atendidos" },
    { icon: ShieldCheck, label: "Responsável técnica", detail: "com registro profissional" },
  ];

  return (
    <section
      aria-label="Indicadores de confiança"
      className="border-y border-border bg-secondary py-5 sm:py-6"
    >
      <div className={`${CONTAINER} grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6`}>
        {items.map(({ icon: Icon, label, detail }) => (
          <div key={label} className="flex items-start gap-3 px-1 sm:items-center sm:px-2">
            <Icon className="mt-0.5 size-5 shrink-0 text-foreground sm:mt-0" aria-hidden="true" />
            <p className="text-foreground">
              <span className="type-small block">{label}</span>
              <span className="type-body text-muted-foreground">{detail}</span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Treatments() {
  const { categoria } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const { openBooking } = useBooking();
  const active: TreatmentCategory | "facial" | "corporal" = categoria ?? "facial";
  const visible = TREATMENTS.filter((item) => item.category === active);
  const facialExtras = [
    {
      title: "Limpeza de pele",
      description: "Cuidado personalizado para higienização e preparação da pele.",
      icon: Sparkles,
    },
    {
      title: "Microagulhamento",
      description: "Técnica avaliada conforme a qualidade e os objetivos da pele.",
      icon: Stethoscope,
    },
    {
      title: "Peeling",
      description: "Opções de renovação superficial definidas na avaliação.",
      icon: Sparkles,
    },
    {
      title: "Skinbooster",
      description: "Cuidado hidratante avaliado conforme as características da pele.",
      icon: Stethoscope,
    },
    {
      title: "Laser facial",
      description: "Tecnologia facial indicada após análise individual.",
      icon: Sparkles,
    },
    {
      title: "Ultrassom facial",
      description: "Recurso tecnológico avaliado para objetivos faciais selecionados.",
      icon: Stethoscope,
    },
    {
      title: "Cuidado preventivo",
      description: "Orientações personalizadas para manter a rotina da pele.",
      icon: Sparkles,
    },
  ];
  const corporalExtras = [
    {
      title: "Cuidado corporal",
      description: "Protocolos personalizados para áreas e objetivos corporais.",
      icon: UserRoundCheck,
    },
  ];
  const select = (value: "facial" | "corporal") => {
    void navigate({ to: ".", search: { categoria: value }, replace: true, resetScroll: false });
  };

  return (
    <section id="tratamentos" className="scroll-mt-24 bg-background py-12 sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal mx-auto flex max-w-2xl flex-col items-center text-center">
          <Eyebrow>Tratamentos</Eyebrow>
          <h2 className="type-headline mt-4 text-foreground">Cuidados para rosto e corpo</h2>
          <p className="type-body mt-4 text-muted-foreground">
            Escolha uma área para conhecer opções que podem ser indicadas após uma avaliação
            individual.
          </p>
        </div>
        <div
          role="tablist"
          aria-label="Categorias de tratamento"
          className="mx-auto mt-8 flex w-fit rounded-full border border-border bg-card p-1"
        >
          {(["facial", "corporal"] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={active === value}
              onClick={() => select(value)}
              className={`h-11 cursor-pointer rounded-full px-7 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring ${
                active === value
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {value === "facial" ? "Facial" : "Corporal"}
            </button>
          ))}
        </div>

        <ul
          className={`mt-8 grid gap-4 md:grid-cols-2 ${
            active === "facial" ? "lg:grid-cols-5" : "lg:grid-cols-4"
          }`}
        >
          {visible
            .slice(0, 1)
            .concat(visible.slice(1))
            .map((item, index) => (
              <li key={item.slug} className="reveal min-w-0" style={revealDelay(index * 70)}>
                <article className="flex h-full min-h-[260px] flex-col rounded-[20px] border border-border bg-card p-5">
                  <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-foreground">
                    <Sparkles className="size-5" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h3 className="type-title mt-6 text-foreground">{item.title}</h3>
                  <p className="type-small mt-3 text-muted-foreground">{item.description}</p>
                  <div className="mt-auto pt-6">
                    <Link
                      to="/tratamentos/$slug"
                      params={{ slug: item.slug }}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                    >
                      Saiba mais <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          {(active === "facial" ? facialExtras : corporalExtras).map((item, index) => (
            <li
              key={item.title}
              className="reveal min-w-0"
              style={revealDelay((visible.length + index) * 70)}
            >
              <article className="flex h-full min-h-[260px] flex-col rounded-[20px] border border-border bg-card p-5">
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-foreground">
                  <item.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                </span>
                <h3 className="type-title mt-6 text-foreground">{item.title}</h3>
                <p className="type-small mt-3 text-muted-foreground">{item.description}</p>
                <button
                  type="button"
                  onClick={() => openBooking(item.title)}
                  className="mt-auto pt-6 text-left text-sm font-medium text-foreground underline-offset-4 hover:underline"
                >
                  Consultar na avaliação
                </button>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Evaluation() {
  const steps = [
    ["Escuta e anamnese", "Conversamos sobre objetivos, histórico e condições relevantes."],
    ["Análise da pele e dos objetivos", "Observamos características da pele e expectativas."],
    ["Plano de tratamento personalizado", "Definimos técnicas e cuidados conforme a avaliação."],
    ["Acompanhamento e ajustes", "Orientamos os próximos passos e revisamos a evolução."],
  ];
  return (
    <section id="avaliacao" className="scroll-mt-24 bg-card py-12 sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className="type-headline mt-4 max-w-2xl text-foreground">
            Um cuidado que começa pela escuta
          </h2>
          <p className="type-body mt-4 max-w-2xl text-muted-foreground">
            Cada plano é construído a partir da sua pele, dos seus objetivos e da indicação clínica.
          </p>
        </div>
        <div className="mt-6 grid items-center gap-5 lg:grid-cols-12 lg:gap-6">
          <img
            src="/media/espaco-avaliacao.jpg"
            alt="Sala de avaliação da clínica"
            width={1200}
            height={900}
            loading="lazy"
            className="reveal aspect-[16/10] max-h-[420px] w-full rounded-[20px] object-cover lg:col-span-6"
          />
          <ol className="reveal lg:col-span-6">
            {steps.map(([title, description], index) => (
              <li
                key={title}
                className="grid grid-cols-[auto_1fr] gap-4 border-t border-border py-4 last:border-b"
              >
                <span className="type-eyebrow text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-title text-foreground">{title}</h3>
                  <p className="type-small mt-1 text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function Technology() {
  return (
    <section id="tecnologia" className="scroll-mt-24 bg-secondary py-12 text-foreground sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal grid gap-6 lg:grid-cols-2">
          <div>
            <Eyebrow>Tecnologia</Eyebrow>
            <h2 className="type-headline mt-4 text-foreground">Tecnologia a serviço do cuidado</h2>
          </div>
          <p className="type-body max-w-xl text-muted-foreground lg:justify-self-end">
            Recursos selecionados após avaliação, integrados a protocolos personalizados e
            acompanhamento próximo.
          </p>
        </div>
        <figure className="reveal mt-8 overflow-hidden rounded-[20px] border border-border bg-card">
          <img
            src="/media/tratamento-ultrassom-microfocado.jpg"
            alt="Equipamento utilizado em avaliação e protocolo"
            width={1200}
            height={700}
            loading="lazy"
            className="h-[320px] w-full object-cover sm:h-[430px]"
          />
          <figcaption className="type-small border-t border-border px-5 py-4 text-muted-foreground">
            Tecnologia indicada conforme avaliação individual.
          </figcaption>
        </figure>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {CLINIC.technologies.slice(0, 3).map((technology) => (
            <article
              key={technology.name}
              className="rounded-[20px] border border-border bg-card p-5"
            >
              <h3 className="type-title text-foreground">{technology.name}</h3>
              <p className="type-body mt-2 text-muted-foreground">{technology.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CareMethod() {
  const items = [
    {
      eyebrow: "01",
      title: "Avaliação individual",
      text: "Escuta atenta dos objetivos, análise clínica e orientação transparente sobre o que faz sentido.",
      image: CLINIC_PHOTOS[4].src,
      alt: CLINIC_PHOTOS[4].alt,
    },
    {
      eyebrow: "02",
      title: "Protocolo personalizado",
      text: "Planejamento sob medida, com técnicas, cuidados e próximos passos explicados.",
      image: CLINIC_PHOTOS[6].src,
      alt: CLINIC_PHOTOS[6].alt,
    },
    {
      eyebrow: "03",
      title: "Acompanhamento contínuo",
      text: "Suporte próximo antes e depois do atendimento, com revisões sempre que indicadas.",
      image: CLINIC_PHOTOS[5].src,
      alt: CLINIC_PHOTOS[5].alt,
    },
  ];
  return (
    <section id="como-funciona" className="scroll-mt-24 bg-background py-12 sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal text-center">
          <Eyebrow>Método Aura</Eyebrow>
          <h2 className="type-headline mt-4 text-foreground">Cuidado em cada etapa</h2>
        </div>
        <div className="mt-6 space-y-6 sm:mt-6 sm:space-y-8">
          {items.map((item, index) => (
            <article
              key={item.title}
              className="reveal grid items-center gap-6 md:grid-cols-12 md:gap-8"
            >
              <img
                src={item.image}
                alt={item.alt}
                width={900}
                height={650}
                loading="lazy"
                className={`aspect-[16/10] max-h-[420px] w-full rounded-[20px] object-cover md:col-span-6 ${
                  index % 2 ? "md:order-2" : ""
                }`}
              />
              <div
                className={`md:col-span-5 ${index % 2 ? "md:col-start-1 md:row-start-1" : "md:col-start-8"}`}
              >
                <span className="type-eyebrow text-muted-foreground">{item.eyebrow}</span>
                <h3 className="type-title mt-3 text-foreground">{item.title}</h3>
                <p className="type-body mt-3 text-muted-foreground">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Protocols() {
  const programs = [
    [
      "Cuidado facial essencial",
      "Limpeza, análise e planejamento de cuidados faciais.",
      "/media/tratamento-toxina-botulinica.jpg",
    ],
    [
      "Protocolo de rejuvenescimento",
      "Cuidado personalizado voltado à qualidade e aparência da pele.",
      "/media/tratamento-bioestimuladores-colageno.jpg",
    ],
    [
      "Equilíbrio facial",
      "Plano para observar contorno e proporções com naturalidade.",
      "/media/tratamento-harmonizacao-sutil.jpg",
    ],
    [
      "Cuidado corporal suave",
      "Programa voltado à firmeza e textura em áreas selecionadas.",
      "/media/tratamento-bioestimulacao-corporal.jpg",
    ],
    [
      "Sustentação corporal",
      "Plano individualizado com recursos indicados pela avaliação.",
      "/media/banner-pele-natural.jpg",
    ],
    [
      "Bem-estar corporal",
      "Atendimento personalizado para cuidado de leveza e textura.",
      "/media/tratamento-revitalizacao-drenagem.jpg",
    ],
  ];
  return (
    <section id="protocolos" className="scroll-mt-24 border-y border-border bg-card py-12 sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal text-center">
          <Eyebrow>Protocolos</Eyebrow>
          <h2 className="type-headline mt-4 text-foreground">Programas de cuidado</h2>
          <p className="type-body mt-4 text-muted-foreground">
            Opções apresentadas como referências para uma avaliação individual.
          </p>
        </div>
        <div className="mt-8 grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map(([title, description, image], index) => (
            <article
              key={title}
              className="reveal flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-background"
              style={revealDelay(index * 60)}
            >
              <img
                src={image}
                alt={`Atendimento de ${title}`}
                width={900}
                height={600}
                loading="lazy"
                className="h-40 w-full object-cover"
              />
              <div className="flex h-full flex-col p-5">
                <h3 className="type-title line-clamp-2 min-h-[3.25rem] text-balance text-foreground sm:min-h-[3.9rem]">
                  {title}
                </h3>
                <p className="type-body mt-2 text-muted-foreground">{description}</p>
                <p className="type-small mt-auto border-t border-border pt-4 text-muted-foreground">
                  Encontros e valores definidos na avaliação
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-5 text-center">
          <p className="type-small text-muted-foreground">
            O plano completo é definido depois da análise individual.
          </p>
          <BookButton />
        </div>
      </div>
    </section>
  );
}

function BeforeAfterCarousel() {
  const photo = BEFORE_AFTER_PHOTOS[0];
  return (
    <section id="antes-depois" className="scroll-mt-24 bg-background py-12 sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal">
          <Eyebrow>Antes e depois</Eyebrow>
          <h2 className="type-headline mt-4 text-foreground">Resultados de cuidado</h2>
          <p className="type-small mt-4 max-w-2xl text-muted-foreground">
            Resultados individuais variam. A avaliação individual define o plano de cada paciente.
          </p>
        </div>
        <figure className="reveal mx-auto mt-8 max-w-3xl">
          <div className="grid grid-cols-2 overflow-hidden rounded-[20px] border border-border">
            <div className="relative">
              <img
                src={photo.before}
                alt="Paciente antes do cuidado"
                width={700}
                height={900}
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px]"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground">
                Antes
              </span>
            </div>
            <div className="relative border-l border-border">
              <img
                src={photo.after}
                alt="Paciente após o cuidado"
                width={700}
                height={900}
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[420px]"
              />
              <span className="absolute right-3 bottom-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground">
                Depois
              </span>
            </div>
          </div>
          <figcaption className="mt-3 text-xs text-muted-foreground">
            Comparativo do cuidado facial.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

export function Team() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) =>
    ref.current?.scrollBy({ left: direction * 280, behavior: "smooth" });
  const roles = [
    {
      name: "Dra. Sofia Mendes",
      role: "Dermatologia · estética facial",
      focus: "CRM-SP 162.845",
      initials: "SM",
      photo: "/media/galeria-1.jpg",
    },
    {
      name: "Marina Duarte",
      role: "Biomedicina estética · protocolos corporais",
      focus: "CRBM-SP 18.472",
      initials: "MD",
    },
    {
      name: "Paula Ribeiro",
      role: "Fisioterapia dermatofuncional · pós-procedimento",
      focus: "CREFITO-SP 284.913",
      initials: "PR",
    },
    {
      name: "Larissa Campos",
      role: "Estética facial e corporal",
      focus: "Limpeza de pele e peeling",
      initials: "LC",
    },
  ];
  return (
    <section
      id="equipe"
      className="scroll-mt-24 border-y border-border bg-secondary py-12 sm:py-16"
    >
      <div className={CONTAINER}>
        <div className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-6 lg:justify-start">
            <img
              src={DOCTOR.photo}
              alt={DOCTOR.name}
              className="h-[280px] w-[220px] rounded-[24px] border border-border object-cover object-center"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="type-eyebrow inline-flex rounded-full border border-border px-4 py-2 text-muted-foreground">
              Profissional responsável
            </span>
            <h2 className="type-headline mt-6 text-foreground">Dra. Helena Prado</h2>
            <p className="type-body mt-3 text-muted-foreground">
              {DOCTOR.specialty} · {DOCTOR.registration}
            </p>
          </div>
        </div>
        <div className="mt-8 flex items-end justify-between">
          <h3 className="type-title text-foreground">Equipe</h3>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              aria-label="Anterior"
              onClick={() => scroll(-1)}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-background"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Próximo"
              onClick={() => scroll(1)}
              className="flex size-11 items-center justify-center rounded-full border border-border bg-background"
            >
              <ArrowRight className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div
          ref={ref}
          className="scrollbar-none -mx-5 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:-mx-8 sm:px-8 sm:scroll-px-8"
        >
          {roles.map((member) => (
            <article
              key={member.name}
              className="w-[78vw] shrink-0 snap-start rounded-[20px] border border-border bg-card p-5 sm:w-[280px]"
            >
              {member.photo ? (
                <img
                  src={member.photo}
                  alt={member.name}
                  className="mb-4 h-20 w-20 rounded-full border border-neutral-200 object-cover object-center"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="mb-4 flex size-20 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-sm font-semibold text-black"
                >
                  {member.initials}
                </div>
              )}
              <h4 className="type-title text-foreground">{member.name}</h4>
              <p className="type-small mt-1 text-muted-foreground">{member.role}</p>
              <p className="type-small mt-2 text-muted-foreground">{member.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="depoimentos" className="scroll-mt-24 bg-background py-12 sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal flex flex-col items-center text-center">
          <Eyebrow>Depoimentos</Eyebrow>
          <h2 className="type-headline mt-4 text-foreground">Experiências compartilhadas</h2>
          <div className="mt-5 w-full max-w-xl">
            <GoogleReviews />
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <article
              key={item.name}
              className="reveal flex h-full flex-col rounded-[20px] border border-border bg-card p-5"
              style={revealDelay(index * 70)}
            >
              <Stars className="mb-4" />
              <blockquote className="type-body text-foreground">“{item.quote}”</blockquote>
              <footer className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                <span
                  aria-hidden="true"
                  className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-muted text-xs font-semibold text-foreground"
                >
                  {item.initials}
                </span>
                <div>
                  <p className="type-small text-foreground">{item.name}</p>
                  <p className="type-small text-muted-foreground">
                    via Google · avaliação de paciente
                  </p>
                </div>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section
      id="localizacao"
      className="scroll-mt-24 border-y border-border bg-card py-12 sm:py-16"
    >
      <div className={CONTAINER}>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="reveal min-h-[380px] overflow-hidden rounded-[20px] border border-border bg-muted lg:col-span-7 lg:min-h-[520px]">
            <iframe
              title={`Mapa da ${CLINIC.name} em ${LOCATION.fullAddress}`}
              src={mapsEmbedUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="size-full min-h-[380px] border-0 filter-none lg:min-h-[520px]"
            />
          </div>
          <div className="reveal rounded-[20px] border border-border bg-background p-6 lg:col-span-5 sm:p-8">
            <Eyebrow>Localização</Eyebrow>
            <h2 className="type-headline mt-4 text-foreground">Como chegar</h2>
            <dl className="mt-6 space-y-5 border-y border-border py-6">
              <div className="grid grid-cols-[auto_1fr] gap-3">
                <MapPin className="mt-0.5 size-5" aria-hidden="true" />
                <dd className="type-small text-foreground">{LOCATION.fullAddress}</dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-3">
                <Navigation className="mt-0.5 size-5" aria-hidden="true" />
                <dd className="type-small text-foreground">{CLINIC.hours}</dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-3">
                <WhatsAppIcon className="mt-0.5 size-5" />
                <dd className="type-small text-foreground">{CLINIC.phone}</dd>
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-3">
                <Mail className="mt-0.5 size-5" aria-hidden="true" />
                <dd className="type-small text-foreground">{CLINIC.email}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <BookButton />
              <a
                href={mapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className={pillButtonVariants({ variant: "outline" })}
              >
                Como chegar
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section id="faq" className="scroll-mt-24 bg-background py-12 sm:py-16">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="reveal lg:col-span-5">
          <Eyebrow>Dúvidas frequentes</Eyebrow>
          <h2 className="type-headline mt-4 text-foreground">Antes da sua avaliação</h2>
          <p className="type-body mt-4 text-muted-foreground">
            Fale com a equipe pelo WhatsApp para esclarecer o que for necessário.
          </p>
          <a
            href={`https://wa.me/${CLINIC.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${pillButtonVariants({ variant: "primary" })} mt-7`}
          >
            Conversar pelo WhatsApp
          </a>
        </div>
        <div className="reveal lg:col-span-7">
          {FAQS.map((item, index) => {
            const open = openIndex === index;
            return (
              <article key={item.question} className="border-t border-border last:border-b">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left"
                  >
                    <span className="type-title text-foreground">{item.question}</span>
                    <ChevronDown
                      className={`size-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {open ? (
                  <p className="type-body pb-6 pr-10 text-muted-foreground">{item.answer}</p>
                ) : null}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-secondary py-12 text-center text-foreground sm:py-16">
      <div className={CONTAINER}>
        <div className="reveal mx-auto flex max-w-2xl flex-col items-center">
          <Eyebrow>Agende sua avaliação</Eyebrow>
          <h2 className="type-headline mt-5 text-foreground">Vamos conhecer o seu momento</h2>
          <p className="type-body mt-4 text-muted-foreground">
            Encontre os cuidados mais adequados com uma avaliação individualizada.
          </p>
          <WhatsAppLink className="mt-7" />
          <p className="mt-6 text-xs text-muted-foreground">{LOCATION.fullAddress}</p>
        </div>
      </div>
    </section>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${CLINIC.whatsappNumber}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar pelo WhatsApp: ${CLINIC.phone}`}
      className="fixed right-4 bottom-4 z-40 flex h-12 items-center justify-center gap-2 rounded-full border border-black/10 bg-black px-4 text-sm font-medium text-white shadow-lg transition-transform duration-200 hover:scale-[1.03] sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
      <span>{CLINIC.phone}</span>
    </a>
  );
}
