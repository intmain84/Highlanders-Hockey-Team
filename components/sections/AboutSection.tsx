"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContainerLarge from "@/components/common/ContainerLarge";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import { getLenis } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { label: "League", value: "Affiliation" },
  { label: "Arena", value: "Abu Dhabi" },
  { label: "Founded", value: "2026" },
  { label: "Squad", value: "3 G · 8 D · 14 F" },
];

const PUCK_SHADOW = [
  "-119.853px 59.927px 49px rgba(3,7,16,0.16)",
  "-60.676px 30.338px 21.361px rgba(3,7,16,0.11)",
  "-23.971px 11.985px 7.963px rgba(3,7,16,0.08)",
]
  .map((shadow) => `drop-shadow(${shadow})`)
  .join(" ");

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-foreground opacity-50">
        {label}
      </span>
      <span className="text-sm text-foreground">{value}</span>
    </div>
  );
}

function Description({
  className = "",
  ref,
}: {
  className?: string;
  ref?: React.Ref<HTMLDivElement>;
}) {
  return (
    <div ref={ref} className={`flex flex-col gap-5 ${className}`}>
      <p className="text-sm leading-5 text-foreground-muted">
        The Mira Highlanders are Abu Dhabi&rsquo;s{" "}
        <span className="text-accent">
          international men&rsquo;s club: engineers, pilots, teachers and
          students who grew up on rinks in Moscow, Trenčín, Nijmegen and
          Montpellier
        </span>{" "}
        and found each other on Gulf ice.
      </p>
      <p className="text-sm leading-5 text-foreground-muted">
        Twenty-five players, nine nationalities, three goaltenders, one dressing
        room where the team language is whatever gets the puck out of the zone.
      </p>
    </div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 64rem)", () => {
      const rings = [ring1Ref.current, ring2Ref.current];
      gsap.set(rings, { scale: 0, transformOrigin: "center center" });
      gsap.set([leftRef.current, rightRef.current], { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "about-reveal-desktop",
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          scrub: true,
          pin: true,
        },
      });
      tl.to(ring1Ref.current, { scale: 1, ease: "power1.out" })
        .to(ring2Ref.current, { scale: 1, ease: "power1.out" }, "<0.3")
        .to(leftRef.current, { opacity: 1, ease: "none" })
        .to(rightRef.current, { opacity: 1, ease: "none" });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    // Mobile: same order, but without pin. Pin works badly there
    // because the browser toolbar changes the screen height.
    mm.add("(max-width: 63.98rem)", () => {
      const rings = [ring1Ref.current, ring2Ref.current];
      gsap.set(rings, { scale: 0, transformOrigin: "center center" });
      gsap.set([leftRef.current, rightRef.current], { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          id: "about-reveal-mobile",
          trigger: sectionRef.current,
          start: "top 50%",
          end: "bottom 100%",
          scrub: true,
        },
      });
      tl.to(ring1Ref.current, { scale: 1, ease: "power1.out" })
        .to(ring2Ref.current, { scale: 1, ease: "power1.out" }, "<0.2")
        .to(leftRef.current, { opacity: 1, ease: "none" })
        .to(rightRef.current, { opacity: 1, ease: "none" });

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, []);

  // Click on "About" scrolls to the end of the animation,
  // so all content is already visible.
  useEffect(() => {
    function handleJump() {
      const isDesktop = window.matchMedia("(min-width: 64rem)").matches;
      const trigger = ScrollTrigger.getById(
        isDesktop ? "about-reveal-desktop" : "about-reveal-mobile",
      );
      if (!trigger || !sectionRef.current) return;
      if (isDesktop) {
        getLenis()?.scrollTo(trigger.end, { offset: 0 });
        return;
      }
      // On mobile the section can be taller than the screen.
      // Do not scroll below its top, or the title is cut off.
      const sectionTop =
        sectionRef.current.getBoundingClientRect().top + window.scrollY;
      getLenis()?.scrollTo(Math.min(trigger.end, sectionTop), { offset: 0 });
    }
    window.addEventListener("nav:about", handleJump);
    return () => window.removeEventListener("nav:about", handleJump);
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full overflow-hidden lg:min-h-dvh"
    >
      <PaddingGlobal>
        <ContainerLarge>
          <div className="relative flex flex-col gap-4 py-[4.5rem] lg:min-h-dvh lg:flex-row lg:items-center lg:justify-between lg:gap-0 lg:py-0">
            <div
              ref={leftRef}
              className="relative z-10 flex flex-col gap-5 lg:w-[27rem] lg:shrink-0 lg:translate-y-[3.7rem] lg:gap-10"
            >
              <h2 className="text-[3.375rem] font-bold leading-[3.75rem] text-accent lg:text-[3.875rem] lg:leading-[4.125rem]">
                Meet
                <br />
                Mira <br className="lg:hidden" />
                Highlanders
              </h2>
              <div className="flex flex-col gap-1.5 lg:grid lg:grid-cols-2 lg:gap-x-14 lg:gap-y-4">
                {STATS.map((stat) => (
                  <StatRow key={stat.label} {...stat} />
                ))}
              </div>
            </div>

            <div className="relative h-64 w-full lg:absolute lg:inset-0 lg:h-auto">
              <div
                ref={ring1Ref}
                className="absolute left-1/2 top-1/2 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 lg:h-[min(33rem,65svh)] lg:w-[min(33rem,65svh)]"
              />
              <div
                ref={ring2Ref}
                className="absolute left-1/2 top-1/2 h-[39.875rem] w-[39.875rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 lg:h-[min(55.75rem,90svh)] lg:w-[min(55.75rem,90svh)]"
              />
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[16.125rem] w-[16.125rem] -translate-x-1/2 -translate-y-1/2 will-change-[filter,transform] lg:h-[20.75rem] lg:w-[20.75rem]"
                style={{ filter: PUCK_SHADOW }}
              >
                <Image
                  src="/puck.avif"
                  alt=""
                  fill
                  className="object-contain translate-y-1"
                />
              </div>
            </div>

            <Description
              ref={rightRef}
              className="relative z-10 lg:w-[21.875rem] lg:shrink-0"
            />
          </div>
        </ContainerLarge>
      </PaddingGlobal>
    </section>
  );
}
