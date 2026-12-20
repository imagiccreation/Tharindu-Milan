import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-x-hidden px-6 md:px-16"
    >
      {/* Navbar */}
      <section
        id="home"
        className="relative min-h-screen overflow-x-hidden px-6 pt-[76px] md:px-16"
        >

      <div className="mx-auto grid max-w-6xl items-center gap-14 py-16 md:min-h-[80vh] md:grid-cols-12 md:py-0">
        {/* Text */}
        <div className="md:col-span-7">
          <p className="fade-up text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Sociology Graduate · Researcher
          </p>

          <h1
            className="fade-up font-serif-display mt-6 text-5xl font-semibold leading-[1.1] md:text-7xl"
            style={{ animationDelay: "0.1s" }}
          >
            Understanding{" "}
            <em className="text-[var(--accent)]">people</em> and the
            society we live in.
          </h1>

          <p
            className="fade-up mt-8 max-w-xl text-lg leading-relaxed text-[var(--muted)]"
            style={{ animationDelay: "0.2s" }}
          >
            I&apos;m{" "}
            <strong className="font-medium text-[var(--ink)]">Tharindu Milan</strong>,
            a Bachelor of Arts Honours in Sociology graduate from the
            University of Sri Jayewardenepura. I study how people live, work
            and relate to one another, and I enjoy turning what I learn into
            clear, useful research.
          </p>

          <div
            className="fade-up mt-10 flex flex-wrap items-center gap-6"
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="#research"
              className="rounded-sm bg-[var(--accent)] px-7 py-3 text-sm font-medium text-white transition hover:bg-[#244a3f]"
            >
              Read my research
            </a>
            {/*<a
              href="#education"
              className="text-sm font-medium  decoration-2 underline-offset-8 transition hover:decoration-[var(--accent)]"
            >
              View education →
            </a>*/}
          </div>
        </div>

        {/* Profile card */}
        <div
          className="fade-up relative mx-auto w-full max-w-[420px] md:col-span-5"
          style={{ animationDelay: "0.25s" }}
        >
          {/* Offset outline */}
          <div className="absolute -right-5 -top-5 h-full w-full rounded-[12px] border border-[var(--accent)]" />

          {/* Card */}
          <div className="relative overflow-hidden rounded-[12px] bg-[var(--accent)] p-5 sm:p-7">
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-semibold tracking-[2px] text-white/70">
                PROFILE
              </span>
              <span className="h-px flex-1 bg-white/20" />
            </div>

            <div className="relative mt-6 aspect-[4/4.4] w-full overflow-hidden rounded-md bg-[#ece6da]">
              <Image
                src="/image/milan image.jpeg"
                alt="Tharindu Milan"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 420px"
                className="object-cover object-center"
              />
            </div>

            
          </div>

          {/* Floating tag */}
          <div className="absolute -bottom-7 -left-7 hidden rounded-lg border border-[var(--line)] bg-[var(--paper)] p-4 shadow-xl sm:block">
            <p className="text-[10px] font-bold tracking-widest text-[var(--muted)]">
              ACADEMIC INTEREST
            </p>
            <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
              Sociology &amp; Research
            </p>
          </div>
        </div>
      </div>
    </section>
    </section>
  );
}