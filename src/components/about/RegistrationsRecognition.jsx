
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { createPortal } from "react-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ShieldCheck,
  FileCheck2,
  Landmark,
  Scale,
  BadgeCheck,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  X,
} from "lucide-react";
import { CreditCard } from "lucide-react";

import { useLanguage } from "../../context/Languagecontext";

// ==========================================
// CERTIFICATE DATA
// ==========================================


const certificates = [
  {
    id: 1,
    icon: FileCheck2,
    image: "/d1.jpeg",

    enTitle: "Society Registration Certificate",
    mrTitle: "संस्था नोंदणी प्रमाणपत्र",

    enDetail: "Under the Societies Registration Act, 1860",
    mrDetail: "संस्था नोंदणी अधिनियम, १८६० अंतर्गत नोंदणी",
  },
  {
    id: 2,
    icon: Landmark,
    image: "/d2.jpeg",

    enTitle: "Public Trust Registration Certificate",
    mrTitle: "सार्वजनिक न्यास नोंदणी प्रमाणपत्र",

    enDetail: "Under the Bombay Public Trusts Act, 1950",
    mrDetail: "मुंबई सार्वजनिक विश्वस्तव्यवस्था अधिनियम, १९५० अंतर्गत नोंदणी",
  },
  {
    id: 3,
    icon: ShieldCheck,
    image: "/d3.jpeg",

    enTitle: "CSR Registration Certificate",
    mrTitle: "सीएसआर नोंदणी प्रमाणपत्र",

    enDetail: "CSR-1 Registration",
    mrDetail: "CSR-1 अंतर्गत नोंदणी",
  },
  {
    id: 4,
    icon: BadgeCheck,
    image: "/d4.jpeg",

    enTitle: "80G Certificate",
    mrTitle: "८०जी प्रमाणपत्र",

    enDetail: "Income Tax Act – Section 80G",
    mrDetail: "आयकर अधिनियम – कलम ८०जी",
  },
  {
    id: 5,
    icon: Scale,
    image: "/d5.jpeg",

    enTitle: "12A Certificate",
    mrTitle: "१२ए प्रमाणपत्र",

    enDetail: "Income Tax Act – Section 12A",
    mrDetail: "आयकर अधिनियम – कलम १२ए",
  },
  {
    id: 6,
    icon: CreditCard,
    image: "/d6.jpeg",

    enTitle: "Institutional PAN Card",
    mrTitle: "संस्थेचे पॅन कार्ड",

    enDetail: "Income Tax Department, Government of India",
    mrDetail: "आयकर विभाग, भारत सरकार",
  },
];


// ==========================================
// MAIN COMPONENT
// ==========================================

