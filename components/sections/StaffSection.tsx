import SpacerLarge from "@/components/common/SpacerLarge";
import StaffCard from "@/components/StaffCard";
import { STAFF } from "@/data/staff";

export default function StaffSection() {
  return (
    <section id="staff" className="w-full">
      <SpacerLarge />

      <div className="grid gap-8 lg:grid-cols-4 lg:gap-6 lg:px-10">
        <h2 className="px-4 text-[3.375rem] font-bold leading-[3.75rem] text-accent md:px-10 lg:px-0 lg:text-[4.5rem]">
          Staff
        </h2>

        <div className="flex gap-4 overflow-x-auto px-4 [-ms-overflow-style:none] [scrollbar-width:none] md:px-10 lg:contents [&::-webkit-scrollbar]:hidden">
          {STAFF.map((member) => (
            <StaffCard
              key={member.name}
              member={member}
              className="w-[16.25rem] shrink-0 lg:w-auto"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
