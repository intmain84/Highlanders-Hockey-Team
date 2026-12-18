"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PaddingGlobalSmall from "@/components/common/PaddingGlobalSmall";
import SpacerLarge from "@/components/common/SpacerLarge";

gsap.registerPlugin(ScrollTrigger);

const SECTION_LINKS = [
  { label: "About", href: "#about" },
  { label: "Fixtures", href: "#" },
  { label: "Roster", href: "#" },
  { label: "Scoring", href: "#" },
  { label: "Partners", href: "#" },
  { label: "Staff", href: "#" },
  { label: "Contact", href: "#" },
];

function handleNavClick(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
  if (href === "#about") {
    e.preventDefault();
    e.stopPropagation();
    window.dispatchEvent(new Event("nav:about"));
  }
}

function SectionLink({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      onClick={(e) => handleNavClick(e, href)}
      className="cursor-pointer text-xs text-foreground transition-opacity duration-300 hover:opacity-70 lg:text-sm"
    >
      {label}
    </a>
  );
}

export default function Footer() {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tween = gsap.to(imageRef.current, {
      yPercent: 40,
      ease: "none",
      scrollTrigger: {
        trigger: cardRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <footer className="relative w-full bg-background pb-4 lg:pb-12">
      <SpacerLarge />

      <PaddingGlobalSmall>
        <div
          ref={cardRef}
          className="relative w-full overflow-hidden rounded-[1.25rem] lg:rounded-[2.5rem]"
        >
          <div
            ref={imageRef}
            className="absolute inset-x-0 h-[150%]"
            style={{ top: "calc(-25% - 40px)" }}
          >
            <Image
              src="/footer-bg.avif"
              alt=""
              aria-hidden
              fill
              className="object-cover"
            />
          </div>

          <div className="relative z-10 grid min-h-[21.25rem] grid-cols-2 items-start gap-x-8 gap-y-8 px-8 py-8 lg:min-h-[18.9375rem] lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-x-4 lg:gap-y-0 lg:px-6 lg:pb-6 lg:pt-12">
            <img
              src="/logo-light.svg"
              alt="Mira Highlanders"
              className="col-span-2 w-28 select-none lg:col-span-1 lg:row-start-1 lg:w-[9.675rem]"
            />

            <div className="col-start-1 row-start-2 flex flex-col gap-[1.375rem] lg:col-start-2 lg:row-start-1">
              <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-foreground-muted">
                Sections
              </span>
              <div className="flex flex-col gap-4 lg:flex-row lg:gap-[6.375rem]">
                <div className="flex flex-col gap-4">
                  {SECTION_LINKS.slice(0, 4).map((link) => (
                    <SectionLink key={link.label} {...link} />
                  ))}
                </div>
                <div className="flex flex-col gap-4">
                  {SECTION_LINKS.slice(4).map((link) => (
                    <SectionLink key={link.label} {...link} />
                  ))}
                </div>
              </div>
            </div>

            <div className="col-start-2 row-start-2 flex flex-col gap-6 lg:contents">
              <div className="flex flex-col gap-[1.375rem] lg:col-start-4 lg:row-start-1">
                <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-foreground-muted">
                  Follow
                </span>
                <a
                  href="#"
                  className="cursor-pointer text-xs text-foreground transition-opacity duration-300 hover:opacity-70 lg:text-sm"
                >
                  Instagram
                </a>
              </div>

              <div className="flex flex-col gap-[1.375rem] lg:col-start-3 lg:row-start-1">
                <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-foreground-muted">
                  Club
                </span>
                <div className="flex flex-col gap-[0.5625rem] text-xs text-foreground lg:text-sm">
                  <span>Abu Dhabi, UAE</span>
                  <a
                    href="mailto:hello@adhighlanders.ae"
                    className="cursor-pointer transition-opacity duration-300 hover:opacity-70"
                  >
                    hello@adhighlanders.ae
                  </a>
                </div>
              </div>
            </div>

            <div className="col-span-2 row-start-3 self-end flex items-center justify-between text-xs text-foreground-muted lg:col-span-4 lg:row-start-2">
              <span>© 2026 Abu Dhabi Mira Highlanders</span>
              <a
                href="#"
                className="cursor-pointer transition-opacity duration-300 hover:opacity-70"
              >
                Privacy
              </a>
            </div>
          </div>
        </div>
      </PaddingGlobalSmall>
    </footer>
  );
}
