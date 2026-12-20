import Image from "next/image";
import {
  FaBookOpen,
  FaFileLines,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const researchItems = [
  {
    category: "Analytical Report",
    title: "How the 2027 Budget Affects the Public",
    description:
      "A report on the budget's impact on ordinary people, based on the views of economist Dhanusha Gihan Pathirana.",
    source: "peoples-parliament.com",
    type: "Online report",
    thumbnail: "/image/1.webp",
    link: "https://peoples-parliament.com/2027-budget-analytical-report/",
    linkLabel: "Read report",
  },
  {
    category: "Article",
    title: "Sand Mining and Sri Lanka's Environmental Crisis",
    description:
      "An article on sand mining and its environmental impact, based on the views of environmentalist Sajeewa Chamikara.",
    source: "parl.lk",
    type: "Online article",
    thumbnail: "/image/2.webp",
    link: "https://parl.lk/en/resources/articles/sand-mining-environmental-impact-sri-lanka",
    linkLabel: "Read article",
  },
  {
    category: "News Bulletin",
    title: "Monthly Law Reforms Bulletin (Sep–Oct)",
    description:
      "A monthly analysis of new draft laws, laws and executive decisions.",
    source: "peoples-parliament.com",
    type: "Online bulletin",
    thumbnail: "/image/3.webp",
    link: "https://peoples-parliament.com/law-reforms-2026-sep-oct-sinhala-online-book/",
    linkLabel: "Read bulletin",
  },
  {
    category: "Report",
    title: "People's Commission on Pandemic Justice and Health Rights",
    description:
      "The final report of the commission on pandemic justice and health rights.",
    source: "lst.lk",
    type: "PDF document",
    thumbnail: "/image/4.jpg",
    link: "https://lst.lk/wp-content/uploads/2025/09/PCPJ-Final-Report-English.pdf",
    linkLabel: "View report",
  },
];

export default function Research() {
  return (
    <section
      id="research"
      className="bg-[var(--accent)] px-6 py-24 text-[#faf7f2] md:px-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section heading */}
        <div className="mb-14">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[#faf7f2]/70">
            Academic contributions
          </span>

          <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif-display text-4xl font-semibold sm:text-5xl">
                Research &amp; publications
                <span className="text-[#faf7f2]/60">.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#faf7f2]/70">
                Reports, articles and bulletins on public policy, the
                environment and the law.
              </p>
            </div>

            <FaBookOpen
              size={44}
              className="hidden text-[#faf7f2]/30 md:block"
            />
          </div>
        </div>

        {/* Research cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {researchItems.map((item) => {
            const opensInNewTab =
              item.link.startsWith("http") || item.link.endsWith(".pdf");

            return (
              <article
                key={item.title}
                className="group flex flex-col overflow-hidden rounded-md border border-[var(--line)] bg-[var(--paper)] text-[var(--ink)] transition duration-300 hover:-translate-y-1"
              >
                {/* Thumbnail */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ece6da]">
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[var(--accent)]/40">
                      <FaFileLines size={48} />
                    </div>
                  )}

                  <span className="absolute left-4 top-4 rounded-full bg-[var(--paper)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[1.5px] text-[var(--accent)]">
                    {item.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--muted)]">
                    {item.source}
                  </p>

                  <h3 className="font-serif-display mt-3 text-2xl font-semibold leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-4 flex-1 text-sm leading-7 text-[var(--muted)]">
                    {item.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                      {item.type}
                    </span>

                    <a
                      href={item.link}
                      target={opensInNewTab ? "_blank" : undefined}
                      rel={opensInNewTab ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--accent)] transition hover:underline"
                    >
                      {item.linkLabel}
                      <FaArrowUpRightFromSquare size={12} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom strip */}
        <div className="mt-10 rounded-md border border-[#faf7f2]/20 bg-[#faf7f2]/10 p-6 sm:flex sm:items-center sm:justify-between">
          <div>
            <p className="font-serif-display text-xl">
              Interested in my research?
            </p>
            <p className="mt-2 text-xs leading-6 text-[#faf7f2]/70">
              I&apos;m happy to talk about my work and share more details.
            </p>
          </div>

          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 text-xs font-semibold underline-offset-4 hover:underline sm:mt-0"
          >
            Connect with me
            <FaArrowUpRightFromSquare size={12} />
          </a>
        </div>
      </div>
    </section>
  );
}