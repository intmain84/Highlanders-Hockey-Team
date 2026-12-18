"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import type { StaffMember } from "@/data/staff";

const PLACEHOLDER_PHOTO = "/player-placeholder.avif";

const PHOTO_OVERLAY_GRADIENT =
  "linear-gradient(to bottom, color-mix(in srgb, var(--background) 0%, transparent) 59.354%, color-mix(in srgb, var(--background) 33%, transparent) 100%)";

export default function StaffCard({
  member,
  className,
}: {
  member: StaffMember;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const photo = member.photo || PLACEHOLDER_PHOTO;
  const photoHover = member.photoHover || member.photo || PLACEHOLDER_PHOTO;

  return (
    <div
      className={cn("flex w-full flex-col gap-4", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-2xl bg-white">
        <Image src={photo} alt="" fill className={cn("object-cover")} />
        <Image
          src={photoHover}
          alt=""
          fill
          className={cn(
            "object-cover opacity-0 transition-opacity duration-1000",
            hovered && "opacity-100",
          )}
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: PHOTO_OVERLAY_GRADIENT }}
        />
      </div>

      <div className="flex flex-1 flex-col gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-[5px]">
        <div className="flex flex-col gap-1">
          <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-foreground-muted">
            {member.role}
          </span>
          <span className="text-base text-foreground">{member.name}</span>
        </div>

        <p className="mt-auto text-sm leading-5 text-foreground">
          {member.bio}
        </p>

        <div className="h-px w-full bg-white/10" />

        <span className="text-[0.625rem] uppercase tracking-[0.125rem] text-foreground-muted">
          {member.country}
        </span>
      </div>
    </div>
  );
}
