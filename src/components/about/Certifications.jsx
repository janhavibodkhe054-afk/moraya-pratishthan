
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
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

import { useLanguage } from "../../context/Languagecontext";

// ==========================================
// CERTIFICATE IMAGES
// ==========================================

const certificates = [
  {
    id: 1,
    enTitle: "Registration Certificate",
    mrTitle: "नोंदणी प्रमाणपत्र",
    image: "/d1.jpeg",
  },
  {
    id: 2,
    enTitle: "Registration Certificate",
    mrTitle: "नोंदणी प्रमाणपत्र",
    image: "/d2.jpeg",
  },
  {
    id: 3,
    enTitle: "CSR Registration Certificate",
    mrTitle: "सीएसआर नोंदणी प्रमाणपत्र",
    image: "/d3.jpeg",
  },
  {
    id: 4,
    enTitle: "80G Certificate",
    mrTitle: "८०जी प्रमाणपत्र",
    image: "/d4.jpeg",
  },
  {
    id: 5,
    enTitle: "12A Certificate",
    mrTitle: "१२ए प्रमाणपत्र",
    image: "/d5.jpeg",
  },
];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Certifications() {
  const { language } = useLanguage();
  const isMarathi = language === "mr";
  const reduceMotion = useReducedMotion();

  const [selectedIndex, setSelectedIndex] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [failedImages, setFailedImages] = useState({});

  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);
  const viewerRef = useRef(null);
  const scrollRef = useRef(null);

  const isOpen = selectedIndex !== null;

  const selectedCertificate = isOpen
    ? certificates[selectedIndex]
    : null;

  // ==========================================
  // BILINGUAL CONTENT
  // ==========================================

  const content = isMarathi
    ? {
        eyebrow: "आमची अधिकृत कागदपत्रे",

        heading1: "नोंदणी आणि",

        heading2: "प्रमाणपत्रे.",

        description:
          "पारदर्शकता, उत्तरदायित्व आणि समाजाच्या विकासाप्रती असलेली आमची बांधिलकी दर्शवणारी संस्थेची नोंदणी व प्रमाणपत्रे.",

        unavailable: "प्रमाणपत्र उपलब्ध नाही",

        view: "प्रमाणपत्र पाहा",

        close: "बंद करा",

        previous: "मागील प्रमाणपत्र",

        next: "पुढील प्रमाणपत्र",

        zoomIn: "मोठे करा",

        zoomOut: "लहान करा",
      }
    : {
        eyebrow: "OUR LEGAL CREDENTIALS",

        heading1: "Registrations &",

        heading2: "Certifications.",

        description:
          "Explore our institutional registrations and certifications reflecting our commitment to transparency, accountability and social development.",

        unavailable: "Certificate unavailable",

        view: "View Certificate",

        close: "Close certificate",

        previous: "Previous certificate",

        next: "Next certificate",

        zoomIn: "Zoom in",

        zoomOut: "Zoom out",
      };

  // ==========================================
  // VIEWER CONTROLS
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

  // RESET SCROLL WHEN CERTIFICATE CHANGES

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: 0,
      left: 0,
    });
  }, [selectedIndex]);

  // ==========================================
  // KEYBOARD CONTROLS & SCROLL LOCK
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
  // REVEAL ANIMATION
  // ==========================================

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 20 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.1,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.6,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <>
      {/* ======================================
          CERTIFICATIONS SECTION
      ====================================== */}

      <section
        id="certifications"
        lang={isMarathi ? "mr" : "en"}
        className="relative isolate overflow-hidden bg-[#F7F8F4] py-12 sm:py-16 lg:py-20"
      >

        {/* BACKGROUND DECORATION */}

        <div className="pointer-events-none absolute -left-32 -top-32 h-[400px] w-[400px] rounded-full bg-[#17392E]/[0.04] blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-32 -right-32 h-[350px] w-[350px] rounded-full bg-[#EF6666]/[0.06] blur-[100px]" />

        <div className="relative mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">

          {/* ==================================
              SECTION HEADING
          ================================== */}

          <motion.div
            {...reveal()}
            className="mx-auto mb-9 max-w-[750px] text-center sm:mb-12"
          >

            {/* EYEBROW */}

            <div className="mb-4 flex items-center justify-center gap-3">

              <span className="h-[2px] w-7 bg-[#EF6666]" />

              <ShieldCheck
                size={17}
                className="shrink-0 text-[#17392E]"
              />

              <span
                className={`font-extrabold text-[#17392E] ${
                  isMarathi
                    ? "text-[12px] tracking-normal"
                    : "text-[11px] uppercase tracking-[0.16em]"
                }`}
              >
                {content.eyebrow}
              </span>

              <span className="h-[2px] w-7 bg-[#EF6666]" />

            </div>

            {/* HEADING */}

            <h2
              className={`text-[clamp(1.85rem,3.2vw,3rem)] font-extrabold text-[#17392E] ${
                isMarathi
                  ? "leading-[1.5] tracking-normal"
                  : "leading-[1.2] tracking-[-0.035em]"
              }`}
            >
              {content.heading1}{" "}

              <span className="text-[#EF6666]">
                {content.heading2}
              </span>
            </h2>

            {/* DESCRIPTION */}

            <p className="mx-auto mt-4 max-w-[650px] text-[14px] leading-[1.9] text-[#68756C] sm:text-[15px]">
              {content.description}
            </p>

          </motion.div>

          {/* ==================================
              CERTIFICATE GRID

              DESKTOP:
              ROW 1 = 3 CERTIFICATES
              ROW 2 = 2 CENTERED CERTIFICATES

              MOBILE:
              2 CERTIFICATES PER ROW
          ================================== */}

          <div className="mx-auto flex max-w-[1000px] flex-wrap justify-center gap-3 sm:gap-5 lg:gap-6">

            {certificates.map((certificate, index) => (

              <motion.button
                key={certificate.id}

                {...reveal(index * 0.08)}

                type="button"

                onClick={() =>
                  openCertificate(index)
                }

                aria-label={`${content.view}: ${
                  isMarathi
                    ? certificate.mrTitle
                    : certificate.enTitle
                }`}

                className="group relative w-[calc((100%-12px)/2)] cursor-zoom-in overflow-hidden rounded-xl border border-[#17392E]/10 bg-white p-2 shadow-[0_5px_20px_rgba(23,57,46,0.05)] transition-shadow duration-300 hover:shadow-[0_15px_35px_rgba(23,57,46,0.12)] sm:w-[calc((100%-40px)/3)] sm:rounded-2xl sm:p-3 lg:w-[calc((100%-48px)/3)]"
              >

                {/* CERTIFICATE IMAGE */}

                <div className="relative flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-lg bg-[#F5F6F2]">

                  {!failedImages[certificate.id] ? (

                    <img
                      src={certificate.image}

                      alt={
                        isMarathi
                          ? certificate.mrTitle
                          : certificate.enTitle
                      }

                      loading="lazy"

                      decoding="async"

                      onError={() =>
                        handleImageError(certificate.id)
                      }

                      className="h-full w-full object-contain"
                    />

                  ) : (

                    <div className="flex flex-col items-center justify-center gap-3 px-3 text-center">

                      <FileCheck2
                        size={38}
                        strokeWidth={1.3}
                        className="text-[#17392E]/40"
                      />

                      <span className="text-[11px] text-[#68756C]">
                        {content.unavailable}
                      </span>

                    </div>

                  )}

                  {/* SIMPLE HOVER ZOOM ICON */}

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#17392E]/0 opacity-0 transition-all duration-300 group-hover:bg-[#17392E]/20 group-hover:opacity-100">

                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#17392E] shadow-lg">

                      <ZoomIn size={21} />

                    </span>

                  </div>

                </div>

              </motion.button>

            ))}

          </div>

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

                  className="absolute right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#EF6666] text-white shadow-xl transition-colors hover:bg-[#DF5050] sm:right-6 sm:top-6 sm:h-12 sm:w-12"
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

                  {/* SCROLLABLE ZOOM AREA */}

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

                            className="flex flex-col items-center gap-4 text-center text-white/60"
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
                    SIMPLE ZOOM CONTROLS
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