export default function RegistrationsRecognition() {
  const { language } = useLanguage();

  const isMarathi = language === "mr";

  const reduceMotion = useReducedMotion();

  const [selectedIndex, setSelectedIndex] = useState(null);

  const [zoom, setZoom] = useState(1);

  const [failedImages, setFailedImages] = useState({});

  const closeButtonRef = useRef(null);

  const viewerRef = useRef(null);

  const scrollRef = useRef(null);

  const previousFocusRef = useRef(null);

  const isOpen = selectedIndex !== null;

  const selectedCertificate = isOpen
    ? certificates[selectedIndex]
    : null;

  // ==========================================
  // BILINGUAL CONTENT
  // ==========================================

  const content = isMarathi
    ? {
        eyebrow: "नोंदणी आणि मान्यता",

        heading1: "विश्वासाचा पाया.",

        heading2: "जबाबदार कार्याची ओळख.",

        description:
          "मोरया सामाजिक प्रतिष्ठान ही संस्था जबाबदार प्रशासन आणि सामाजिक विकासाला पाठबळ देणाऱ्या स्थापित कायदेशीर व संस्थात्मक चौकटीत कार्यरत आहे.",

        registrationLabel: "कायदेशीर नोंदणी आणि प्रमाणपत्रे",

        documentLabel: "संस्थात्मक माहिती",

        view: "प्रमाणपत्र पाहा",

        close: "बंद करा",

        previous: "मागील प्रमाणपत्र",

        next: "पुढील प्रमाणपत्र",

        zoomIn: "मोठे करा",

        zoomOut: "लहान करा",

        unavailable: "प्रमाणपत्र उपलब्ध नाही",
      }
    : {
        eyebrow: "REGISTRATIONS & RECOGNITION",

        heading1: "Built on Trust,",

        heading2: "Governance & Accountability.",

        description:
          "Morya Samajik Pratishthan operates within an established legal and institutional framework supporting responsible governance and social development.",

        registrationLabel: "Legal Registrations & Certifications",

        documentLabel: "Institutional Credentials",

        view: "View Certificate",

        close: "Close certificate",

        previous: "Previous certificate",

        next: "Next certificate",

        zoomIn: "Zoom in",

        zoomOut: "Zoom out",

        unavailable: "Certificate unavailable",
      };

  // ==========================================
  // CERTIFICATE VIEWER CONTROLS
  // ==========================================

  const openCertificate = (index) => {
    previousFocusRef.current = document.activeElement;

    setZoom(1);

    setSelectedIndex(index);
  };

  const closeCertificate = useCallback(() => {
    setSelectedIndex(null);

    setZoom(1);
  }, []);

  const nextCertificate = useCallback(() => {
    setZoom(1);

    setSelectedIndex((previous) =>
      previous === null
        ? null
        : (previous + 1) % certificates.length
    );
  }, []);

  const previousCertificate = useCallback(() => {
    setZoom(1);

    setSelectedIndex((previous) =>
      previous === null
        ? null
        : (previous - 1 + certificates.length) %
          certificates.length
    );
  }, []);

  const zoomIn = () => {
    setZoom((previous) =>
      Math.min(previous + 0.25, 3)
    );
  };

  const zoomOut = () => {
    setZoom((previous) =>
      Math.max(previous - 0.25, 1)
    );
  };

  const handleImageError = (id) => {
    setFailedImages((previous) => ({
      ...previous,
      [id]: true,
    }));
  };

  // ==========================================
  // RESET SCROLL
  // ==========================================

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      left: 0,
    });
  }, [selectedIndex]);

  // ==========================================
  // KEYBOARD CONTROLS + SCROLL LOCK
  // ==========================================

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeCertificate();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        nextCertificate();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        previousCertificate();
      }

      if (event.key === "Tab") {
        const controls = Array.from(
          viewerRef.current?.querySelectorAll(
            "button:not(:disabled)"
          ) || []
        );

        if (!controls.length) return;

        const first = controls[0];

        const last = controls[controls.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();

          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();

          first.focus();
        }
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocusRef.current?.focus?.();
    };
  }, [
    isOpen,
    closeCertificate,
    nextCertificate,
    previousCertificate,
  ]);

  // ==========================================
  // ANIMATION
  // ==========================================

  const reveal = (delay = 0, x = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 20, x },

    whileInView: {
      opacity: 1,
      y: 0,
      x: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.65,

      delay: reduceMotion ? 0 : delay,

      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <>
      {/* ======================================
          REGISTRATIONS & RECOGNITION
      ====================================== */}

      <section
        id="registrations-recognition"
        lang={isMarathi ? "mr" : "en"}
        className="relative isolate overflow-hidden bg-[#14382B] py-14 sm:py-16 lg:py-20"
      >

        {/* BACKGROUND EFFECTS */}

        <div className="pointer-events-none absolute -left-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#2C6B49]/30 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-44 -right-40 h-[450px] w-[450px] rounded-full bg-[#0A2418]/50 blur-[100px]" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 top-0 select-none text-[120px] font-black tracking-[-0.08em] text-white/[0.025] sm:text-[200px]"
        >
          TRUST
        </div>

        <div className="relative mx-auto grid max-w-[1380px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12">

          {/* ==================================
              LEFT SIDE
          ================================== */}

          <div>

            {/* EYEBROW */}

            <motion.div
              {...reveal(0, -20)}
              className="mb-5 flex items-center gap-3"
            >

              <span className="h-[2px] w-9 shrink-0 bg-[#EF4444]" />

              <span
                className={`font-extrabold text-[#C6E9D0] ${
                  isMarathi
                    ? "text-[13px] tracking-normal"
                    : "text-[12px] uppercase tracking-[0.16em]"
                }`}
              >
                {content.eyebrow}
              </span>

            </motion.div>

            {/* HEADING */}

            <motion.h2
              {...reveal(0.1)}
              className={`max-w-[530px] text-[clamp(2rem,3vw,3.2rem)] font-black text-white ${
                isMarathi
                  ? "leading-[1.5] tracking-normal"
                  : "leading-[1.16] tracking-[-0.035em]"
              }`}
            >

              {content.heading1}

              <span className="mt-1 block text-[#FF7777]">

                {content.heading2}

              </span>

            </motion.h2>

            {/* DESCRIPTION */}

            <motion.p
              {...reveal(0.2)}
              className="mt-6 max-w-[470px] text-[15px] leading-[1.9] text-white/75 sm:text-[16px]"
            >

              {content.description}

            </motion.p>

            {/* TRUST ELEMENT */}

            <motion.div
              {...reveal(0.3)}
              className="mt-8 flex items-center gap-4 border-t border-white/15 pt-6"
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#FF8585]">

                <ShieldCheck
                  size={24}
                  strokeWidth={1.7}
                />

              </div>

              <div>

                <p className="text-[14px] font-bold leading-relaxed text-white">

                  {content.documentLabel}

                </p>

                <p className="mt-1 text-[12px] leading-relaxed text-white/55">

                  {content.registrationLabel}

                </p>

              </div>

            </motion.div>

          </div>

          {/* ==================================
              RIGHT SIDE - CERTIFICATES
          ================================== */}

          <motion.div
            {...reveal(0.15, 20)}
            className="relative overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.06] p-4 backdrop-blur-sm sm:p-7 lg:p-8"
          >

            {/* CERTIFICATE HEADER */}

            <div className="mb-4 flex items-center gap-3 border-b border-white/15 pb-5">

              <FileCheck2
                size={23}
                className="shrink-0 text-[#FF8585]"
              />

              <h3 className="text-[15px] font-extrabold leading-relaxed text-white sm:text-[18px]">

                {content.registrationLabel}

              </h3>

            </div>

            {/* CERTIFICATE LIST */}

            <div className="flex flex-col gap-2.5">

              {certificates.map((certificate, index) => {
                const Icon = certificate.icon;

                const title = isMarathi
                  ? certificate.mrTitle
                  : certificate.enTitle;

                const detail = isMarathi
                  ? certificate.mrDetail
                  : certificate.enDetail;

                return (
                  <motion.button
                    key={certificate.id}

                    {...reveal(index * 0.07, 15)}

                    type="button"

                    onClick={() =>
                      openCertificate(index)
                    }

                    aria-label={`${content.view}: ${title}`}

                    aria-haspopup="dialog"

                    className="group relative flex w-full cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-white/[0.08] bg-white/[0.035] px-3 py-4 text-left transition-all duration-300 hover:border-[#FF8585]/40 hover:bg-white/[0.09] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#FF8585] sm:gap-4 sm:px-4"
                  >

                    {/* LEFT HOVER ACCENT */}

                    <span className="absolute inset-y-0 left-0 w-[3px] origin-center scale-y-0 rounded-full bg-[#EF6666] transition-transform duration-300 group-hover:scale-y-100" />

                    {/* SHINE EFFECT */}

                    <span className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent transition-all duration-700 group-hover:left-[150%]" />

                    {/* ICON */}

                    <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-[#FF8585] transition-all duration-300 group-hover:border-[#EF4444] group-hover:bg-[#EF4444] group-hover:text-white sm:h-12 sm:w-12">

                      <Icon
                        size={21}
                        strokeWidth={1.7}
                      />

                    </div>

                    {/* CERTIFICATE NAME */}

                    <div className="relative min-w-0 flex-1">

                      <h4
                        className={`text-[13px] font-bold text-white sm:text-[15px] ${
                          isMarathi
                            ? "leading-[1.65]"
                            : "leading-[1.45]"
                        }`}
                      >

                        {title}

                      </h4>

                      <p className="mt-1 text-[11px] leading-[1.7] text-white/55 sm:text-[13px]">

                        {detail}

                      </p>

                    </div>

                    {/* VIEW CERTIFICATE ICON */}

                    <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#FF8585] transition-all duration-300 group-hover:border-[#EF6666] group-hover:bg-[#EF6666] group-hover:text-white sm:h-9 sm:w-9">

                      <ArrowUpRight
                        size={18}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />

                    </div>

                  </motion.button>
                );
              })}

            </div>

          </motion.div>

        </div>

      </section>

      {/* ======================================
          FULLSCREEN CERTIFICATE VIEWER
      ====================================== */}

      {typeof document !== "undefined" &&

        createPortal(

          <AnimatePresence>

            {selectedCertificate && (

              <motion.div
                ref={viewerRef}

                key="certificate-viewer"

                initial={{ opacity: 0 }}

                animate={{ opacity: 1 }}

                exit={{ opacity: 0 }}

                transition={{
                  duration: reduceMotion ? 0 : 0.25,
                }}

                role="dialog"

                aria-modal="true"

                aria-label={
                  isMarathi
                    ? selectedCertificate.mrTitle
                    : selectedCertificate.enTitle
                }

                lang={isMarathi ? "mr" : "en"}

                onClick={closeCertificate}

                className="fixed inset-0 z-[2147483647] flex flex-col bg-[#07100C]/95 backdrop-blur-xl"
              >

                {/* CLOSE BUTTON */}

                <button
                  ref={closeButtonRef}

                  type="button"

                  onClick={(event) => {
                    event.stopPropagation();

                    closeCertificate();
                  }}

                  aria-label={content.close}

                  className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#EF6666] text-white shadow-xl transition-all duration-300 hover:rotate-90 hover:bg-[#DF5050] sm:right-6 sm:top-6 sm:h-12 sm:w-12"
                >

                  <X size={24} />

                </button>

                {/* ==================================
                    CERTIFICATE IMAGE AREA
                ================================== */}

                <div className="relative mt-16 flex min-h-0 flex-1 items-center justify-center">

                  {/* PREVIOUS BUTTON */}

                  <button
                    type="button"

                    aria-label={content.previous}

                    onClick={(event) => {
                      event.stopPropagation();

                      previousCertificate();
                    }}

                    className="absolute left-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#17392E] text-white shadow-xl transition-colors hover:bg-[#EF6666] sm:left-5 sm:h-12 sm:w-12"
                  >

                    <ChevronLeft size={24} />

                  </button>

                  {/* SCROLLABLE CERTIFICATE IMAGE */}

                  <div
                    ref={scrollRef}

                    onClick={(event) =>
                      event.stopPropagation()
                    }

                    className="absolute inset-y-2 left-12 right-12 overflow-auto overscroll-contain sm:left-20 sm:right-20"
                  >

                    <div
                      className="relative flex min-h-full min-w-full items-center justify-center"

                      style={{
                        width: `${zoom * 100}%`,
                        height: `${zoom * 100}%`,
                      }}
                    >

                      <AnimatePresence mode="wait">

                        {!failedImages[selectedCertificate.id] ? (

                          <motion.img
                            key={selectedCertificate.id}

                            src={selectedCertificate.image}

                            alt={
                              isMarathi
                                ? selectedCertificate.mrTitle
                                : selectedCertificate.enTitle
                            }

                            initial={
                              reduceMotion
                                ? false
                                : { opacity: 0 }
                            }

                            animate={{ opacity: 1 }}

                            exit={{ opacity: 0 }}

                            transition={{
                              duration: reduceMotion ? 0 : 0.2,
                            }}

                            onError={() =>
                              handleImageError(
                                selectedCertificate.id
                              )
                            }

                            draggable={false}

                            className="absolute inset-0 m-auto h-full w-full select-none object-contain p-1 sm:p-3"
                          />

                        ) : (

                          <motion.div
                            key={`error-${selectedCertificate.id}`}

                            className="flex flex-col items-center gap-4 px-4 text-center text-white/60"
                          >

                            <FileCheck2 size={48} />

                            <p>
                              {content.unavailable}
                            </p>

                          </motion.div>

                        )}

                      </AnimatePresence>

                    </div>

                  </div>

                  {/* NEXT BUTTON */}

                  <button
                    type="button"

                    aria-label={content.next}

                    onClick={(event) => {
                      event.stopPropagation();

                      nextCertificate();
                    }}

                    className="absolute right-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#17392E] text-white shadow-xl transition-colors hover:bg-[#EF6666] sm:right-5 sm:h-12 sm:w-12"
                  >

                    <ChevronRight size={24} />

                  </button>

                </div>

                {/* ==================================
                    BOTTOM ZOOM CONTROLS
                ================================== */}

                <div
                  onClick={(event) =>
                    event.stopPropagation()
                  }

                  className="flex shrink-0 items-center justify-center px-4 py-5"
                >

                  <div className="flex items-center gap-4 rounded-full border border-white/15 bg-[#17392E] px-4 py-2 shadow-xl">

                    {/* ZOOM OUT */}

                    <button
                      type="button"

                      onClick={zoomOut}

                      disabled={zoom <= 1}

                      aria-label={content.zoomOut}

                      className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30"
                    >

                      <ZoomOut size={20} />

                    </button>

                    {/* ZOOM PERCENTAGE */}

                    <span className="min-w-[45px] text-center text-[12px] font-semibold text-white">

                      {Math.round(zoom * 100)}%

                    </span>

                    {/* ZOOM IN */}

                    <button
                      type="button"

                      onClick={zoomIn}

                      disabled={
                        zoom >= 3 ||
                        failedImages[selectedCertificate.id]
                      }

                      aria-label={content.zoomIn}

                      className="flex h-9 w-9 items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30"
                    >

                      <ZoomIn size={20} />

                    </button>

                  </div>

                </div>

              </motion.div>

            )}

          </AnimatePresence>,

          document.body

        )}

    </>
  );
}
