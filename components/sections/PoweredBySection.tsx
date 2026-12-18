"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/Button";
import PaddingGlobalSmall from "@/components/common/PaddingGlobalSmall";
import SpacerLarge from "@/components/common/SpacerLarge";

gsap.registerPlugin(ScrollTrigger);

const DESCRIPTION =
  "Mira Developments creates fully furnished residences across the Middle East and Europe in partnership with leading global brands, including Bentley Home, ETRO Home, ELIE SAAB, Jacob & Co., Trussardi and John Richmond.";

const VIGNETTE =
  "radial-gradient(120% 100% at 35% 35%, rgba(11,26,49,0) 0%, rgba(11,26,49,0.6) 100%)";

export default function PoweredBySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tween = gsap.to(imageRef.current, {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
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
    <section ref={sectionRef} className="relative w-full">
      <SpacerLarge />

      <PaddingGlobalSmall>
        <div className="relative aspect-[359/500] w-full transform-gpu overflow-hidden rounded-[1.25rem] lg:aspect-[1404/634] lg:rounded-[2.5rem]">
          <div
            ref={imageRef}
            className="absolute inset-x-0 top-[calc(-25%-100px)] h-[150%]"
          >
            <Image
              src="/PoweredByMIRA.avif"
              alt=""
              aria-hidden
              fill
              className="object-cover object-[calc(50%+3.75rem-100px)_calc(50%+3.75rem)] lg:object-center"
            />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{ background: VIGNETTE }}
          />

          <div className="relative z-10 h-full px-4 py-10 lg:px-[7.375rem] lg:pb-[4.9375rem] lg:pt-0">
            <div className="grid h-full grid-cols-1 content-end items-center lg:grid-cols-2 lg:items-start lg:gap-x-[7.25rem]">
              <img
                src="/mira-developments-logo.svg"
                alt="Mira Developments"
                className="h-[2.25rem] w-[8.3125rem] select-none"
              />

              <h2 className="mt-4 text-[2.125rem] font-bold leading-[2.25rem] text-accent lg:mt-[1.25rem] lg:text-[3.875rem] lg:leading-[4.125rem]">
                Powered by
                <br />
                Mira Developments
              </h2>

              <p className="mt-4 lg:max-w-[27.5rem] text-sm text-white lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:self-center lg:text-lg lg:leading-[1.1]">
                {DESCRIPTION}
              </p>

              <Button
                href="https://mira.ae"
                target="_blank"
                rel="noopener noreferrer"
                paddingX="1.5rem"
                className="mt-6 lg:mt-[2.3125rem] lg:w-auto lg:justify-self-start"
              >
                About mira developments
              </Button>
            </div>
          </div>
        </div>
      </PaddingGlobalSmall>
    </section>
  );
}
