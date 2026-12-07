
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ArrowUp,
  MapPin,
  Mail,
  Phone,
  Navigation,
  HeartHandshake,
  Download,
  FileText,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import { useLanguage } from "../context/Languagecontext";

/* ==========================================
   SETTINGS
========================================== */

const settings = {
  logo: "/logo.webp",

  phone: "",
  email: "",

  mapQuery: "Pune, Maharashtra, India",

  facebook: "",

  instagram:
    "https://www.instagram.com/sri_morya_samajik_pratishthan?utm_source=qr&hvrq=NHFuZ2Y2M2J6Z3lu",

  whatsapp: "https://wa.me/918805600369",

  developerName: "Hashgrid Technologies Pvt. Ltd.",

  developerWebsite: "https://www.hashgridtech.com/",

 englishBooklet: "/Booklet-English-1.pdf",
marathiBooklet: "/Booklet-Marathi-1.pdf",
};

/* ==========================================
   TRANSLATIONS
========================================== */

const translations = {
  en: {
    brand: "Morya Samajik Pratishthan",

    established: "EST. 1995",

    address: "Pune, Maharashtra, India",

    tagline:
      "Empowering People. Transforming Communities.",

    description:
      "Creating opportunities through education, healthcare, skill development and community empowerment since 1995.",

    pages: "Explore",

    contact: "Contact Us",

    social: "Stay Connected",

    directions: "Get Directions",

    top: "Back to Top",

    rights: "All rights reserved.",

    donate: "Donate Now",

    comingSoon: "Coming Soon",

    booklet: "Download Booklet",

    englishBooklet: "English Booklet",

    marathiBooklet: "मराठी माहिती पुस्तिका",

    pdf: "PDF Document",

    download: "Download",

    links: [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Colleges", to: "/colleges" },
      { label: "Courses", to: "/courses" },
      { label: "Programs", to: "/programs" },
      { label: "CSR", to: "/csr" },
      { label: "UN Exposure", to: "/un-exposure" },
      { label: "Stories", to: "/success-stories" },
      { label: "Gallery", to: "/gallery" },
      { label: "Contact", to: "/contact" },
    ],
  },

  mr: {
    brand: "मोरया सामाजिक प्रतिष्ठान",

    established: "स्थापना १९९५",

    address: "पुणे, महाराष्ट्र, भारत",

    tagline:
      "लोकांचे सक्षमीकरण. समाजाचे परिवर्तन.",

    description:
      "१९९५ पासून शिक्षण, आरोग्यसेवा, कौशल्य विकास आणि सामाजिक सक्षमीकरणाच्या माध्यमातून संधी निर्माण करण्यासाठी कार्यरत.",

    pages: "सर्व पेजेस",

    contact: "संपर्क साधा",

    social: "आमच्याशी जोडले जा",

    directions: "मार्गदर्शन मिळवा",

    top: "वर जा",

    rights: "सर्व हक्क राखीव.",

    donate: "आता देणगी द्या",

    comingSoon: "लवकरच उपलब्ध",

    booklet: "माहिती पुस्तिका डाउनलोड करा",

    englishBooklet: "English Booklet",

    marathiBooklet: "मराठी माहिती पुस्तिका",

    pdf: "PDF दस्तऐवज",

    download: "डाउनलोड करा",

    links: [
      { label: "मुख्यपृष्ठ", to: "/" },
      { label: "आमच्याविषयी", to: "/about" },
      { label: "महाविद्यालये", to: "/colleges" },
      { label: "अभ्यासक्रम", to: "/courses" },
      { label: "उपक्रम", to: "/programs" },
      { label: "CSR", to: "/csr" },
      {
        label: "आंतरराष्ट्रीय सहभाग",
        to: "/un-exposure",
      },
      {
        label: "यशोगाथा",
        to: "/success-stories",
      },
      { label: "गॅलरी", to: "/gallery" },
      { label: "संपर्क", to: "/contact" },
      { label: "देणगी द्या", to: "/donate" },
    ],
  },
};

/* ==========================================
   SOCIAL MEDIA DATA
========================================== */

