import { useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { CONTAINER, SectionHeading } from "./section-heading";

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

export function FusaroAbout() {
  return (
    <section id="sobre" className="scroll-mt-24 bg-background py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="Clínica Aura" title="Cuidado pensado para acolher">
          Na Clínica Aura, cada espaço apoia uma experiência tranquila: da conversa inicial ao
          acompanhamento, com privacidade, atenção e conforto em cada etapa.
        </SectionHeading>
        <Carousel
          label="estrutura e ambientes da clínica"
          total={structurePhotos.length}
          className="mt-8"
          slideClassName="w-[82%] sm:w-[47%] lg:basis-[calc((100%-3rem)/4)]"
        >
          {(index) => {
            const photo = structurePhotos[index];
            if (!photo) return null;
            return (
              <figure className="aura-zoom h-full min-w-0 overflow-hidden rounded-2xl border border-border bg-card">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aura-card-img aspect-[4/3] w-full object-cover"
                />
                <figcaption className="type-title px-4 py-3 text-foreground">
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
