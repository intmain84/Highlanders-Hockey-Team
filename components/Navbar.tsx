"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Our mission", href: "#mission" },
  { label: "Roster", href: "#roster" },
  { label: "Staff", href: "#staff" },
];

function HamburgerIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-[0.45rem] w-[1.375rem]">
      <span
        className={`absolute left-0 h-px w-full origin-center bg-white transition-all duration-300 ${
          open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0 rotate-0"
        }`}
      />
      <span
        className={`absolute left-0 h-px w-full origin-center bg-white transition-all duration-300 ${
          open
            ? "top-1/2 -translate-y-1/2 -rotate-45"
            : "top-full -translate-y-full rotate-0"
        }`}
      />
    </span>
  );
}

function ContactLink({ className = "" }: { className?: string }) {
  return (
    <a
      href="#contact"
      className={`whitespace-nowrap rounded-[10px] border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.125rem] text-white transition-colors duration-300 hover:bg-white/20 ${className}`}
    >
      Contact
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const links = linkRefs.current.filter(
      (el): el is HTMLAnchorElement => el !== null,
    );
    gsap.set(overlayRef.current, { opacity: 0, pointerEvents: "none" });
    const tl = gsap.timeline({ paused: true });
    tl.to(overlayRef.current, {
      opacity: 1,
      duration: 0.22,
      ease: "power1.out",
    }).fromTo(
      links,
      { opacity: 0, x: -40 },
      { opacity: 1, x: 0, duration: 0.35, ease: "power2.out", stagger: 0.05 },
    );
    tl.eventCallback("onStart", () => {
      if (overlayRef.current) overlayRef.current.style.pointerEvents = "auto";
    });
    tl.eventCallback("onReverseComplete", () => {
      if (overlayRef.current) overlayRef.current.style.pointerEvents = "none";
    });
    timelineRef.current = tl;
    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (open) {
      timelineRef.current?.play();
    } else {
      timelineRef.current?.reverse();
    }
  }, [open]);

  useEffect(() => {
    let lastY = window.scrollY;

    function onScroll() {
      const y = window.scrollY;
      const diff = y - lastY;
      if (y < 80) {
        setHidden(false);
      } else if (diff > 4) {
        setHidden(true);
      } else if (diff < -4) {
        setHidden(false);
      }
      lastY = y;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A normal anchor jump opens "About" before the animation starts,
  // so we use our own function.
  function handleNavClick(
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    if (href === "#about") {
      e.preventDefault();
      e.stopPropagation();
      window.dispatchEvent(new Event("nav:about"));
    }
    setOpen(false);
  }

  return (
    <>
      <header
        className={`fixed inset-x-2 top-2 z-50 flex h-12 items-center justify-between rounded-2xl bg-white/10 px-2 backdrop-blur-[2.5px] transition-transform duration-300 lg:inset-x-4 lg:top-4 lg:h-[4.375rem] lg:rounded-[1.25rem] lg:px-6 ${
          hidden && !open ? "-translate-y-[150%]" : "translate-y-0"
        }`}
      >
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative z-10 flex cursor-pointer items-center justify-center lg:hidden"
        >
          <HamburgerIcon open={open} />
        </button>

        <nav className="hidden lg:flex lg:items-center lg:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-[10px] uppercase tracking-[0.125rem] text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <img
          src="/logo.svg"
          alt="Mira Highlanders"
          className="pointer-events-none absolute left-1/2 top-1/2 h-[1.375rem] w-[3.6875rem] -translate-x-1/2 -translate-y-1/2 select-none"
        />

        <ContactLink className="relative z-10" />
      </header>

      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-40 flex flex-col bg-background opacity-0 lg:hidden"
      >
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[5.375rem] bg-gradient-to-b from-transparent to-background-deep" />
        <div className="h-12" />
        <nav className="relative z-10 flex flex-1 flex-col items-start justify-center gap-5 px-8">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.label}
              ref={(el) => {
                linkRefs.current[i] = el;
              }}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-xl uppercase tracking-[0.1875rem] text-white opacity-0"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