const socials = [
  {
    name: "Facebook",
    url: settings.facebook,
    Icon: FaFacebookF,
    color: "bg-[#1877F2]",
    shadow: "hover:shadow-[#1877F2]/30",
  },
  {
    name: "Instagram",
    url: settings.instagram,
    Icon: FaInstagram,
    color:
      "bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FCAF45]",
    shadow: "hover:shadow-[#E1306C]/30",
  },
  {
    name: "WhatsApp",
    url: settings.whatsapp,
    Icon: FaWhatsapp,
    color: "bg-[#25D366]",
    shadow: "hover:shadow-[#25D366]/30",
  },
];

/* ==========================================
   SOCIAL ICONS COMPONENT
========================================== */

function SocialIcons({ comingSoon }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">

      {socials.map(
        ({ name, url, Icon, color, shadow }) => {

          const className = `
            group relative flex h-10 w-10
            shrink-0 items-center justify-center
            overflow-hidden rounded-xl
            border border-white/10
            text-white
            transition-all duration-300
            ${color}
            ${shadow}
          `;

          if (!url?.trim()) {
            return (
              <span
                key={name}
                title={`${name} - ${comingSoon}`}
                aria-label={`${name} - ${comingSoon}`}
                aria-disabled="true"
                className={`${className} cursor-not-allowed`}
              >
                <Icon size={18} aria-hidden="true" />
              </span>
            );
          }

          return (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              title={name}
              className={`${className} hover:-translate-y-1 hover:scale-105 hover:shadow-lg`}
            >

              {/* SHINE EFFECT */}

              <span className="pointer-events-none absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-all duration-500 group-hover:left-[150%]" />

              <Icon
                size={19}
                aria-hidden="true"
                className="relative z-10"
              />

            </a>
          );
        }
      )}

    </div>
  );
}

/* ==========================================
   DOWNLOAD BOOKLET COMPONENT
========================================== */

