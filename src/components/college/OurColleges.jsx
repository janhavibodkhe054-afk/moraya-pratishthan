import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  GraduationCap,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "../../context/Languagecontext";

const colleges = [
  {
    id: "01",
    logo: "/laxman.jpeg",
    en: {
      name: "Loknete Aamdaar Laxman Jagtap Paramedical College",
      description:
        "Located in New Sangvi, Pune, the college is associated with Morya Samajik Pratishthan's mission of expanding access to practical, career-oriented paramedical education.",
      location: "New Sangvi, Pune",
    },
    mr: {
      name: "लोकनेते आमदार लक्ष्मण जगताप पॅरामेडिकल कॉलेज",
      description:
        "नवी सांगवी, पुणे येथे स्थित हे महाविद्यालय प्रात्यक्षिकाधारित आणि करिअर-केंद्रित पॅरामेडिकल शिक्षणाच्या संधी उपलब्ध करून देण्याच्या संस्थेच्या उद्दिष्टाशी संलग्न आहे.",
      location: "नवी सांगवी, पुणे",
    },
  },
  {
    id: "02",
    logo: "/moraya.jpeg",
    en: {
      name: "Kailasabhau Chandgude Paramedical College",
      description:
        "An associated educational institution supporting skill-based learning and career development in paramedical and healthcare-related disciplines.",
      location: "",
    },
    mr: {
      name: "कैलासभाऊ चांदगुडे पॅरामेडिकल कॉलेज",
      description:
        "पॅरामेडिकल आणि आरोग्यसेवा क्षेत्रातील कौशल्याधारित शिक्षण व करिअर विकासाला प्रोत्साहन देणारी संलग्न शैक्षणिक संस्था.",
      location: "",
    },
  },
  {
    id: "03",
    logo: "/moraya.jpeg",
    en: {
      name: "Shri Morya Institute of Paramedical Health Science",
      description:
        "Located in Chinchwad, Pune, the institute focuses on practical healthcare education, professional development and employment readiness.",
      location: "Chinchwad, Pune",
    },
    mr: {
      name: "श्री मोरया इन्स्टिट्यूट ऑफ पॅरामेडिकल हेल्थ सायन्स",
      description:
        "चिंचवड, पुणे येथे स्थित ही संस्था प्रात्यक्षिकाधारित आरोग्य शिक्षण, व्यावसायिक विकास आणि रोजगारासाठी आवश्यक कौशल्यांवर भर देते.",
      location: "चिंचवड, पुणे",
    },
  },
];

