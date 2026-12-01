
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart } from "lucide-react";
import { useLanguage } from "../../context/Languagecontext";

export default function InstitutionalQuoteSection() {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  // ======================================
  // BILINGUAL CONTENT
  // ======================================

  const content = isMarathi
    ? {
        name: "मोरया सामाजिक प्रतिष्ठान",

        heading: "सेवेतून मानवतेची जपणूक",

        description:
          "करुणा आणि सेवाभावाच्या प्रेरणेतून समाजातील प्रत्येक घटकासाठी अर्थपूर्ण संधी निर्माण करणे आणि सकारात्मक परिवर्तन घडवणे, यावर आमचा विश्वास आहे.",
      }
    : {
        name: "Morya Samajik Pratishthan",

        heading: "Compassion in Action",

        description:
          "Guided by compassion and a spirit of service, we believe in creating meaningful opportunities and making a positive difference in society.",
      };

  return (
    <section
      lang={isMarathi ? "mr" : "en"}
      className="relative overflow-hidden bg-[#F7F7F3] px-4 py-12 sm:py-16 lg:py-20"
    >

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-[#17392E]/[0.05] blur-[90px]" />

      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#EF6666]/[0.06] blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
          }

          whileInView={{
            opacity: 1,
            y: 0,
          }}

          viewport={{ once: true }}

          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}

          className="relative overflow-hidden rounded-3xl border border-[#17392E]/10 bg-white px-6 py-10 text-center shadow-[0_15px_50px_rgba(23,57,46,0.06)] sm:px-12 sm:py-14 lg:px-20"
        >

          {/* DECORATIVE QUOTE MARKS */}

          <div className="pointer-events-none absolute -right-2 -top-12 font-serif text-[180px] leading-none text-[#17392E]/[0.035]">
            ”
          </div>

          <div className="relative z-10">

            {/* ICON */}

            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#17392E] text-white">

              <Heart size={21} />

            </div>

            {/* INSTITUTION NAME */}

            <p
              className={`font-bold text-[#EF6666] ${
                isMarathi
                  ? "text-[13px] leading-[1.6] tracking-normal sm:text-[14px]"
                  : "text-[11px] uppercase tracking-[0.22em] sm:text-xs"
              }`}
            >

              {content.name}

            </p>

            {/* HEADING */}

            <h2
              className={`mt-3 font-extrabold text-[#17392E] ${
                isMarathi
                  ? "text-2xl leading-[1.5] tracking-normal sm:text-3xl lg:text-4xl"
                  : "text-2xl leading-[1.2] tracking-tight sm:text-3xl lg:text-4xl"
              }`}
            >

              {content.heading}

            </h2>

            {/* DESCRIPTION */}

            <p
              className={`mx-auto mt-3 max-w-2xl text-sm text-[#737D76] sm:text-base ${
                isMarathi
                  ? "leading-[1.9]"
                  : "leading-7"
              }`}
            >

              {content.description}

            </p>

            {/* DIVIDER */}

            <div className="mx-auto my-7 flex items-center justify-center gap-3">

              <span className="h-px w-12 bg-[#EF6666]/50" />

              <span className="h-2 w-2 rotate-45 bg-[#EF6666]" />

              <span className="h-px w-12 bg-[#EF6666]/50" />

            </div>

            {/* SANSKRIT TAGLINE */}

            <h3
              lang="sa"
              className="text-xl font-bold leading-[1.9] tracking-normal text-[#A83D42] sm:text-2xl lg:text-[29px]"
            >

              <span className="block">
                न त्वहं कामये राज्यं न स्वर्गं नापुनर्भवम्।
              </span>

              <span className="block">
                कामये दुःखतप्तानां प्राणिनामार्तिनाशनम्॥
              </span>

            </h3>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