function BookletDownloads({ t, isMarathi }) {

  const booklets = [
    {
      id: "english",
      title: t.englishBooklet,
      url: settings.englishBooklet,
      filename: "Booklet-English-1.pdf",
      lang: "en",
    },
    {
      id: "marathi",
      title: t.marathiBooklet,
      url: settings.marathiBooklet,
      filename: "Booklet-Marathi-1.pdf",
      lang: "mr",
    },
  ];

  return (
    <div className="mt-6 max-w-[350px] border-t border-white/10 pt-5">

      {/* SECTION HEADING */}

      <h3
        className={`mb-3 flex items-center gap-2 text-[11px] font-bold text-white/70 ${
          isMarathi
            ? "leading-relaxed tracking-normal"
            : "uppercase tracking-[0.12em]"
        }`}
      >

        <Download
          size={14}
          className="shrink-0 text-[#FF7700]"
        />

        {t.booklet}

      </h3>

      {/* BOOKLET DOWNLOAD BUTTONS */}

      <div className="grid gap-2.5">

        {booklets.map((booklet) => (

          <a
            key={booklet.id}
            href={booklet.url}
            download={booklet.filename}
            aria-label={`${t.download}: ${booklet.title}`}
            title={`${t.download}: ${booklet.title}`}
            className="group relative flex items-center gap-3 overflow-hidden rounded-xl border border-white/10 bg-white/[0.045] px-3 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FF7700]/50 hover:bg-[#FF7700]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF7700]"
          >

            {/* FILE ICON */}

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#FF7700]/20 bg-[#FF7700]/10 text-[#FF7700] transition-all duration-300 group-hover:bg-[#FF7700] group-hover:text-white">

              <FileText
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
              />

            </div>

            {/* BOOKLET INFORMATION */}

            <div className="min-w-0 flex-1">

              <p
                lang={booklet.lang}
                className="text-[12px] font-semibold leading-[1.6] text-white transition-colors duration-300 group-hover:text-[#FFAA55] sm:text-[13px]"
              >

                {booklet.title}

              </p>

              <span className="mt-0.5 block text-[10px] font-medium text-white/40">

                {t.pdf}

              </span>

            </div>

            {/* DOWNLOAD ICON */}

            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 text-[#FF7700] transition-all duration-300 group-hover:border-[#FF7700] group-hover:bg-[#FF7700] group-hover:text-white">

              <Download
                size={16}
                strokeWidth={2}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />

            </div>

          </a>

        ))}

      </div>

    </div>
  );
}

/* ==========================================
   FOOTER COMPONENT
========================================== */

export default function Footer() {

  const { language } = useLanguage();

  const isMarathi = language === "mr";

  const t = translations[isMarathi ? "mr" : "en"];

  const mapUrl =
    `https://www.google.com/maps?q=${encodeURIComponent(
      settings.mapQuery
    )}&output=embed`;

  const directionsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(settings.mapQuery);

  return (
    <footer
      lang={isMarathi ? "mr" : "en"}
      className="relative isolate overflow-hidden bg-[#19231F] text-white"
    >

      {/* ======================================
          DECORATIVE BACKGROUND
      ====================================== */}

      <div className="pointer-events-none absolute inset-0">

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />

        <div className="absolute -left-32 -top-32 h-[320px] w-[320px] rounded-full bg-[#EF4444]/[0.08] blur-[100px]" />

        <div className="absolute -bottom-32 right-0 h-[320px] w-[320px] rounded-full bg-[#006B2E]/[0.09] blur-[100px]" />

      </div>

      {/* TOP ACCENT */}

      <div className="h-[3px] bg-gradient-to-r from-transparent via-[#EF4444] to-transparent" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">

        {/* ======================================
            MAIN GRID
        ====================================== */}

        <div className="grid gap-9 py-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1.05fr] lg:gap-8 lg:py-12">

          {/* ==================================
              LEFT COLUMN - BRAND & BOOKLETS
          ================================== */}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="min-w-0"
          >

            <Link
              to="/"
              className="flex w-fit max-w-full items-center gap-2 sm:gap-3"
            >

              {/* LOGO */}

              <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 sm:h-[60px] sm:w-[60px]">

                <img
                  src={settings.logo}
                  alt={t.brand}
                  className="h-full w-full object-contain"
                />

              </div>

              {/* ==================================
                  FULL BRAND NAME
                  SINGLE LINE - SAFFRON COLOR
              ================================== */}

              <div className="min-w-0">

                <h2
                  lang={isMarathi ? "mr" : "en"}
                  className={`whitespace-nowrap text-[clamp(11px,3.5vw,18px)] font-black text-[#FF7700] lg:text-[14px] xl:text-[17px] 2xl:text-[19px] ${
                    isMarathi
                      ? "leading-[1.6] tracking-normal"
                      : "leading-[1.3] tracking-[-0.025em]"
                  }`}
                >

                  {t.brand}

                </h2>

                {/* ESTABLISHED YEAR */}

                <span className="mt-1 block text-[10px] font-bold tracking-[0.14em] text-white/45">

                  {t.established}

                </span>

              </div>

            </Link>

            {/* DESCRIPTION */}

            <p className="mt-5 max-w-[350px] text-[14px] leading-[1.8] text-white/60">

              {t.description}

            </p>

            {/* ==================================
                DOWNLOAD BOOKLETS
                ENGLISH & MARATHI
            ================================== */}

            <BookletDownloads
              t={t}
              isMarathi={isMarathi}
            />

          </motion.div>

          {/* ==================================
              MIDDLE COLUMN - ALL PAGES
          ================================== */}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.08,
            }}
          >

            <h3 className="mb-5 flex items-center gap-3 text-[15px] font-extrabold">

              <span className="h-[3px] w-7 bg-[#EF4444]" />

              {t.pages}

            </h3>

            {/* NAVIGATION LINKS */}

            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 sm:gap-x-7">

              {t.links.map((item) => (

                <li key={item.to}>

                  <Link
                    to={item.to}
                    className="group inline-flex items-start gap-1.5 text-[13px] font-medium leading-[1.5] text-white/60 transition-colors hover:text-white sm:text-[14px]"
                  >

                    <span className="mt-[7px] h-[4px] w-[4px] shrink-0 rounded-full bg-[#EF4444] opacity-0 transition-opacity group-hover:opacity-100" />

                    <span className="transition-transform group-hover:translate-x-0.5">

                      {item.label}

                    </span>

                  </Link>

                </li>

              ))}

            </ul>

            {/* DONATE BUTTON */}

            <Link
              to="/donate"
              className="group mt-7 inline-flex items-center gap-2.5 rounded-xl border border-[#EF4444]/45 bg-[#EF4444]/10 px-5 py-3 text-[13px] font-bold text-[#FF9999] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#EF4444] hover:bg-[#EF4444] hover:text-white"
            >

              <HeartHandshake size={17} />

              {t.donate}

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />

            </Link>

          </motion.div>

          {/* ==================================
              RIGHT COLUMN
              CONTACT + MAP + SOCIAL MEDIA
          ================================== */}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: 0.16,
            }}
            className="md:col-span-2 lg:col-span-1"
          >

            {/* CONTACT HEADING */}

            <h3 className="mb-5 flex items-center gap-3 text-[15px] font-extrabold">

              <span className="h-[3px] w-7 bg-[#EF4444]" />

              {t.contact}

            </h3>

            {/* CONTACT DETAILS */}

            <div className="space-y-3.5">

              {/* ADDRESS */}

              <div className="flex items-start gap-3">

                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-[#FF8585]"
                />

                <span className="text-[13px] leading-[1.6] text-white/65 sm:text-[14px]">

                  {t.address}

                </span>

              </div>

              {/* PHONE */}

              {settings.phone && (

                <a
                  href={`tel:${settings.phone.replace(
                    /[^+\d]/g,
                    ""
                  )}`}
                  className="flex items-center gap-3 text-[14px] text-white/65 transition-colors hover:text-white"
                >

                  <Phone
                    size={18}
                    className="shrink-0 text-[#FF8585]"
                  />

                  {settings.phone}

                </a>

              )}

              {/* EMAIL */}

              {settings.email && (

                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-3 break-all text-[14px] text-white/65 transition-colors hover:text-white"
                >

                  <Mail
                    size={18}
                    className="shrink-0 text-[#FF8585]"
                  />

                  {settings.email}

                </a>

              )}

            </div>

            {/* GOOGLE MAP */}

            <div className="mt-5 overflow-hidden rounded-xl border border-white/15 bg-white/[0.05] p-[4px]">

              <iframe
                title={t.brand}
                src={mapUrl}
                loading="lazy"
                height="115"
                className="block w-full rounded-lg border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />

            </div>

            {/* GET DIRECTIONS */}

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-[12px] font-bold text-[#FF9292] transition-colors hover:text-white"
            >

              <Navigation size={14} />

              {t.directions}

              <ArrowUpRight size={15} />

            </a>

            {/* ==================================
                STAY CONNECTED
                SOCIAL MEDIA ICONS
            ================================== */}

            <div className="mt-5 border-t border-white/10 pt-4">

              <h3
                className={`mb-3 text-[11px] font-bold text-white/70 ${
                  isMarathi
                    ? "leading-relaxed tracking-normal"
                    : "uppercase tracking-[0.12em]"
                }`}
              >

                {t.social}

              </h3>

              <SocialIcons
                comingSoon={t.comingSoon}
              />

            </div>

          </motion.div>

        </div>

        {/* ======================================
            BOTTOM FOOTER
            COPYRIGHT + DEVELOPER CREDIT
        ====================================== */}

        <div className="flex flex-col items-center gap-4 border-t border-white/10 py-5 text-center lg:flex-row lg:justify-between lg:gap-6 lg:text-left">

          {/* COPYRIGHT */}

          <p className="text-[12px] leading-[1.7] text-white/45">

            © {new Date().getFullYear()} {t.brand}.{" "}
            {t.rights}

          </p>

          {/* ==================================
              DESIGNED BY HASHGRID TECHNOLOGIES
          ================================== */}

          <div
            lang="en"
            className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[12px]"
          >

            <span className="text-white/45">

              Designed by

            </span>

            <a
              href={settings.developerWebsite}
              target="_blank"
              rel="noopener noreferrer"
              title="Hashgrid Technologies Pvt. Ltd."
              className="group inline-flex items-center gap-1 font-semibold text-[#FF7700] transition-colors duration-300 hover:text-[#FFAA55]"
            >

              {settings.developerName}

              <ArrowUpRight
                size={13}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />

            </a>

          </div>

          {/* ==================================
              BACK TO TOP
          ================================== */}

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="group inline-flex w-fit shrink-0 items-center gap-2 text-[12px] font-bold text-white/60 transition-colors hover:text-white"
          >

            {t.top}

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 transition-all group-hover:border-[#EF4444] group-hover:bg-[#EF4444]">

              <ArrowUp size={15} />

            </span>

          </button>

        </div>

      </div>

    </footer>
  );
}
