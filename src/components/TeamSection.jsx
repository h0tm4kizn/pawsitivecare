import { GraduationCap, Code2, Database, Layout, User } from "lucide-react";
import { teamData } from "../data/site.js";

// Clean Minimal User Icon Avatar Placeholder (No Paw Icon, User Icon Only)
function UserAvatarPlaceholder() {
  return (
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 text-brand-primary border border-orange-200 shadow-xs">
      <User className="h-8 w-8 text-brand-primary" />
    </div>
  );
}

export default function TeamSection() {
  const getRoleIcon = (role) => {
    if (role.includes("Full-Stack")) return Code2;
    if (role.includes("Database")) return Database;
    return Layout;
  };

  return (
    <section id="team" className="scroll-mt-20 bg-neutral-50 py-24 md:py-36 border-t border-neutral-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-14">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-xs sm:text-sm font-bold text-brand-primary">
            <GraduationCap className="h-4 w-4" />
            <span>Academic Development Team</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-neutral-900">
            {teamData.heading}
          </h2>
          <p className="text-sm sm:text-base font-semibold text-neutral-800">
            {teamData.institution}
          </p>
          <p className="text-xs text-neutral-500 font-medium">
            {teamData.program} &bull; {teamData.academicYear}
          </p>
        </div>

        {/* Team Cards Grid with Responsive Auto Alignment */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {teamData.members.map((member, idx) => {
            const Icon = getRoleIcon(member.role);
            return (
              <div
                key={idx}
                className="flex flex-col justify-between items-center text-center rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:border-orange-300"
              >
                {/* Top: User Avatar & Name */}
                <div className="flex flex-col items-center w-full space-y-3">
                  <UserAvatarPlaceholder />

                  <h3 className="text-base font-black text-neutral-900 leading-snug">
                    {member.name}
                  </h3>

                  <div className="inline-flex items-center justify-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-[11px] font-bold text-brand-primary border border-orange-100 w-full max-w-[230px]">
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{member.role}</span>
                  </div>
                </div>

                {/* Bottom: Details */}
                <p className="mt-6 text-xs text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4 w-full">
                  {member.details}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
