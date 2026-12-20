import { FaBriefcase, FaCalendarDays } from "react-icons/fa6";

const experiences = [
  {
    position: "Research Assistant",
    company: "Law and Society Trust",
    period: "Jun 2023 – Oct 2024 · Jul 2025 – Present",
    status: "Ongoing",
    description:
      "Worked on a nationwide research project under the People's Commission on Pandemic Justice and the Right to Health, looking at how Covid-19 affected public health systems and human rights.",
    responsibilities: [
      "Supported qualitative research, including public hearings and focus group discussions across diverse communities.",
      "Collected and documented community testimonies on healthcare access, policy impacts and social inequalities.",
      "Contributed to report writing and evidence-based analysis, with recommendations for reform.",
      "Coordinated project meetings involving the public commissioners.",
      "Helped produce timely reports and documents for the project team.",
      "Developed social media materials to raise public awareness of the Commission's work and the right to health.",
    ],
  },
  {
    position: "Branch Manager",
    company: "FPA Sri Lanka",
    period: "Nov 2024 – Jun 2025",
    status: "",
    description:
      "Led project planning and delivery for the branch, working with staff, volunteers and community partners.",
    responsibilities: [
      "Planned, coordinated and delivered project activities with staff, volunteers and community partners.",
      "Engaged children, youth and communities from diverse backgrounds, ensuring inclusive participation.",
      "Coordinated with schools, government institutions, civil society organisations and local stakeholders.",
      "Supported project budgets, expense tracking and resource management in line with organisational and donor requirements.",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-[var(--line)] px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Career journey
          </span>

          <h2 className="font-serif-display mt-5 text-4xl font-semibold sm:text-5xl">
            Professional experience
            <span className="text-[var(--accent)]">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
            Research, project management and community work.
          </p>
        </div>

        {/* Experience cards */}
        <div className="space-y-5">
          {experiences.map((item) => (
            <article
              key={`${item.company}-${item.position}`}
              className="rounded-md border border-[var(--line)] bg-white/60 p-6 shadow-[0_20px_40px_-24px_rgba(31,41,51,0.25)] sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:justify-between">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--accent)]">
                    <FaBriefcase size={20} />
                  </div>

                  <div>
                    <h3 className="font-serif-display text-xl font-semibold">
                      {item.position}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent)]">
                      {item.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start rounded-full border border-[var(--line)] px-3 py-2 text-xs text-[var(--muted)]">
                  <FaCalendarDays size={13} />
                  {item.period}
                </div>
              </div>

              {item.status && (
                <div className="mt-6">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
                    {item.status}
                  </span>
                </div>
              )}

              <p className="mt-5 text-sm leading-7 text-[var(--muted)]">
                {item.description}
              </p>

              {/* Responsibilities */}
              <div className="mt-6 border-t border-[var(--line)] pt-6">
                <p className="mb-4 text-xs font-bold uppercase tracking-wider">
                  Key responsibilities
                </p>

                <ul className="space-y-3">
                  {item.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="flex items-start gap-3 text-sm leading-6 text-[var(--muted)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {responsibility}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}