export default function OurColleges() {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const content = isMarathi
    ? {
        eyebrow: "आमच्या शैक्षणिक संस्था",
        heading1: "आमची तीन",
        heading2: "महाविद्यालये.",
        subtitle:
          "कौशल्याधारित शिक्षण आणि व्यावसायिक प्रगतीसाठी कार्यरत संलग्न शैक्षणिक संस्था.",
        footer:
          "कौशल्याधारित शिक्षणातून करिअरच्या नव्या संधी.",
      }
    : {
        eyebrow: "OUR EDUCATIONAL INSTITUTIONS",
        heading1: "Our Three",
        heading2: "Colleges.",
        subtitle:
          "Associated educational institutions supporting practical learning and career development.",
        footer:
          "Supporting career-focused learning through skill-based education.",
      };

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 28 },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.15,
    },
    transition: {
      duration: reduceMotion ? 0 : 0.7,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="our-colleges"
      lang={isMarathi ? "mr" : "en"}
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* SOFT BACKGROUND ACCENT */}

      <div className="pointer-events-none absolute -right-32 top-0 h-[350px] w-[350px] rounded-full bg-[#EAF4EC]/50 blur-[90px]" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}

        <div className="mb-11 grid gap-5 md:grid-cols-[1fr_0.8fr] md:items-end">

          <div>
            <motion.div
              {...reveal(0)}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-[2px] w-9 bg-[#EF4444]" />

              <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#006B2E]">
                {content.eyebrow}
              </span>
            </motion.div>

            <motion.h2
              {...reveal(0.1)}
              className="text-[clamp(2rem,3vw,3.1rem)] font-black leading-[1.15] tracking-[-0.035em] text-[#17392E]"
            >
              {content.heading1}{" "}

              <span className="text-[#EF4444]">
                {content.heading2}
              </span>
            </motion.h2>
          </div>

          <motion.p
            {...reveal(0.2)}
            className="max-w-[440px] text-[15px] leading-[1.8] text-[#66746B] md:pb-1"
          >
            {content.subtitle}
          </motion.p>

        </div>

        {/* COLLEGE DIRECTORY */}

        <div className="overflow-hidden rounded-[24px] border border-[#E0E9E2] bg-[#FAFCFA]">

          {colleges.map((college, index) => {
            const item = isMarathi
              ? college.mr
              : college.en;

            return (
              <motion.article
                key={college.id}
                {...reveal(index * 0.12)}
                className={`group relative overflow-hidden transition-colors duration-500 hover:bg-[#F0F7F1] ${
                  index !== colleges.length - 1
                    ? "border-b border-[#E0E9E2]"
                    : ""
                }`}
              >

                {/* HOVER LEFT ACCENT */}

                <div className="absolute bottom-0 left-0 top-0 w-[3px] origin-bottom scale-y-0 bg-[#EF4444] transition-transform duration-500 group-hover:scale-y-100" />

                <div className="grid gap-5 px-5 py-7 sm:grid-cols-[120px_1fr] sm:items-center sm:gap-6 sm:px-8 sm:py-9 lg:grid-cols-[145px_1fr_190px] lg:gap-9 lg:px-10">

                  {/* COLLEGE LOGO */}

                  <div className="relative flex items-center">

                    <div className="relative flex h-[115px] w-[115px] shrink-0 items-center justify-center overflow-hidden rounded-[18px] border border-[#DFE9E1] bg-white p-3 shadow-[0_5px_20px_rgba(23,57,46,0.04)] transition-[border-color,box-shadow] duration-500 group-hover:border-[#B7D0BD] group-hover:shadow-[0_10px_30px_rgba(23,57,46,0.08)] lg:h-[135px] lg:w-[135px]">

                      <img
                        src={college.logo}
                        alt={`${college.en.name} Logo`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />

                    </div>

                    {/* COLLEGE NUMBER */}

                    <span className="absolute -bottom-2 -left-2 flex h-7 w-7 items-center justify-center rounded-lg border-2 border-white bg-[#17392E] text-[10px] font-bold text-white shadow-sm transition-colors duration-300 group-hover:bg-[#EF4444]">
                      {college.id}
                    </span>

                  </div>

                  {/* MAIN CONTENT */}

                  <div className="max-w-[720px]">

                    {/* COLLEGE NAME - BLUE COLOR */}

                    <h3
                      className={`text-[20px] font-extrabold text-[#1D4ED8] transition-colors duration-300 group-hover:text-[#1E40AF] sm:text-[23px] ${
                        isMarathi
                          ? "leading-[1.6] tracking-normal"
                          : "leading-[1.35] tracking-[-0.025em]"
                      }`}
                    >
                      {item.name}
                    </h3>

                    <p className="mt-3 text-[14px] leading-[1.85] text-[#66746B] sm:text-[15px]">
                      {item.description}
                    </p>

                  </div>

                  {/* RIGHT SIDE */}

                  <div className="flex items-center justify-between gap-4 border-t border-[#E1EAE3] pt-4 sm:col-start-2 lg:col-start-auto lg:justify-end lg:border-t-0 lg:pt-0">

                    {item.location ? (
                      <div className="flex items-center gap-2">

                        <MapPin
                          size={17}
                          className="shrink-0 text-[#EF4444]"
                        />

                        <span className="text-[13px] font-semibold text-[#17392E]">
                          {item.location}
                        </span>

                      </div>
                    ) : (
                      <div />
                    )}

                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#DCE8DE] bg-white text-[#17392E] transition-all duration-300 group-hover:rotate-45 group-hover:border-[#EF4444] group-hover:bg-[#EF4444] group-hover:text-white"
                    >
                      <ArrowUpRight size={19} />
                    </div>

                  </div>

                </div>
              </motion.article>
            );
          })}

        </div>

        {/* BOTTOM NOTE */}

        <motion.div
          {...reveal(0.2)}
          className="mt-7 flex items-center gap-3"
        >
          <GraduationCap
            size={19}
            className="shrink-0 text-[#006B2E]"
          />

          <p className="text-[13px] font-medium text-[#66746B]">
            {content.footer}
          </p>
        </motion.div>

      </div>
    </section>
  );
}