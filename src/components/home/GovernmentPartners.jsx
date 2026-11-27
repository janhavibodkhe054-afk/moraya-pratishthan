
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Landmark,
  HeartPulse,
  Handshake,
  GraduationCap,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "../../context/Languagecontext";

const PARTNERS = [
  {
    id: "barti",
    icon: Landmark,
    name: "BARTI",
    fullName: "Dr. Babasaheb Ambedkar Research & Training Institute",
    fullNameMr: "डॉ. बाबासाहेब आंबेडकर संशोधन व प्रशिक्षण संस्था",
    type: "Government Institution",
    typeMr: "शासकीय संस्था",
    description:
      "Paramedical skill development, livelihood programs and scholarship support.",
    descriptionMr:
      "पॅरामेडिकल कौशल्य विकास, उपजीविका कार्यक्रम आणि शिष्यवृत्ती सहाय्य.",
  },
  {
    id: "arti",
    icon: Landmark,
    name: "ARTI",
    fullName: "Anna Bhau Sathe Research & Training Institute",
    fullNameMr: "अण्णा भाऊ साठे संशोधन व प्रशिक्षण संस्था",
    type: "Government Institution",
    typeMr: "शासकीय संस्था",
    description:
      "Skill development initiatives and financial support for marginalised communities.",
    descriptionMr:
      "वंचित समुदायांसाठी कौशल्य विकास उपक्रम आणि आर्थिक सहाय्य.",
  },
  {
    id: "healthcare",
    icon: HeartPulse,
    name: "Healthcare Institutions",
    nameMr: "आरोग्यसेवा संस्था",
    fullName: "Hospitals & Healthcare Institutions",
    fullNameMr: "रुग्णालये आणि आरोग्यसेवा संस्था",
    type: "Healthcare Collaboration",
    typeMr: "आरोग्यसेवा सहकार्य",
    description:
      "Practical training, clinical exposure, internships and placement opportunities.",
    descriptionMr:
      "व्यावहारिक प्रशिक्षण, क्लिनिकल अनुभव, इंटर्नशिप आणि रोजगाराच्या संधी.",
  },
  {
    id: "csr",
    icon: Handshake,
    name: "CSR Partners",
    nameMr: "CSR भागीदार",
    fullName: "Bajaj Finserv & SOS Children's Villages India",
    type: "Corporate Collaboration",
    typeMr: "कॉर्पोरेट सहकार्य",
    description:
      "Program funding, expansion of initiatives and greater social impact.",
    descriptionMr:
      "उपक्रमांसाठी आर्थिक सहाय्य, कार्यक्रमांचा विस्तार आणि सामाजिक प्रभाव.",
  },
];

const AFFILIATIONS = [
  {
    id: "sdis",
    image: "/g1.jpg",
    name: "Skill Development Initiative Scheme",
    nameMr: "कौशल्य विकास उपक्रम योजना",
    wide: true,
  },
  {
    id: "nsdc",
    image: "/g2.webp",
    name: "National Skill Development Corporation",
    nameMr: "राष्ट्रीय कौशल्य विकास महामंडळ",
  },
  {
    id: "msbvee",
    image: "/g3.webp",
    name: "Maharashtra State Board of Vocational Education Examination",
    nameMr: "महाराष्ट्र राज्य व्यवसाय शिक्षण परीक्षा मंडळ",
  },
  {
    id: "tmv",
    image: "/g4.webp",
    name: "Tilak Maharashtra Vidyapeeth",
    nameMr: "टिळक महाराष्ट्र विद्यापीठ",
  },
  {
    id: "nulm",
    image: "/g5.webp",
    name: "National Urban Livelihoods Mission",
    nameMr: "राष्ट्रीय नागरी उपजीविका अभियान",
  },
  {
    id: "mssds",
    image: "/g6.webp",
    name: "Maharashtra State Skill Development Society",
    nameMr: "महाराष्ट्र राज्य कौशल्य विकास सोसायटी",
  },
  {
    id: "msbsvet",
    image: "/g7.webp",
    name: "Maharashtra State Board of Skill, Vocational Education and Training",
    nameMr: "महाराष्ट्र राज्य कौशल्य, व्यवसाय शिक्षण व प्रशिक्षण मंडळ",
  },
];

