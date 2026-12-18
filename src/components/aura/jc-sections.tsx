import { useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, CalendarDays, ShieldCheck, Star, UsersRound } from "lucide-react";

import { CLINIC } from "@/config/clinica";

import { buildWhatsAppUrl } from "./booking";
import { TEAM } from "./content";
import { WhatsAppIcon } from "./whatsapp-icon";
import { pillButtonVariants } from "./pill-button";
import { revealDelay } from "./reveal";
import { CONTAINER } from "./section-heading";

function WhatsAppLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className={`${pillButtonVariants({ variant: "primary" })} ${className}`}
    >
      <WhatsAppIcon className="size-5" />
      WhatsApp
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="type-eyebrow inline-flex items-center gap-3 text-muted-foreground">
      {children}
    </span>
  );
}

export function JcHero() {
  return (
    <section
      id="inicio"
      className="scroll-mt-24 bg-background pt-20 pb-10 sm:pt-28 sm:pb-6 lg:flex lg:h-[100svh] lg:items-center lg:justify-center lg:p-0"
    >
      <div className={`${CONTAINER} !max-w-[1400px]`}>
        <div className="grid overflow-hidden rounded-[24px] border border-border bg-secondary lg:min-h-[560px] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col justify-center px-5 py-6 text-foreground sm:px-10 sm:py-12 lg:px-14">
            <span className="hero-rise block">
              <Eyebrow>Cuidado individualizado</Eyebrow>
            </span>
            <h1
              className="hero-rise type-display mt-3 max-w-2xl text-foreground sm:mt-7"
              style={revealDelay(80)}
            >
              Naturalidade, cuidado e precisão em cada detalhe
            </h1>
            <p className="hero-rise type-small mt-4 font-medium text-foreground" style={revealDelay(160)}>
              Estética facial e corporal
            </p>
            <p
              className="hero-rise type-body mt-2 max-w-lg text-muted-foreground"
              style={revealDelay(240)}
            >
              Avaliação individual e cuidados pensados para respeitar seus objetivos.
            </p>
            <div
              className="hero-rise mt-5 flex flex-col gap-3 sm:mt-7 sm:flex-row"
              style={revealDelay(320)}
            >
              <WhatsAppLink className="w-full px-5 sm:w-auto" />
              <a
                href="#especialidades"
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
                className="hero-zoom size-full object-cover object-[54%_50%]"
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
    { icon: Star, value: "4", label: "Etapas de cuidado", detail: "Da escuta ao acompanhamento" },
    { icon: CalendarDays, value: "3", label: "Pilares", detail: "Acolhimento, critério e cuidado" },
    {
      icon: UsersRound,
      value: "1",
      label: "Plano individual",
      detail: "Construído para cada objetivo",
    },
    {
      icon: ShieldCheck,
      value: "100%",
      label: "Avaliação individualizada",
      detail: "Indicações feitas caso a caso",
    },
  ];

  return (
    <section
      id="confianca"
      aria-label="Indicadores de confiança"
      className="border-y border-border bg-secondary py-5 sm:py-6"
    >
      <div className={`${CONTAINER} grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6`}>
        {items.map(({ icon: Icon, value, label, detail }) => (
          <div key={label} className="flex items-start gap-3 px-1 sm:items-center sm:px-2">
            <Icon className="mt-0.5 size-5 shrink-0 text-foreground sm:mt-0" aria-hidden="true" />
            <p className="text-foreground">
              <span className="type-small block font-medium">
                {value} · {label}
              </span>
              <span className="block text-[15px] leading-[1.55] font-light text-muted-foreground">
                {detail}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function JcHowItWorks() {
  const steps = [
    ["Escuta e anamnese", "Conversamos sobre objetivos, histórico e condições relevantes."],
    ["Análise da pele e dos objetivos", "Observamos características da pele e expectativas."],
    ["Plano de tratamento personalizado", "Definimos técnicas e cuidados conforme a avaliação."],
    ["Acompanhamento e ajustes", "Orientamos os próximos passos e revisamos a evolução."],
  ];

  return (
    <section id="como-funciona" className="scroll-mt-24 bg-card py-12 sm:py-16">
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
                  <h3 className="type-small font-medium text-foreground">{title}</h3>
                  <p className="type-body mt-1 text-muted-foreground">{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function JcTechnology() {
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
        <figure className="aura-card reveal mt-8 overflow-hidden rounded-[20px] border border-border bg-card">
          <img
            src="/media/tratamento-ultrassom-microfocado.jpg"
            alt="Equipamento utilizado em avaliação e protocolo"
            width={1200}
            height={700}
            loading="lazy"
            className="aura-card-img h-[320px] w-full object-cover sm:h-[430px]"
          />
          <figcaption className="type-small border-t border-border px-5 py-4 text-muted-foreground">
            Tecnologia indicada conforme avaliação individual.
          </figcaption>
        </figure>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {CLINIC.technologies.slice(0, 3).map((technology) => (
            <article
              key={technology.name}
              className="aura-card rounded-[20px] border border-border bg-card p-5"
            >
              <h3 className="type-title text-foreground">{technology.name}</h3>
              <p className="type-small mt-2 text-muted-foreground">{technology.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JcTeam() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) =>
    ref.current?.scrollBy({ left: direction * 280, behavior: "smooth" });
  const lead = TEAM[0];

  return (
    <section
      id="equipe"
      className="scroll-mt-24 border-y border-border bg-secondary py-12 sm:py-16"
    >
      <div className={CONTAINER}>
        <div className="reveal grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex justify-center lg:col-span-6 lg:justify-start">
            <img
              src="/media/dra-helena-consultorio.jpg"
              alt={lead.imageAlt}
              className="aspect-[4/5] h-auto w-full max-w-[420px] rounded-[24px] border border-border object-cover object-top lg:max-w-[520px]"
            />
          </div>
          <div className="lg:col-span-6">
            <span className="type-eyebrow inline-flex rounded-full border border-border px-4 py-2 text-muted-foreground">
              Profissional responsável
            </span>
            <h2 className="type-headline mt-6 text-foreground">{lead.name}</h2>
            <p className="type-small mt-2 text-muted-foreground">{lead.role}</p>
            <p className="type-body mt-3 text-muted-foreground">{lead.description}</p>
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
          {TEAM.map((member, index) => (
            <article
              key={`${member.role}-${index}`}
              className="w-[78vw] shrink-0 snap-start rounded-[20px] border border-border bg-card p-5 sm:w-[280px]"
            >
              <div
                aria-hidden="true"
                className="mb-4 flex size-20 items-center justify-center rounded-full border border-border bg-muted type-small font-medium text-foreground"
              >
                {String(index + 1).padStart(2, "0")}
              </div>
              <h4 className="type-title text-foreground">{member.name}</h4>
              <p className="type-small mt-1 text-muted-foreground">{member.role}</p>
              <p className="type-small mt-3 text-muted-foreground">{member.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
