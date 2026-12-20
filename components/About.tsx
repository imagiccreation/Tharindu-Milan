import {
  FaBookOpen,
  FaUsers,
  FaMagnifyingGlass,
  FaLightbulb,
} from "react-icons/fa6";

const interests = [
  {
    icon: FaUsers,
    title: "Social Understanding",
    description:
      "Exploring social structures, relationships and human experiences.",
  },
  {
    icon: FaMagnifyingGlass,
    title: "Research & Analysis",
    description:
      "Investigating social issues through academic inquiry and analysis.",
  },
  {
    icon: FaBookOpen,
    title: "Academic Learning",
    description:
      "Continuously developing knowledge and understanding of society.",
  },
  {
    icon: FaLightbulb,
    title: "Critical Thinking",
    description:
      "Approaching social questions with curiosity and thoughtful perspectives.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="border-t border-[var(--line)] px-6 py-24 md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Get to know me
          </span>

          <h2 className="font-serif-display mt-5 text-4xl font-semibold sm:text-5xl">
            About me<span className="text-[var(--accent)]">.</span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* About content */}
          <div>
            <h3 className="font-serif-display text-2xl leading-relaxed">
              An academic perspective shaped by curiosity, learning and an
              interest in understanding society.
            </h3>

            <p className="mt-7 text-sm leading-8 text-[var(--muted)]">
              A dedicated and passionate professional with a strong background in project management,
              community outreach, and social research. Proven experience in coordinating community
              initiatives, working with diverse stakeholders, and supporting youth-focused programs.
              Committed to promoting reconciliation, social well-being, and community development.

            </p>

            <div className="mt-8 h-px w-full bg-[var(--line)]" />

            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Academic background
            </p>

            <p className="mt-2 text-sm font-semibold">
              Bachelor of Arts Honours in Sociology
            </p>
          </div>

          {/* Academic interests */}
          <div className="grid gap-4 sm:grid-cols-2">
            {interests.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-md border border-[var(--line)] bg-white/60 p-6 shadow-[0_20px_40px_-24px_rgba(31,41,51,0.25)]"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--accent)]">
                    <Icon size={20} />
                  </div>

                  <span className="text-[10px] font-bold tracking-widest text-[var(--muted)]">
                    0{index + 1}
                  </span>

                  <h4 className="mt-2 text-base font-semibold">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-xs leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}