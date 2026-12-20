import {
  FaEnvelope,
  FaArrowUpRightFromSquare,
  FaLinkedin,
  FaFacebook,
} from "react-icons/fa6";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/tharindu-rathnayake-4534712b2/",
    icon: FaLinkedin,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/tharindu.rathnayake",
    icon: FaFacebook,
  },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="px-6 py-24 md:px-16">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-[var(--accent)]">
            Let&apos;s connect
          </span>

          <h2 className="font-serif-display mt-6 text-4xl font-semibold leading-tight sm:text-6xl">
            Let&apos;s start a
            <br />
            conversation<span className="text-[var(--accent)]">.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[var(--muted)]">
            Whether you would like to talk about research, work
            opportunities or simply say hello, I would be happy to hear from
            you.
          </p>

          <a
            href="mailto:your-email@example.com"
            className="mt-9 inline-flex items-center gap-3 rounded-sm bg-[var(--accent)] px-7 py-3.5 text-sm font-medium text-white transition hover:bg-[#244a3f]"
          >
            <FaEnvelope size={15} />
            Send me an email
            <FaArrowUpRightFromSquare size={12} />
          </a>

          
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--line)] px-6 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
          <div>
            <p className="mt-2 text-[10px] text-[var(--muted)]">
              Designed &amp; developed by{" "}
              <a
                href="https://imagiccreation.lk"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[var(--ink)] transition hover:text-[var(--accent)]"
              >
                Imagic Creation
              </a>
            </p>
          </div>

          <div className="text-center">
            <p className="text-[10px] text-[var(--muted)]">
              © 2026 Tharindu Milan. All rights reserved.
            </p>
            
          </div>

          <a
            href="#home"
            className="text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            Back to top ↑
          </a>
        </div>
      </footer>
    </>
  );
}