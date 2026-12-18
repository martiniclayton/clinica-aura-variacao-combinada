import { CalendarDays, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CLINIC } from "@/config/clinica";

import { useBooking } from "./booking";
import { HEADER_LINKS } from "./content";
import { PillButton } from "./pill-button";

export function SiteNav({ forceSolid = false }: { forceSolid?: boolean }) {
  const { openBooking } = useBooking();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Keep the logo and links legible over every section.
  const solid = forceSolid || scrolled || menuOpen;

  return (
    <header
      data-solid={solid}
      className={`fixed inset-x-0 z-40 transition-all duration-300 ease-calm ${solid ? "top-0 px-0" : "top-3 px-3 sm:top-5 sm:px-5"}`}
    >
      <div
        className={`mx-auto w-full border text-foreground backdrop-blur-md transition-all duration-300 ease-calm ${solid ? "max-w-full rounded-none border-x-0 border-t-0 border-border bg-background/95 shadow-[0_12px_32px_-24px_rgba(0,0,0,0.45)]" : "max-w-[1320px] rounded-full border-border bg-background/95 shadow-[0_10px_30px_-18px_color-mix(in_oklab,var(--primary)_35%,transparent)]"}`}
      >
        <div className="grid h-14 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 sm:h-16 sm:gap-4 sm:px-7 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-2 lg:px-3 xl:px-7">
          <a
            href="/"
            className="flex w-fit items-center focus-visible:outline-hidden focus-visible:underline"
          >
            <img
              src="/media/aura-logo.svg"
              alt={CLINIC.name}
              className="h-7 w-auto max-w-[112px] transition-[filter] duration-300 sm:h-8 sm:max-w-[140px] lg:max-w-[112px] xl:max-w-[140px]"
            />
          </a>

          <nav aria-label="Navegação principal" className="hidden lg:block">
            <ul className="flex items-center justify-center gap-2 lg:gap-2 xl:gap-3">
              {HEADER_LINKS.filter((link) => link.inline).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.8125rem] font-normal whitespace-nowrap opacity-80 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-hidden focus-visible:underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center justify-end gap-2">
            <PillButton
              variant="primary"
              className="hidden h-10 gap-1 px-2 lg:inline-flex xl:gap-2 xl:px-4"
              onClick={() => openBooking()}
              aria-label="Agendar avaliação"
            >
              <CalendarDays className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Agendar avaliação
            </PillButton>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              onClick={() => setMenuOpen((value) => !value)}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors duration-200 hover:bg-current/10 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-current lg:hidden"
            >
              {menuOpen ? (
                <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav
            id="menu-mobile"
            aria-label="Menu"
            className="animate-in fade-in-0 slide-in-from-top-2 border-t border-border/70 px-5 pt-2 pb-5 duration-300 ease-calm sm:px-7"
          >
            <ul className="grid sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3">
              {HEADER_LINKS.map((link) => (
                <li key={link.href} className="border-b border-border/70">
                  <a
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-4 text-base font-normal text-foreground"
                  >
                    {link.label}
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
