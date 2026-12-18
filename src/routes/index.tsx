import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { BeforeAfter } from "@/components/aura/before-after";
import { BookingProvider, buildWhatsAppUrl, useBooking } from "@/components/aura/booking";
import { AvivahSpecialties } from "@/components/aura/avivah-sections";
import {
  FAQS,
  PROCEDURES_STRIP,
  RESULTS_GALLERY,
  type TreatmentCategory,
} from "@/components/aura/content";
import { Footer } from "@/components/aura/footer";
import { FusaroAbout } from "@/components/aura/fusaro-sections";
import {
  JcHero,
  JcHowItWorks,
  JcTeam,
  JcTechnology,
  TrustBar,
} from "@/components/aura/jc-sections";
import { Location } from "@/components/aura/location";
import { Marquee } from "@/components/aura/marquee";
import { ParallaxImage } from "@/components/aura/parallax-image";
import { PillButton } from "@/components/aura/pill-button";
import { revealDelay, useScrollReveal } from "@/components/aura/reveal";
import { CONTAINER, SectionHeading } from "@/components/aura/section-heading";
import { SiteNav } from "@/components/aura/site-nav";
import { Testimonials } from "@/components/aura/testimonials";
import { CLINIC } from "@/config/clinica";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { WhatsAppIcon } from "@/components/aura/whatsapp-icon";

