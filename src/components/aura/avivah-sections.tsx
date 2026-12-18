import { useState } from "react";
import { getRouteApi } from "@tanstack/react-router";

import { revealDelay } from "./reveal";
import { CONTAINER } from "./section-heading";

const routeApi = getRouteApi("/");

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

type Specialty = keyof typeof specialties;

export function AvivahSpecialties() {
  const { categoria } = routeApi.useSearch();
  const navigate = routeApi.useNavigate();
  const [activeTab, setActiveTab] = useState<Specialty>(
    categoria === "corporal" ? "Corporal" : "Facial",
  );

  const selectTab = (tab: Specialty) => {
    setActiveTab(tab);
    void navigate({
      to: ".",
      search: { categoria: tab === "Corporal" ? "corporal" : "facial" },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <section
      id="especialidades"
      className="scroll-mt-24 border-y border-border bg-card py-12 sm:py-16 lg:py-20"
    >
      <div className={CONTAINER}>
        <p className="reveal type-eyebrow text-muted-foreground">Especialidades</p>
        <h2 className="reveal type-headline mt-4" style={revealDelay(80)}>
          Cuidado completo em diferentes áreas
        </h2>
        <div
          role="tablist"
          aria-label="Especialidades"
          className="reveal mt-8 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          style={revealDelay(160)}
        >
          {(Object.keys(specialties) as Specialty[]).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              aria-controls="specialty-panel"
              onClick={() => selectTab(tab)}
              className={`aura-btn h-11 w-full cursor-pointer rounded-full border px-4 text-sm font-medium sm:w-auto sm:px-6 ${activeTab === tab ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`}
            >
              {tab}
            </button>
          ))}
        </div>
        <div
          key={activeTab}
          id="specialty-panel"
          role="tabpanel"
          className="aura-panel-in mt-8 grid items-center gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="type-body text-muted-foreground">
              {specialties[activeTab].description}
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-3">
              {specialties[activeTab].items.map((item) => (
                <li key={item} className="type-small border-b border-border pb-3">
                  • {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            {specialties[activeTab].photos.map((photo, index) => (
              <div
                key={photo.src}
                className={`aura-card overflow-hidden rounded-[16px] ${index === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className={`aura-card-img h-full w-full object-cover ${"grayscale" in photo && photo.grayscale ? "grayscale" : ""}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
