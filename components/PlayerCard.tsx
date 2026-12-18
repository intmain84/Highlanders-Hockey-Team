"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Player } from "@/data/players";

const PLACEHOLDER_PHOTO = "/player-placeholder.avif";
const PLACEHOLDER_PHOTO_HOVER = "/player-placeholder.avif";

const PHOTO_OVERLAY_GRADIENT =
  "linear-gradient(to bottom, color-mix(in srgb, var(--background) 0%, transparent) 59.354%, color-mix(in srgb, var(--background) 33%, transparent) 100%)";

function Stat({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex w-[2.8125rem] flex-col gap-[0.1875rem]">
      <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-accent-foreground/50">
        {label}
      </span>
      <span
        className={cn(
          "text-xs",
          value ? "text-accent-foreground" : "text-accent-foreground/45",
        )}
      >
        {value ?? "—"}
      </span>
    </div>
  );
}

export default function PlayerCard({
  player,
  className,
}: {
  player: Player;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const photo = player.photo || PLACEHOLDER_PHOTO;
  const photoHover =
    player.photoHover || player.photo || PLACEHOLDER_PHOTO_HOVER;

  return (
    <div
      className={cn("flex h-full w-full flex-col rounded-[1.25rem]", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-321/335 w-full shrink-0 overflow-hidden rounded-t-[1.25rem] bg-white">
        <div className="pointer-events-none absolute inset-0 border border-dashed border-white/15" />
        <div className="absolute inset-0 bg-white/5" />
        <Image src={photo} alt="" fill className={cn("object-cover")} />
        <Image
          src={photoHover}
          alt=""
          fill
          className={cn(
            "object-cover opacity-0 transition-opacity duration-900",
            hovered && "opacity-100",
          )}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: PHOTO_OVERLAY_GRADIENT }}
        />
        <div className="pointer-events-none absolute bottom-[1.3025rem] left-3  translate-y-1/2 text-[5.375rem] leading-[4.3rem] tracking-[-0.3125rem] text-white opacity-94">
          {player.number}
        </div>
        <div className="absolute right-[0.625rem] top-[0.625rem] flex h-[1.4375rem] min-w-[1.875rem] items-center justify-center rounded-full border border-accent-foreground/10 bg-accent px-1.5 text-[0.625rem] font-medium uppercase text-accent-foreground">
          {player.positionBadge}
        </div>
      </div>

      <div className="flex w-full flex-1 flex-col gap-3 rounded-b-[1.25rem] border border-t-0 border-accent-foreground/10 px-4 py-3">
        <div className="flex items-center justify-between">
          <span className="text-base font-medium text-accent-foreground">
            {player.name}
          </span>
          <span className="text-[0.625rem] font-medium uppercase tracking-[0.125rem] text-accent-foreground/50">
            {player.country ?? "—"}
          </span>
        </div>

        <div className="flex h-[2.9375rem] items-center justify-between border-y border-accent-foreground/10 py-2">
          <Stat
            label="Ht"
            value={player.heightCm ? `${player.heightCm} cm` : undefined}
          />
          <Stat
            label="Wt"
            value={player.weightKg ? `${player.weightKg} kg` : undefined}
          />
          <Stat label="Sh" value={player.shoots} />
          <Stat label="Age" value={player.age?.toString()} />
        </div>

        <div className="w-full text-[0.625rem] font-medium uppercase tracking-[0.125rem] text-accent-foreground/50">
          {player.birthplace ?? "Birthplace to confirm"}
        </div>
      </div>
    </div>
  );
}
