"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Button from "@/components/Button";
import PaddingGlobal from "@/components/common/PaddingGlobal";

gsap.registerPlugin(ScrollTrigger);

const EYEBROW = "Ice hockey club · Abu Dhabi · Season 2026/27";
const DESCRIPTION =
  "Twenty-five players representing nine nationalities learnt the game in countries across Europe, Asia and North America, then came together in the UAE for one reason: they were not done competing.";

const STATS = [
  { label: "Founded", value: "2026", lineLength: 196 },
  { label: "Players", value: "25", lineLength: 122 },
];

const STATS_RIGHT = [
  { label: "Nationalities", value: "9", lineLength: 83 },
  {
    label: "League",
    value: "Emirates Ice Hockey League",
    isText: true,
    lineLength: 43,
  },
];

const HERO_GRADIENT =
  "radial-gradient(135% 135% at 100% 0%, var(--gradient-start) 0%, var(--gradient-mid) 30%, var(--gradient-end) 60%, var(--background) 100%)";

function connectorLineD(width: number) {
  const end = width - 0.5;
  const endInner = width - 0.2239;
  return `M0 2.66667C0 4.13943 1.19391 5.33333 2.66667 5.33333C4.13943 5.33333 5.33333 4.13943 5.33333 2.66667C5.33333 1.19391 4.13943 0 2.66667 0C1.19391 0 0 1.19391 0 2.66667ZM${end} 3.16667C${endInner} 3.16667 ${width} 2.94281 ${width} 2.66667C${width} 2.39052 ${endInner} 2.16667 ${end} 2.16667V2.66667V3.16667ZM2.66667 2.66667V3.16667H${end}V2.66667V2.16667H2.66667V2.66667Z`;
}

function ConnectorLine({
  width,
  className,
  style,
}: {
  width: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const gradientId = `connector-line-${width}`;
  return (
    <svg
      width={width}
      height={5.33333}
      viewBox={`0 0 ${width} 5.33333`}
      fill="none"
      aria-hidden
      className={className}
      style={style}
    >
      <path d={connectorLineD(width)} fill={`url(#${gradientId})`} />
      <defs>
        <linearGradient
          id={gradientId}
          x1="2.66667"
          y1="3.16667"
          x2={width - 0.5}
          y2="3.16667"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Stat({
  label,
  value,
  isText,
  align = "left",
  size = "lg",
}: {
  label: string;
  value: string;
  isText?: boolean;
  align?: "left" | "right";
  size?: "lg" | "sm";
}) {
  return (
    <div
      className={`flex flex-col lg:gap-2 ${align === "right" ? "items-end text-right" : "items-start"}`}
    >
      <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-foreground-muted">
        {label}
      </span>
      <span
        className={`font-bold text-foreground ${
          isText
            ? size === "lg"
              ? "text-2xl font-normal leading-normal max-w-[13rem]"
              : "text-base font-normal leading-normal max-w-[6.5rem]"
            : size === "lg"
              ? "text-[2.125rem] leading-[2.25rem]"
              : "text-2xl leading-normal"
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 64rem)", () => {
      const tween = gsap.to(playerRef.current, {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    mm.add("(max-width: 63.98rem)", () => {
      const tween = gsap.to(playerRef.current, {
        yPercent: 10,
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
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden lg:h-dvh"
      style={{ background: HERO_GRADIENT }}
    >
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[5.375rem] bg-gradient-to-b from-transparent to-background-deep lg:h-[16.5rem]" />

      <PaddingGlobal>
        <div className="relative flex h-full flex-col gap-4 pb-8 pt-20 lg:gap-0 lg:pb-0 lg:pt-0">
          <p className="relative z-20 text-[0.625rem] uppercase tracking-[0.125rem] text-foreground lg:mt-[7.75rem] lg:text-center">
            {EYEBROW}
          </p>
          <h1 className="sr-only">Mira Highlanders</h1>

          <img
            src="/title-mobile.svg"
            alt=""
            aria-hidden
            className="w-full select-none lg:hidden"
          />
          <div className="relative hidden w-full items-center justify-center lg:flex lg:aspect-[1360/104] lg:mt-[2.188rem]">
            <img
              src="/title-fill.svg"
              alt=""
              aria-hidden
              className="pointer-events-none select-none"
              style={{ width: "calc(100% - 2px)", height: "calc(100% - 1px)" }}
            />
            <img
              src="/title-outline.svg"
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 z-20 h-full w-full select-none"
            />
          </div>

          <div
            ref={playerRef}
            className="pointer-events-none absolute bottom-0 left-0 z-10 aspect-[462/303] w-[570px] -translate-x-[45%] select-none lg:left-[14.5%] lg:inset-x-auto lg:aspect-[988/659] lg:w-[65%] lg:translate-x-0"
          >
            <Image
              src="/player.avif"
              alt="Highlanders player"
              fill
              priority
              className="object-bottom lg:object-top"
            />
          </div>

          <div className="relative z-20 flex flex-col gap-6 lg:mt-[1.875rem] lg:flex-row lg:items-start lg:justify-between lg:gap-0">
            <p className="lg:max-w-[20.125rem] text-sm leading-5 text-foreground-muted">
              {DESCRIPTION}
            </p>
            <Button paddingX="2.625rem">Meet the team</Button>
          </div>

          <div className="relative z-20 mt-auto flex w-full justify-end lg:justify-between lg:pb-14">
            <div className="hidden flex-col gap-[4rem] lg:flex">
              {STATS.map(({ lineLength, ...stat }) => (
                <div key={stat.label} className="relative flex items-center">
                  <Stat {...stat} />
                  <ConnectorLine
                    width={lineLength}
                    className="absolute select-none"
                    style={{ left: "calc(100% + 3.375rem)" }}
                  />
                </div>
              ))}
            </div>

            <div className="mt-2 lg:mt-0 flex w-27 flex-col gap-4.5 lg:hidden">
              {[...STATS, ...STATS_RIGHT].map(({ lineLength, ...stat }) => (
                <div key={stat.label} className="relative flex items-center">
                  <ConnectorLine
                    width={lineLength * 0.4}
                    className="absolute -scale-x-100 select-none"
                    style={{ right: "calc(100% + 1rem)" }}
                  />
                  <Stat {...stat} size="sm" />
                </div>
              ))}
            </div>

            <div className="hidden flex-col gap-[3.375rem] lg:flex">
              {STATS_RIGHT.map(({ lineLength, ...stat }) => (
                <div key={stat.label} className="relative flex items-center">
                  <ConnectorLine
                    width={lineLength}
                    className="absolute -scale-x-100 select-none"
                    style={{ right: "calc(100% + 3.375rem)" }}
                  />
                  <Stat {...stat} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </PaddingGlobal>
    </section>
  );
}
