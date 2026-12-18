"use client";

import { useMemo, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import PaddingGlobal from "@/components/common/PaddingGlobal";
import SpacerLarge from "../common/SpacerLarge";

const TABS = [
  {
    label: "January",
    images: [
      "/gallery-1.avif",
      "/gallery-2.avif",
      "/gallery-1.avif",
      "/gallery-2.avif",
    ],
  },
  {
    label: "December",
    images: ["/gallery-2.avif", "/gallery-1.avif", "/gallery-2.avif"],
  },
  {
    label: "November",
    images: ["/gallery-1.avif", "/gallery-2.avif"],
  },
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="16 16 12 12" fill="none" className={className}>
      <path
        d="M21.0815 16.2386C21.4162 15.9205 21.9599 15.9205 22.2947 16.2386L27.7489 21.424C28.0837 21.7421 28.0837 22.2579 27.7489 22.576L22.2947 27.7614C21.9599 28.0795 21.4162 28.0795 21.0815 27.7614C20.7468 27.4432 20.7468 26.9264 21.0815 26.6083L25.0737 22.8147L16.8571 22.8147C16.3838 22.8147 16 22.45 16 22C16 21.55 16.3838 21.1853 16.8571 21.1853L25.0737 21.1853L21.0815 17.3918C20.7468 17.0736 20.7468 16.5568 21.0815 16.2386Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState(0);
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);

  const baseImages = TABS[activeTab].images;
  const slideCount = baseImages.length;
  // Swiper `loop` works badly with these settings. So we copy the slides 3 times
  // and jump back to the middle copy after each transition.
  const loopedImages = useMemo(
    () => [...baseImages, ...baseImages, ...baseImages],
    [baseImages],
  );

  return (
    <section className="relative w-full overflow-hidden bg-background">
      <SpacerLarge />
      <PaddingGlobal>
        <h2 className="text-[3.375rem] font-bold tracking-[-0.06rem] text-accent lg:text-[4.5rem]">
          Gallery
        </h2>
      </PaddingGlobal>

      <div className="mt-6 flex gap-2 overflow-x-auto px-4 [-ms-overflow-style:none] [scrollbar-width:none] md:px-10 lg:mt-8 lg:px-10 [&::-webkit-scrollbar]:hidden">
        {TABS.map((tab, i) => (
          <button
            key={tab.label}
            type="button"
            onClick={() => setActiveTab(i)}
            className={`flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.125rem] backdrop-blur-[2.5px] transition-colors duration-300 ${
              activeTab === i
                ? "border border-accent bg-accent text-accent-foreground"
                : "border border-accent text-accent"
            }`}
          >
            <span>{tab.label}</span>
            <span className="opacity-45">{tab.images.length}</span>
          </button>
        ))}
      </div>

      <div className="relative mt-8 lg:mt-11">
        <Swiper
          key={activeTab}
          onSwiper={setSwiper}
          initialSlide={slideCount}
          onTransitionEnd={(sw) => {
            if (sw.activeIndex < slideCount) {
              sw.slideTo(sw.activeIndex + slideCount, 0, false);
            } else if (sw.activeIndex >= slideCount * 2) {
              sw.slideTo(sw.activeIndex - slideCount, 0, false);
            }
          }}
          centeredSlides
          slidesPerView="auto"
          spaceBetween={8}
          breakpoints={{ 1024: { spaceBetween: 48 } }}
          className="!overflow-visible"
        >
          {loopedImages.map((src, i) => (
            <SwiperSlide
              key={i}
              className="!h-auto !w-[21.375rem] aspect-[342/358] lg:!w-[73.75rem] lg:aspect-[1178/649]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] bg-white/15">
                <img
                  src={src}
                  alt=""
                  className="h-full w-full object-cover"
                  draggable={false}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="pointer-events-none absolute inset-0 hidden lg:flex lg:justify-center">
          <div className="relative h-full w-[73.75rem]">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => swiper?.slidePrev()}
              className="pointer-events-auto absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-[2.5px] transition-colors duration-300 hover:bg-white hover:text-accent-foreground"
            >
              <ArrowIcon className="h-3 w-3 rotate-180" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => swiper?.slideNext()}
              className="pointer-events-auto absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-[2.5px] transition-colors duration-300 hover:bg-white hover:text-accent-foreground"
            >
              <ArrowIcon className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