export default function GovernmentPartners() {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const content = isMarathi
    ? {
        eyebrow: "सहकार्य आणि भागीदारी",
        heading1: "शासकीय संस्थांच्या सहकार्याने",
        heading2: "सामाजिक परिवर्तनाकडे वाटचाल.",
        description:
          "मोरया सामाजिक प्रतिष्ठान शासकीय संस्था, आरोग्यसेवा संस्था आणि CSR भागीदारांच्या सहकार्याने कौशल्य विकास, व्यावसायिक शिक्षण, रोजगाराच्या संधी आणि सामाजिक सक्षमीकरणासाठी कार्यरत आहे.",

        highlight: "शासकीय आणि संस्थात्मक सहकार्य",

        feature1: "कौशल्य विकास",
        feature2: "व्यावसायिक प्रशिक्षण",
        feature3: "रोजगाराच्या संधी",
        feature4: "सामाजिक सक्षमीकरण",

        affiliationEyebrow: "संस्थात्मक संलग्नता",
        affiliationHeading1: "आमच्या संलग्नता",
        affiliationHeading2: "आणि मान्यता",
        affiliationDescription:
          "कौशल्य विकास, व्यावसायिक शिक्षण आणि प्रशिक्षण क्षेत्रातील आमच्या संस्थात्मक संलग्नता.",
      }
    : {
        eyebrow: "GOVERNMENT & INSTITUTIONAL COLLABORATIONS",
        heading1: "Working Together.",
        heading2: "Creating Greater Impact.",
        description:
          "Morya Samajik Pratishthan works in collaboration with government institutions, healthcare organisations and CSR partners to advance skill development, vocational education, employment opportunities and social empowerment.",

        highlight: "Government & Institutional Partnerships",

        feature1: "Skill Development",
        feature2: "Vocational Training",
        feature3: "Employment Opportunities",
        feature4: "Social Empowerment",

        affiliationEyebrow: "INSTITUTIONAL ASSOCIATIONS",
        affiliationHeading1: "Affiliations &",
        affiliationHeading2: "Accreditations",
        affiliationDescription:
          "Our institutional associations across skill development, vocational education and professional training.",
      };

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 24 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: 0.65,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  const features = [
    content.feature1,
    content.feature2,
    content.feature3,
    content.feature4,
  ];

  return (
    <section
      id="government-partners"
      className="relative isolate overflow-hidden bg-[#F7F9F7] px-5 py-14 sm:px-8 lg:py-20"
    >
      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -right-48 -top-48 h-[500px] w-[500px] rounded-full border border-[#E1EBE3]" />

      <div className="pointer-events-none absolute -right-36 -top-36 h-[400px] w-[400px] rounded-full border border-[#E1EBE3]" />

      <div className="relative mx-auto max-w-[1240px]">

        {/* ====================================== */}
        {/* GOVERNMENT COLLABORATION HEADER */}
        {/* ====================================== */}

        <motion.div
          {...reveal()}
          className="mx-auto mb-10 max-w-[900px] text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">

            <span className="h-[2px] w-7 shrink-0 bg-[#EF4444]" />

            <span className="text-[10px] font-extrabold uppercase tracking-[0.15em] text-[#447355] sm:text-[11px]">
              {content.eyebrow}
            </span>

            <span className="h-[2px] w-7 shrink-0 bg-[#EF4444]" />

          </div>

          <h2 className="text-[clamp(1.9rem,3.2vw,2.85rem)] font-extrabold leading-[1.2] tracking-[-0.035em] text-[#17392E]">

            {content.heading1}{" "}

            <span className="text-[#EF4444]">
              {content.heading2}
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-[800px] text-[14px] leading-[1.9] text-[#65766A] sm:text-[15px]">
            {content.description}
          </p>
        </motion.div>

        {/* ====================================== */}
        {/* GOVERNMENT HIGHLIGHT STRIP */}
        {/* ====================================== */}

        <motion.div
          {...reveal(0.1)}
          className="relative mb-5 overflow-hidden rounded-[20px] bg-[#17392E] px-6 py-6 sm:px-8"
        >
          <div className="pointer-events-none absolute -right-20 -top-32 h-[300px] w-[300px] rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -right-10 -top-24 h-[230px] w-[230px] rounded-full border border-white/10" />

          <div className="relative flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#FF8179]">
                <Landmark size={25} strokeWidth={1.7} />
              </div>

              <h3 className="text-[16px] font-bold leading-snug text-white sm:text-[18px]">
                {content.highlight}
              </h3>

            </div>

            <div className="flex flex-wrap gap-2">

              {features.map((feature) => (
                <span
                  key={feature}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-medium text-[#E0EDE3]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF8179]" />

                  {feature}
                </span>
              ))}

            </div>

          </div>
        </motion.div>

        {/* ====================================== */}
        {/* PARTNER CARDS */}
        {/* ====================================== */}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

          {PARTNERS.map((partner, index) => {
            const Icon = partner.icon;

            return (
              <motion.article
                key={partner.id}
                {...reveal(index * 0.1)}
                className="group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-[#DFE8E1] bg-white p-6 shadow-[0_5px_20px_rgba(23,57,46,0.035)] transition-[border-color,box-shadow] duration-300 hover:border-[#A9C7B1] hover:shadow-[0_15px_35px_rgba(23,57,46,0.08)]"
              >

                {/* HOVER ACCENT */}

                <div className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-[#EF4444] transition-transform duration-500 group-hover:scale-x-100" />

                {/* ICON */}

                <div className="mb-5 flex items-center justify-between">

                  <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[#EAF2EC] text-[#17392E] transition-colors duration-300 group-hover:bg-[#17392E] group-hover:text-white">

                    <Icon size={23} strokeWidth={1.7} />

                  </div>

                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="text-[#B5C4B9] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#EF4444]"
                  />

                </div>

                {/* CATEGORY */}

                <span className="mb-2 text-[10px] font-bold uppercase tracking-[0.07em] text-[#D65C51]">

                  {isMarathi
                    ? partner.typeMr
                    : partner.type}

                </span>

                {/* NAME */}

                <h3 className="text-[19px] font-extrabold leading-[1.3] tracking-[-0.025em] text-[#17392E]">

                  {isMarathi
                    ? partner.nameMr || partner.name
                    : partner.name}

                </h3>

                {/* FULL NAME */}

                <p className="mt-2 text-[12px] font-semibold leading-[1.7] text-[#526D59]">

                  {isMarathi
                    ? partner.fullNameMr || partner.fullName
                    : partner.fullName}

                </p>

                <div className="my-4 h-px bg-[#E7EEE8]" />

                {/* DESCRIPTION */}

                <p className="flex-1 text-[13px] leading-[1.8] text-[#748278]">

                  {isMarathi
                    ? partner.descriptionMr
                    : partner.description}

                </p>

              </motion.article>
            );
          })}

        </div>

        {/* ====================================== */}
        {/* SECTION DIVIDER */}
        {/* ====================================== */}

        <div className="my-12 flex items-center gap-4 lg:my-16">

          <span className="h-px flex-1 bg-[#DCE7DE]" />

          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE7DE] bg-white text-[#17392E]">

            <GraduationCap size={21} strokeWidth={1.7} />

          </div>

          <span className="h-px flex-1 bg-[#DCE7DE]" />

        </div>

        {/* ====================================== */}
        {/* AFFILIATIONS HEADER */}
        {/* ====================================== */}

        <motion.div
          {...reveal()}
          className="mx-auto mb-8 max-w-[850px] text-center"
        >

          <div className="mb-4 flex items-center justify-center gap-3">

            <span className="h-[2px] w-7 bg-[#EF4444]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#447355]">
              {content.affiliationEyebrow}
            </span>

            <span className="h-[2px] w-7 bg-[#EF4444]" />

          </div>

          <h2 className="text-[clamp(1.8rem,3vw,2.65rem)] font-extrabold leading-[1.2] tracking-[-0.035em] text-[#17392E]">

            {content.affiliationHeading1}{" "}

            <span className="text-[#EF4444]">
              {content.affiliationHeading2}
            </span>

          </h2>

          <p className="mx-auto mt-4 max-w-[720px] text-[14px] leading-[1.85] text-[#65766A] sm:text-[15px]">
            {content.affiliationDescription}
          </p>

        </motion.div>

        {/* ====================================== */}
        {/* AFFILIATION LOGOS */}
        {/* ====================================== */}

        <div className="overflow-hidden rounded-[24px] border border-[#DFE8E1] bg-white p-3 shadow-[0_10px_40px_rgba(23,57,46,0.04)] sm:p-5">

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">

            {AFFILIATIONS.map((item, index) => (
              <motion.div
                key={item.id}
                {...reveal((index % 4) * 0.1)}
                className={`group relative flex flex-col items-center justify-center rounded-[15px] border border-[#E8EEE9] bg-white px-4 py-5 transition-[border-color,box-shadow] duration-300 hover:border-[#B4CFBC] hover:shadow-[0_8px_25px_rgba(23,57,46,0.06)] sm:px-6 sm:py-6 ${
                  item.wide ? "col-span-2" : ""
                }`}
              >

                {/* LOGO */}

                <div className="flex h-[90px] w-full items-center justify-center sm:h-[115px]">

                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-contain transition-transform duration-500 group-hover:scale-105 ${
                      item.wide
                        ? "max-w-[420px]"
                        : "max-w-[210px]"
                    }`}
                  />

                </div>

                {/* NAME */}

                <h3 className="mt-4 text-center text-[11px] font-semibold leading-[1.65] text-[#52675A] sm:text-[12px]">

                  {isMarathi
                    ? item.nameMr
                    : item.name}

                </h3>

              </motion.div>
            ))}

          </div>

        </div>

        {/* BOTTOM ACCENT */}

        <div className="mt-8 flex items-center justify-center gap-2">

          <span className="h-px w-12 bg-[#CBDDCF]" />

          <span className="h-1.5 w-1.5 rotate-45 bg-[#EF4444]" />

          <span className="h-px w-12 bg-[#CBDDCF]" />

        </div>

      </div>
    </section>
  );
}
