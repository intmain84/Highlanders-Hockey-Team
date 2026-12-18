"use client";

import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import PaddingGlobalSmall from "@/components/common/PaddingGlobalSmall";
import SpacerLarge from "@/components/common/SpacerLarge";
import PlayerCard from "@/components/PlayerCard";
import {
  CATEGORIES,
  PLAYERS,
  type Player,
  type PlayerCategory,
} from "@/data/players";
import { cn } from "@/lib/utils";

const CATEGORY_ORDER = CATEGORIES.map((c) => c.key);

const CATEGORY_META = Object.fromEntries(
  CATEGORIES.map((c) => [c.key, c]),
) as Record<PlayerCategory, (typeof CATEGORIES)[number]>;

type Filter = "all" | PlayerCategory;

const INNER_PADDING = "px-4 lg:px-[1.375rem]";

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

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={direction === "prev" ? "Previous" : "Next"}
      onClick={onClick}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-accent-foreground/20 text-accent-foreground transition-colors duration-300 hover:border-transparent hover:bg-white"
    >
      <ArrowIcon
        className={cn("h-3 w-3", direction === "prev" && "rotate-180")}
      />
    </button>
  );
}

function CategoryRow({
  category,
  players,
}: {
  category: PlayerCategory;
  players: Player[];
}) {
  const [swiper, setSwiper] = useState<SwiperInstance | null>(null);
  const meta = CATEGORY_META[category];
  const needsSlider = players.length > 4;

  return (
    <div className="mt-10 lg:mt-14">
      <div className={INNER_PADDING}>
        <div className="flex items-center justify-between border-b border-black/10 pb-3">
          <div className="flex items-center gap-[0.8125rem]">
            <span className="text-lg text-accent-foreground">
              {meta.headerLabel}
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-accent-foreground opacity-50" />
            <span className="text-lg text-accent-foreground opacity-50">
              {players.length}
            </span>
          </div>
          {needsSlider && (
            <div className="hidden items-center gap-2 lg:flex">
              <ArrowButton
                direction="prev"
                onClick={() => swiper?.slidePrev()}
              />
              <ArrowButton
                direction="next"
                onClick={() => swiper?.slideNext()}
              />
            </div>
          )}
        </div>
      </div>

      <div
        className={cn(
          "mt-4 flex gap-4 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden",
          INNER_PADDING,
        )}
      >
        {players.map((player) => (
          <PlayerCard
            key={player.number}
            player={player}
            className="w-57.75 shrink-0"
          />
        ))}
      </div>

      <div className={cn(INNER_PADDING, "hidden w-full lg:block")}>
        {needsSlider ? (
          <div className="relative mt-6">
            <Swiper
              onSwiper={setSwiper}
              slidesPerView={4}
              spaceBetween={24}
              loop
            >
              {players.map((player) => (
                <SwiperSlide key={player.number}>
                  <PlayerCard player={player} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-4 gap-6">
            {players.map((player) => (
              <PlayerCard key={player.number} player={player} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function RosterSection() {
  const [filter, setFilter] = useState<Filter>("all");

  const tabs = [
    { key: "all" as const, label: "All", count: PLAYERS.length },
    ...CATEGORY_ORDER.map((category) => ({
      key: category,
      label: CATEGORY_META[category].tabLabel,
      count: PLAYERS.filter((p) => p.category === category).length,
    })),
  ];

  const categoriesToRender = filter === "all" ? CATEGORY_ORDER : [filter];

  return (
    <section id="roster" className="relative w-full bg-background">
      <PaddingGlobalSmall>
        <div className="overflow-hidden rounded-[2.5rem] bg-accent py-10 lg:py-16">
          <div className={INNER_PADDING}>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2 className="text-[3.375rem] font-bold leading-[1.05] text-accent-foreground lg:text-[3.875rem]">
                Roster
              </h2>
              <p className="max-w-[27.1875rem] text-base font-medium text-accent-foreground lg:text-right">
                Meet the team. Filter the roster by position or nationality to
                discover our forwards, defencemen and goaltenders.
              </p>
            </div>
          </div>

          <div
            className={cn(
              "mt-8 flex gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] lg:mt-10 lg:gap-6 lg:overflow-visible [&::-webkit-scrollbar]:hidden",
              INNER_PADDING,
            )}
          >
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={cn(
                  "flex h-auto min-w-[8.125rem] shrink-0 cursor-pointer items-center justify-between gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.125rem] backdrop-blur-[2.5px] transition-colors duration-300 lg:h-12 lg:min-w-0 lg:flex-1 lg:px-8 lg:py-4",
                  filter === tab.key
                    ? "border-accent-foreground bg-accent-foreground text-white"
                    : "border-accent-foreground/20 text-accent-foreground",
                )}
              >
                <span>{tab.label}</span>
                <span className="opacity-45">{tab.count}</span>
              </button>
            ))}
          </div>

          {categoriesToRender.map((category) => (
            <CategoryRow
              key={category}
              category={category}
              players={PLAYERS.filter((p) => p.category === category)}
            />
          ))}
        </div>
      </PaddingGlobalSmall>
    </section>
  );
}
