
import {
  FaAward,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const qualifications = [
  {
    title: "[Professional Qualification / Certificate]",
    organization: "[Awarding Institution]",
    year: "[Year]",
    description:
      "[Short description of the qualification or training.]",
    credential: "",
  },
];

export default function Qualifications() {
  return (
    <section id="qualifications" className="section-padding bg-[#F8F9FB]">
      <div className="section-container">

        {/* Section Heading */}
        <div className="mb-14">
          <span className="section-label">CONTINUOUS DEVELOPMENT</span>

          <h2 className="font-editorial mt-5 text-4xl text-[#172B4D] sm:text-5xl">
            Qualifications
            <span className="text-[#7892B0]">.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#788396]">
            Professional qualifications, certifications and additional
            learning experiences.
          </p>
        </div>

        {/* Qualification Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {qualifications.map((item, index) => (
            <article
              key={`${item.title}-${index}`}
              className="card p-6"
            >

              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EDF2F8] text-[#526F93]">
                  <FaAward size={23} />
                </div>

                <span className="text-xs font-bold tracking-widest text-[#9BA8B8]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-7 text-base font-bold leading-7 text-[#243752]">
                {item.title}
              </h3>

              <p className="mt-2 text-sm font-medium text-[#7890AC]">
                {item.organization}
              </p>

              <p className="mt-4 text-xs leading-6 text-[#8290A2]">
                {item.description}
              </p>

              <div className="mt-6 flex items-center justify-between border-t border-[#E7EAF0] pt-4">
                <span className="text-xs font-semibold text-[#718096]">
                  {item.year}
                </span>

                {item.credential && (
                  <a
                    href={item.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${item.title} certificate`}
                    className="text-[#7892B0] transition hover:text-[#172B4D]"
                  >
                    <FaArrowUpRightFromSquare size={16} />
                  </a>
                )}
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
