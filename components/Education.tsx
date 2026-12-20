import {
  FaGraduationCap,
  FaCalendarDays,
  FaLocationDot,
} from "react-icons/fa6";

const education = [
  {
    degree: "Bachelor of Arts Honours in Sociology",
    institution: "University of Sri Jayewardenepura",
    period: "[Start Year – Graduation Year]",
    description:
      "[Add details about his degree, main subjects, and any achievements.]",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="border-t border-[var(--line)] px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Academic journey
          </span>

          <h2 className="font-serif-display mt-5 text-4xl font-semibold sm:text-5xl">
            Education<span className="text-[var(--accent)]">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
            My studies and qualifications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative ml-2 border-l border-[var(--line)] pl-8 sm:ml-5 sm:pl-12">
          {education.map((item) => (
            <div key={item.degree} className="relative pb-6">
              {/* Timeline icon */}
              <div className="absolute -left-[39px] top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[var(--paper)] bg-[var(--accent)] text-white sm:-left-[57px]">
                <FaGraduationCap size={17} />
              </div>

              {/* Card */}
              <div className="rounded-md border border-[var(--line)] bg-white/60 p-6 shadow-[0_20px_40px_-24px_rgba(31,41,51,0.25)] sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--accent)]">
                  <FaCalendarDays size={14} />
                  {item.period}
                </div>

                <h3 className="font-serif-display mt-4 text-xl font-semibold leading-relaxed sm:text-2xl">
                  {item.degree}
                </h3>

                <div className="mt-3 flex items-center gap-2 text-sm font-medium text-[var(--muted)]">
                  <FaLocationDot size={15} />
                  {item.institution}
                </div>

                <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}