const DESCRIPTION = `Medicina estética com avaliação individualizada, protocolos faciais e corporais e acompanhamento próximo. Agende sua avaliação na ${CLINIC.name}.`;

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { categoria?: TreatmentCategory } => {
    const value = search["categoria"];
    return value === "facial" || value === "corporal" ? { categoria: value } : {};
  },
  head: () => ({
    meta: [
      { title: `${CLINIC.name} — Naturalidade, cuidado e precisão em cada detalhe` },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: `${CLINIC.name} — Naturalidade, cuidado e precisão` },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useScrollReveal();

  return (
    <BookingProvider>
      <SiteNav />
      <main>
        <JcHero />
        <ProceduresStrip />
        <TrustBar />
        <AvivahSpecialties />
        <Gallery />
        <Results />
        <JcHowItWorks />
        <FusaroAbout />
        <JcTechnology />
        <JcTeam />
        <Testimonials />
        <Faq />
        <FinalCta />
        <Location />
      </main>
      <Footer />
      <MobileWhatsApp />
    </BookingProvider>
  );
}

function ProceduresStrip() {
  return (
    <section
      id="tratamentos"
      aria-label="Tratamentos e procedimentos da clínica"
      className="scroll-mt-24 border-b border-border"
    >
      <Marquee
        label="faixa de procedimentos"
        durationSeconds={48}
        fadeEdges
        buttonClassName="top-1/2 right-3 -translate-y-1/2 sm:right-5"
      >
        {() => (
          <ul className="flex shrink-0 items-center py-7 sm:py-8">
            {[...PROCEDURES_STRIP, ...PROCEDURES_STRIP, ...PROCEDURES_STRIP].map((name, index) => (
              <li
                key={`${name}-${index}`}
                className="flex shrink-0 items-center gap-8 pr-8 type-small font-medium whitespace-nowrap text-muted-foreground sm:gap-12 sm:pr-12"
              >
                {name}
                <span aria-hidden="true" className="size-1 rounded-full bg-input" />
              </li>
            ))}
          </ul>
        )}
      </Marquee>
    </section>
  );
}

function Gallery() {
  return (
    <section
      id="resultados-reais"
      aria-label="Resultados reais"
      className="scroll-mt-24 pb-16 md:pb-24"
    >
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="Galeria"
          title="Resultados reais"
          className="reveal mb-10 md:mb-14"
        >
          Registros de procedimentos realizados na clínica, sempre com naturalidade e respeito aos
          traços de cada paciente. Arraste para o lado para ver mais.
        </SectionHeading>
      </div>
      <div className="reveal-group">
        <Marquee
          label="galeria de fotos"
          durationSeconds={60}
          draggable
          buttonClassName="top-3 right-3 sm:top-5 sm:right-5"
        >
          {(isCopy) =>
            [...RESULTS_GALLERY, ...RESULTS_GALLERY].map((photo, index) => (
              <figure
                key={`${photo.src}-${index}`}
                className="aura-zoom reveal-mask relative aspect-[4/5] w-[85vw] shrink-0 overflow-hidden bg-muted sm:aspect-[3/4] sm:w-[36vw] lg:w-[24vw]"
                style={revealDelay(Math.min(index, 4) * 80)}
              >
                <img
                  src={photo.src}
                  alt={isCopy || index >= RESULTS_GALLERY.length ? "" : photo.alt}
                  loading="lazy"
                  width={1104}
                  height={1472}
                  draggable={false}
                  className="aura-card-img pointer-events-none size-full object-cover"
                />
                <figcaption className="absolute bottom-3 left-3 inline-flex h-8 items-center rounded-full bg-card/90 px-4 text-[0.8125rem] font-medium text-foreground shadow-sm backdrop-blur-md sm:bottom-5 sm:left-5">
                  {photo.caption}
                </figcaption>
              </figure>
            ))
          }
        </Marquee>
      </div>
    </section>
  );
}

function Results() {
  return (
    <section id="resultados" className="scroll-mt-24 py-16 md:py-24">
      <div className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-12 lg:gap-16`}>
        <SectionHeading
          eyebrow="Antes e Depois"
          title="Cada resultado começa com uma avaliação."
          className="reveal lg:col-span-5"
        >
          Naturalidade e harmonia começam com uma avaliação individualizada, respeitando seus traços
          e objetivos. Arraste a alça central para comparar as imagens ilustrativas.
        </SectionHeading>

        <div className="reveal flex flex-col gap-4 lg:col-span-7" style={revealDelay(80)}>
          <BeforeAfter
            beforeSrc="/media/resultado-antes.jpg"
            afterSrc="/media/resultado-depois.jpg"
            beforeAlt="Imagem ilustrativa antes do cuidado facial"
            afterAlt="Imagem ilustrativa depois do cuidado facial"
          />
          <p className="type-small text-muted-foreground">
            Imagens ilustrativas, não correspondem a resultados de pacientes da clínica.
          </p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-16 md:py-24">
      <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <div className="reveal flex flex-col items-start gap-8 lg:sticky lg:top-10 lg:col-span-5 lg:self-start">
          <SectionHeading eyebrow="Dúvidas Frequentes" title="Perguntas e respostas">
            Reunimos as informações essenciais para você chegar com tranquilidade à sua avaliação.
          </SectionHeading>
          <BookButton />
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={FAQS[0].question}
          className="reveal border-t border-border lg:col-span-7"
          style={revealDelay(80)}
        >
          {FAQS.map((item) => (
            <AccordionItem key={item.question} value={item.question} className="border-border">
              <AccordionTrigger className="type-title gap-6 py-6 text-foreground hover:no-underline [&>svg]:size-5">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="type-body max-w-2xl pr-10 pb-7 text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section
      id="agendamento"
      className="scroll-mt-24 border-t border-border pt-8 pb-12 md:pt-12 md:pb-16"
    >
      <div className={CONTAINER}>
        <div className="reveal relative isolate flex min-h-[380px] flex-col items-center justify-center gap-6 overflow-hidden rounded-[20px] px-6 py-16 text-center sm:min-h-[460px] sm:px-12">
          <ParallaxImage src="/media/banner-avaliacao.jpg" width={1920} height={1280} />
          <div aria-hidden="true" className="bg-scrim-soft absolute inset-0 -z-10" />
          <span className="type-eyebrow text-primary-foreground/80">Avaliação Individualizada</span>
          <h2 className="type-headline max-w-2xl text-primary-foreground">
            Pronta para cuidar da sua pele com naturalidade?
          </h2>
          <BookButton className="mt-2" />
          <span className="type-small text-primary-foreground/85">{CLINIC.avaliacaoTexto}</span>
        </div>
      </div>
    </section>
  );
}

function BookButton({ className = "" }: { className?: string }) {
  const { openBooking } = useBooking();
  return (
    <PillButton className={className} onClick={() => openBooking()}>
      Agendar avaliação
    </PillButton>
  );
}

function MobileWhatsApp() {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let frame = 0;
    const updateVisibility = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const button = buttonRef.current?.getBoundingClientRect();
        if (!button) return;
        const textBlocks = document.querySelectorAll(
          "main h1, main h2, main h3, main h4, main p, main li, main blockquote, footer p",
        );
        const overlapsText = Array.from(textBlocks).some((element) => {
          const rect = element.getBoundingClientRect();
          return (
            rect.width > 0 &&
            rect.height > 0 &&
            rect.left < button.right &&
            rect.right > button.left &&
            rect.top < button.bottom &&
            rect.bottom > button.top
          );
        });
        setVisible(!overlapsText);
      });
    };

    updateVisibility();
    const interval = window.matchMedia("(max-width: 767px)").matches
      ? window.setInterval(updateVisibility, 300)
      : null;
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      cancelAnimationFrame(frame);
      if (interval !== null) window.clearInterval(interval);
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <a
      ref={buttonRef}
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar pelo WhatsApp com ${CLINIC.name}`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed right-5 bottom-[max(5rem,calc(env(safe-area-inset-bottom)+4rem))] z-30 flex size-12 items-center justify-center rounded-full border border-foreground/80 bg-white text-foreground shadow-lg transition-[opacity,transform] duration-300 ease-calm active:scale-95 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:hidden ${
        visible ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
