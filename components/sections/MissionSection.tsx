"use client";

import { useEffect, useMemo, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ContainerLarge from "@/components/common/ContainerLarge";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "@/components/common/SpacerLarge";

gsap.registerPlugin(ScrollTrigger);

const TEXT =
  "We are building a club that plays to win, expects more of itself every season and gives more people across the UAE a reason to watch, follow and play hockey.";

const MUTED = "rgba(226,237,255,0.4)";
const FILLED = "#E2EDFF";

export default function MissionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const lettersRef = useRef<(HTMLSpanElement | null)[]>([]);

  const words = useMemo(() => TEXT.split(" "), []);

  useEffect(() => {
    const letters = lettersRef.current.filter(
      (el): el is HTMLSpanElement => el !== null,
    );
    gsap.set(letters, { color: MUTED });

    const tween = gsap.to(letters, {
      color: FILLED,
      stagger: 0.02,
      ease: "steps(1)",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        end: "bottom 55%",
        scrub: true,
      },
    });

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  let letterIndex = -1;

  return (
    <section
      ref={sectionRef}
      className="py-34.5 lg:py-50 relative w-full"
      id="mission"
    >
      <SpacerLarge />
      <PaddingGlobal>
        <p className="mx-auto max-w-[47rem] text-center text-xl font-bold leading-normal lg:text-[2rem]">
          {words.map((word, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {word.split("").map((char, ci) => {
                letterIndex += 1;
                const idx = letterIndex;
                return (
                  <span
                    key={ci}
                    ref={(el) => {
                      lettersRef.current[idx] = el;
                    }}
                  >
                    {char}
                  </span>
                );
              })}
              {wi < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
      </PaddingGlobal>
      <SpacerLarge />
    </section>
  );
}
