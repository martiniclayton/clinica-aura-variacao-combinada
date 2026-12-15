import { useState } from "react";
import { CLINIC, TREATMENT_DATA } from "@/config/clinica";
import { CONTAINER, SectionHeading } from "./section-heading";
import { PillButton } from "./pill-button";
import { useBooking } from "./booking";

const wa = `https://wa.me/${CLINIC.whatsappNumber}`;

export function JcHero() {
  return (
    <section className="px-3 sm:px-5">
      <div className="mx-auto grid w-full max-w-[1400px] overflow-hidden rounded-[20px] bg-muted lg:min-h-[calc(100svh-1rem)] lg:grid-cols-2">
        <div className="flex flex-col justify-center gap-7 px-6 py-24 sm:px-12 lg:py-16">
          <span className="type-eyebrow text-muted-foreground">Estética facial e corporal</span>
          <h1 className="type-display text-foreground">
            Naturalidade, cuidado e precisão em cada detalhe
          </h1>
          <p className="type-body max-w-md text-muted-foreground">
            Avaliação individualizada, protocolos faciais e corporais e acompanhamento próximo em
            cada etapa.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href={wa} target="_blank" rel="noreferrer">
              <PillButton>WhatsApp</PillButton>
            </a>
            <a href="#especialidades">
              <PillButton variant="glass">Ver tratamentos</PillButton>
            </a>
          </div>
        </div>
        <div className="relative min-h-[420px] lg:min-h-full">
          <img
            src="/media/hero-poster.jpg"
            alt="Paciente em clínica de estética"
            className="absolute inset-0 h-full w-full rounded-t-[999px] object-cover lg:rounded-t-none lg:rounded-l-[999px]"
          />
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  const items = [
    [`${CLINIC.googleReviews.rating} no Google`, `${CLINIC.googleReviews.count} avaliações`],
    ["10+ anos", "de experiência"],
    ["5 mil+", "pacientes atendidos"],
    ["Responsável técnica", "acompanhamento próximo"],
  ];
  return (
    <section className={CONTAINER + " py-10"}>
      <div className="grid grid-cols-2 gap-6 border-y border-border py-8 lg:grid-cols-4">
        {items.map(([a, b]) => (
          <div key={a} className="flex flex-col gap-1">
            <span className="type-title text-foreground">{a}</span>
            <span className="type-small text-muted-foreground">{b}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

const TABS = ["Facial", "Corporal", "Pele", "Protocolos"] as const;
export function AvivahSpecialties() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Facial");
  const list = TREATMENT_DATA.filter((t) =>
    tab === "Corporal" ? t.category === "corporal" : t.category === "facial",
  ).slice(0, 6);
  return (
    <section id="especialidades" className={CONTAINER + " py-20"}>
      <SectionHeading eyebrow="Especialidades" title="Cuidados para rosto e corpo" />
      <div className="mt-8 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={
              "h-11 rounded-full border px-5 text-sm font-medium " +
              (tab === t ? "bg-foreground text-background" : "border-border text-foreground")
            }
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
        <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {list.map((t) => (
            <li key={t.slug} className="border-t border-border pt-4">
              <span className="type-title block text-foreground">{t.title}</span>
              <span className="type-small text-muted-foreground">{t.shortPhrase}</span>
            </li>
          ))}
        </ul>
        <img
          src={list[0]?.image ?? "/media/espaco-facial.jpg"}
          alt=""
          className="aspect-[4/3] w-full rounded-[20px] object-cover"
        />
      </div>
    </section>
  );
}

const STEPS = [
  [
    "Escuta e avaliação",
    "Entendemos sua queixa, histórico e objetivos antes de qualquer indicação.",
  ],
  [
    "Plano individualizado",
    "Protocolo desenhado para a sua pele, com etapas e expectativas claras.",
  ],
  ["Procedimento", "Execução cuidadosa, com tecnologia adequada a cada caso."],
  ["Acompanhamento", "Revisões e orientações para sustentar o resultado com segurança."],
];
export function JcHowItWorks() {
  return (
    <section id="como-funciona" className={CONTAINER + " py-20"}>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <img
          src="/media/espaco-avaliacao.jpg"
          alt="Sala de avaliação da clínica"
          className="aspect-[4/5] w-full rounded-[20px] object-cover"
        />
        <div>
          <SectionHeading eyebrow="Como funciona" title="Um cuidado que começa pela escuta" />
          <ol className="mt-10 flex flex-col">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="flex gap-5 border-t border-border py-5">
                <span className="type-small font-semibold text-muted-foreground">0{i + 1}</span>
                <div>
                  <span className="type-title block text-foreground">{t}</span>
                  <span className="type-small text-muted-foreground">{d}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function FusaroAbout() {
  const photos = [
    "/media/espaco-entrada.jpg",
    "/media/espaco-recepcao.jpg",
    "/media/espaco-atendimento.jpg",
    "/media/espaco-lounge.jpg",
    "/media/espaco-coffee.jpg",
    "/media/espaco-facial.jpg",
    "/media/espaco-corporal.jpg",
    "/media/espaco-avaliacao.jpg",
  ];
  return (
    <section id="sobre" className="py-20">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Sobre a clínica" title="Estrutura pensada para o seu cuidado">
          Ambiente acolhedor, tecnologia atual e uma equipe que acompanha você de perto, da
          avaliação ao pós-procedimento.
        </SectionHeading>
      </div>
      <div className="mt-10 flex snap-x gap-4 overflow-x-auto px-5 sm:px-8">
        {photos.map((src) => (
          <img
            key={src}
            src={src}
            alt="Estrutura da Clínica Aura"
            className="aspect-[4/3] w-[78%] shrink-0 snap-start rounded-[16px] object-cover sm:w-[38%] lg:w-[24%]"
          />
        ))}
      </div>
    </section>
  );
}

export function JcTechnology() {
  return (
    <section id="tecnologia" className={CONTAINER + " py-20"}>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <img
          src="/media/tratamento-ultrassom-microfocado.jpg"
          alt="Tecnologia de tratamento facial"
          className="aspect-[4/5] w-full rounded-[20px] object-cover"
        />
        <div>
          <SectionHeading eyebrow="Tecnologia" title="Recursos que elevam o resultado" />
          <ul className="mt-10 flex flex-col">
            {CLINIC.technologies.slice(0, 3).map((t) => (
              <li key={t.name} className="border-t border-border py-5">
                <span className="type-title block text-foreground">{t.name}</span>
                <span className="type-small text-muted-foreground">{t.description}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const TEAM = [
  ["Dra. Helena Prado", "Responsável técnica"],
  ["Dra. Sofia Mendes", "Harmonização facial"],
  ["Marina Duarte", "Estética facial"],
  ["Paula Ribeiro", "Estética corporal"],
  ["Larissa Costa", "Cuidados com a pele"],
];
export function JcTeam() {
  const { openBooking } = useBooking();
  return (
    <section id="equipe" className={CONTAINER + " py-20"}>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <img
          src="/media/dra-helena-consultorio.jpg"
          alt="Dra. Helena Prado em seu consultório"
          className="aspect-[4/5] w-full rounded-[20px] object-cover"
        />
        <div>
          <SectionHeading eyebrow="Profissional responsável" title="Dra. Helena Prado">
            À frente da Clínica Aura, conduz cada avaliação com escuta, precisão e um plano feito
            para a sua pele.
          </SectionHeading>
          <div className="mt-8">
            <PillButton onClick={() => openBooking()}>Agendar avaliação</PillButton>
          </div>
        </div>
      </div>
      <div className="mt-12 flex snap-x gap-4 overflow-x-auto pb-2">
        {TEAM.map(([name, role]) => (
          <article
            key={name}
            className="w-[70%] shrink-0 snap-start rounded-[16px] border border-border p-6 sm:w-[32%] lg:w-[23%]"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-muted text-sm font-semibold text-foreground">
              {name
                .split(" ")
                .map((p) => p[0])
                .slice(0, 2)
                .join("")}
            </span>
            <span className="type-title mt-5 block text-foreground">{name}</span>
            <span className="type-small text-muted-foreground">{role}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
