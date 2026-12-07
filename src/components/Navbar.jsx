import React, { useEffect, useRef, useState } from "react";

import {
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowUpRight,
  Heart,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";

import { useLanguage } from "../context/Languagecontext";

// ==========================================
// BRAND INFORMATION
// ==========================================

const CONTACT = {
  phone: "+91 88056 00369",
  email: "moryasamajikpratishthan@gmail.com",
  logo: "/logo.webp",
};

// ==========================================
// SOCIAL MEDIA LINKS
// ==========================================

const SOCIALS = [
  {
    name: "Facebook",
    url: "",
    Icon: FaFacebookF,
    color: "bg-[#1877F2]",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/sri_morya_samajik_pratishthan?utm_source=qr&hvrq=NHFuZ2Y2M2J6Z3lu",
    Icon: FaInstagram,
    color:
      "bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FCAF45]",
  },
  {
    name: "WhatsApp",
    url: "https://wa.me/918805600369",
    Icon: FaWhatsapp,
    color: "bg-[#25D366]",
  },
];

// ==========================================
// NAVIGATION
// ==========================================

const navItems = [
  {
    name: "Home",
    mr: "मुख्यपृष्ठ",
    path: "/",
  },
  {
    name: "About",
    mr: "आमच्याविषयी",
    path: "/about",
  },
  {
    name: "Colleges",
    mr: "महाविद्यालये",
    path: "/colleges",
  },
  {
    name: "Courses",
    mr: "अभ्यासक्रम",
    path: "/courses",
  },
  {
    name: "Programs",
    mr: "उपक्रम",
    path: "/programs",
  },
  {
    name: "CSR",
    mr: "सीएसआर",
    path: "/csr",
  },
  {
    name: "UN Exposure",
    mr: "आंतरराष्ट्रीय सहभाग",
    path: "/un-exposure",
  },
  {
    name: "Stories",
    mr: "यशोगाथा",
    path: "/success-stories",
  },
  {
    name: "Gallery",
    mr: "गॅलरी",
    path: "/gallery",
  },
  {
    name: "Contact",
    mr: "संपर्क",
    path: "/contact",
  },
];

// ==========================================
// BRAND NAME - SINGLE LINE
// ==========================================

function BrandName({ isMarathi, mobile = false }) {
  return (
    <p
      lang={isMarathi ? "mr" : "en"}
      className={`whitespace-nowrap font-extrabold ${
        isMarathi
          ? "leading-[1.5] tracking-normal"
          : "leading-tight tracking-[-0.025em]"
      } ${
        mobile
          ? "text-[clamp(9px,2.7vw,14px)]"
          : "text-[clamp(10px,3vw,17px)] sm:text-[19px] 2xl:text-[21px]"
      }`}
    >
      <span className="text-[#FF7700]">
        {isMarathi ? "मोरया" : "MORYA"}
      </span>

      {" "}

      <span className="text-[#FF7700]">
        {isMarathi
          ? "सामाजिक प्रतिष्ठान"
          : "SAMAJIK PRATISHTHAN"}
      </span>
    </p>
  );
}

// ==========================================
// SOCIAL ICONS
// ==========================================

function SocialIcons({ small = false }) {
  return (
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      {SOCIALS.map(({ name, url, Icon, color }) => {
        const className = `
          flex shrink-0 items-center justify-center
          rounded-full text-white shadow-sm
          transition-all duration-300
          ${color}
          ${
            small
              ? "h-6 w-6 sm:h-7 sm:w-7"
              : "h-10 w-10"
          }
        `;

        if (!url?.trim()) {
          return (
            <span
              key={name}
              title={`${name} – Coming Soon`}
              aria-label={`${name} – Coming Soon`}
              aria-disabled="true"
              className={`${className} cursor-not-allowed`}
            >
              <Icon size={small ? 13 : 18} />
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
            className={`${className} hover:-translate-y-0.5 hover:scale-110 hover:brightness-110`}
          >
            <Icon size={small ? 13 : 18} />
          </a>
        );
      })}
    </div>
  );
}

// ==========================================
// DONATE BUTTON
// ==========================================

function DonateButton({
  label,
  mobile = false,
  active = false,
  onClick,
}) {
  return (
    <Link
      to="/donate"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`group relative isolate flex shrink-0 items-center justify-center overflow-hidden border border-[#FFB19D]/50 bg-gradient-to-br from-[#EF6250] via-[#E94F43] to-[#C83731] text-white shadow-[0_8px_22px_rgba(216,64,52,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(216,64,52,0.28)] ${
        mobile
          ? "w-full gap-3 rounded-2xl px-5 py-4 text-[16px] font-semibold"
          : "h-[48px] gap-2.5 rounded-full px-5 text-[14px] font-semibold 2xl:px-6 2xl:text-[15px]"
      }`}
    >
      {/* GLASS HIGHLIGHT */}

      <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/25 to-transparent" />

      {/* ANIMATED SHINE */}

      <span className="pointer-events-none absolute -left-[65%] top-[-80%] h-[260%] w-[45%] rotate-[25deg] bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-[450%]" />

      <Heart
        size={mobile ? 19 : 17}
        className="relative z-10 transition-transform duration-300 group-hover:scale-110"
      />

      <span className="relative z-10 whitespace-nowrap">
        {label}
      </span>

      <ArrowUpRight
        size={mobile ? 19 : 17}
        className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </Link>
  );
}

// ==========================================
// MAIN NAVBAR
// ==========================================

export default function Navbar() {
  const { language } = useLanguage();

  const isMarathi = language === "mr";

  const location = useLocation();

  const reduceMotion = useReducedMotion();

  const [scrolled, setScrolled] = useState(false);

  const [mobileOpen, setMobileOpen] = useState(false);

  const mobileRef = useRef(null);

  const menuButtonRef = useRef(null);

  const label = (en, mr) =>
    isMarathi ? mr : en;

  const itemLabel = (item) =>
    isMarathi ? item.mr : item.name;

  const isLinkActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  const closeMenu = () => {
    setMobileOpen(false);
  };

  // ==========================================
  // SCROLL EFFECT
  // ==========================================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ==========================================
  // CLOSE MENU ON ROUTE CHANGE
  // ==========================================

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // ==========================================
  // CLOSE DRAWER ON DESKTOP RESIZE
  // ==========================================

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1750) {
        setMobileOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // ==========================================
  // MOBILE KEYBOARD & SCROLL LOCK
  // ==========================================

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }

      if (event.key === "Tab") {
        const focusable =
          mobileRef.current?.querySelectorAll(
            'a[href], button:not([disabled])'
          );

        if (!focusable?.length) return;

        const first = focusable[0];

        const last = focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          (
            document.activeElement === first ||
            document.activeElement === mobileRef.current
          )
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

    window.addEventListener("keydown", onKeyDown);

    mobileRef.current?.focus();

    return () => {
      document.body.style.overflow =
        previousOverflow;

      window.removeEventListener(
        "keydown",
        onKeyDown
      );

      menuButtonRef.current?.focus();
    };
  }, [mobileOpen]);

  return (
    <>
      {/* ======================================
          STICKY HEADER
      ====================================== */}

      <header className="sticky top-0 z-50 w-full">

        {/* ==================================
            TOP CONTACT BAR
        ================================== */}

        <div className="relative overflow-hidden bg-[#17392E] text-white">

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102C22] via-[#17392E] to-[#285341]" />

          <div className="relative mx-auto flex min-h-[42px] max-w-[1920px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-8 xl:px-10 2xl:px-14">

            {/* LEFT SIDE */}

            <div className="flex min-w-0 items-center gap-6">

              {/* EMAIL */}

              <a
                href={`mailto:${CONTACT.email}`}
                className="hidden items-center gap-2 text-[12px] font-normal text-white/85 transition-colors hover:text-white md:flex"
              >
                <Mail size={14} />

                {CONTACT.email}
              </a>

              {/* LOCATION */}

              <span className="flex items-center gap-1.5 whitespace-nowrap text-[10px] font-normal text-white/85 sm:text-[12px]">
                <MapPin
                  size={13}
                  className="shrink-0"
                />

                {label(
                  "Chinchwad, Pune",
                  "चिंचवड, पुणे"
                )}
              </span>

            </div>

            {/* RIGHT SIDE */}

            <div className="flex shrink-0 items-center gap-2 sm:gap-4">

              {/* PHONE NUMBER */}

              <a
                href={`tel:${CONTACT.phone.replace(
                  /[^+\d]/g,
                  ""
                )}`}
                aria-label={CONTACT.phone}
                className="flex items-center gap-1.5 whitespace-nowrap text-[11px] font-medium text-white/90 transition-colors hover:text-white sm:text-[12px]"
              >
                <Phone
                  size={14}
                  className="shrink-0"
                />

                <span className="hidden min-[420px]:inline">
                  {CONTACT.phone}
                </span>
              </a>

              {/* DIVIDER */}

              <span className="h-5 w-px bg-white/20" />

              {/* SOCIAL MEDIA ICONS */}

              <SocialIcons small />

            </div>

          </div>

        </div>

        {/* ======================================
            MAIN NAVBAR
        ====================================== */}

        <motion.div
          animate={{
            boxShadow: scrolled
              ? "0 12px 35px rgba(15,45,33,0.11)"
              : "0 2px 12px rgba(15,45,33,0.045)",
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.25,
          }}
          className="relative border-b border-[#E5EBE6] bg-white/95 backdrop-blur-xl"
        >

          <div className="mx-auto flex h-[88px] max-w-[1920px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-7 xl:px-7 2xl:h-[94px] 2xl:gap-5 2xl:px-10">

            {/* ==================================
                LOGO & SINGLE LINE BRAND NAME
            ================================== */}

            <Link
              to="/"
              onClick={closeMenu}
              className="group flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2.5"
            >
              <img
                src={CONTACT.logo}
                alt={label(
                  "Morya Samajik Pratishthan",
                  "मोरया सामाजिक प्रतिष्ठान"
                )}
                className="h-[46px] w-[46px] shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.035] min-[420px]:h-[60px] min-[420px]:w-[60px] sm:h-[74px] sm:w-[74px] 2xl:h-[80px] 2xl:w-[80px]"
              />

              {/* SINGLE LINE NAME */}

              <BrandName isMarathi={isMarathi} />

            </Link>

            {/* ==================================
                DESKTOP NAVIGATION
            ================================== */}

            <nav
              aria-label={label(
                "Main navigation",
                "मुख्य नेव्हिगेशन"
              )}
              className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 min-[1750px]:flex"
            >
              {navItems.map((item) => {
                const active =
                  isLinkActive(item.path);

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    aria-current={
                      active ? "page" : undefined
                    }
                    className={`group relative isolate shrink-0 overflow-hidden whitespace-nowrap rounded-xl px-2.5 py-3 text-[14px] font-semibold transition-all duration-300 min-[1900px]:px-3 min-[1900px]:text-[15px] ${
                      active
                        ? "text-[#17392E]"
                        : "text-[#36443C] hover:-translate-y-[2px] hover:text-[#17392E]"
                    }`}
                  >
                    {/* ACTIVE GLASS PILL */}

                    {active && (
                      <motion.span
                        layoutId="active-nav-glass"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }
                        }
                        className="absolute inset-0 rounded-xl border border-[#BFD8C5] bg-gradient-to-b from-[#F4FBF5] to-[#E7F2EA] shadow-[0_3px_12px_rgba(23,57,46,0.08)]"
                      />
                    )}

                    {/* HOVER BACKGROUND */}

                    {!active && (
                      <span className="absolute inset-0 rounded-xl border border-transparent bg-[#EAF3EC]/0 transition-all duration-300 group-hover:border-[#D2E5D6] group-hover:bg-[#EAF3EC]/85 group-hover:shadow-[0_4px_14px_rgba(23,57,46,0.06)]" />
                    )}

                    {/* NAVIGATION LABEL */}

                    <span className="relative z-10">
                      {itemLabel(item)}
                    </span>

                    {/* ACTIVE INDICATOR */}

                    {active && (
                      <span className="absolute bottom-[5px] left-1/2 z-10 h-[3px] w-5 -translate-x-1/2 rounded-full bg-[#EF6250]" />
                    )}

                    {/* HOVER UNDERLINE */}

                    {!active && (
                      <span className="absolute bottom-[5px] left-1/2 z-10 h-[2px] w-0 -translate-x-1/2 rounded-full bg-[#D66A53] transition-all duration-300 group-hover:w-5" />
                    )}

                  </NavLink>
                );
              })}
            </nav>

            {/* ==================================
                RIGHT ACTIONS
            ================================== */}

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">

              {/* DONATE BUTTON */}

              <div className="hidden min-[768px]:block">
                <DonateButton
                  label={label(
                    "Donate Now",
                    "देणगी द्या"
                  )}
                  active={isLinkActive("/donate")}
                />
              </div>

              {/* MOBILE MENU BUTTON */}

              <button
                ref={menuButtonRef}
                type="button"
                aria-label={label(
                  "Open menu",
                  "मेनू उघडा"
                )}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                onClick={() => setMobileOpen(true)}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE9DF] bg-[#F0F7F2] text-[#17392E] transition-all duration-300 hover:border-[#C2DDC9] hover:bg-[#E0EFE4] sm:h-11 sm:w-11 min-[1750px]:hidden"
              >
                <Menu size={23} />
              </button>

            </div>

          </div>

        </motion.div>

      </header>

      {/* ======================================
          MOBILE / TABLET DRAWER
      ====================================== */}

      <AnimatePresence>

        {mobileOpen && (
          <>
            {/* BACKDROP */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.25,
              }}
              onClick={closeMenu}
              className="fixed inset-0 z-[60] bg-[#07180F]/65 backdrop-blur-[5px] min-[1750px]:hidden"
            />

            {/* MOBILE DRAWER */}

            <motion.aside
              id="mobile-navigation"
              ref={mobileRef}
              role="dialog"
              aria-modal="true"
              aria-label={label(
                "Mobile navigation",
                "मोबाईल नेव्हिगेशन"
              )}
              tabIndex={-1}
              initial={
                reduceMotion
                  ? false
                  : { x: "100%" }
              }
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      type: "spring",
                      stiffness: 290,
                      damping: 31,
                    }
              }
              className="fixed inset-y-0 right-0 z-[70] flex w-[min(94vw,440px)] flex-col border-l border-[#DCE8DE] bg-[#FBFDFC] shadow-2xl min-[1750px]:hidden"
            >

              {/* ==================================
                  DRAWER HEADER
              ================================== */}

              <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#E7EEE8] bg-white px-3 py-5 sm:px-5">

                <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">

                  <img
                    src={CONTACT.logo}
                    alt={label(
                      "Morya Samajik Pratishthan",
                      "मोरया सामाजिक प्रतिष्ठान"
                    )}
                    className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12"
                  />

                  {/* MOBILE SINGLE LINE BRAND NAME */}

                  <BrandName
                    isMarathi={isMarathi}
                    mobile
                  />

                </div>

                {/* CLOSE BUTTON */}

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label={label(
                    "Close menu",
                    "मेनू बंद करा"
                  )}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E0EAE2] bg-[#F1F6F2] text-[#17392E] transition-colors hover:bg-[#E3EEE6]"
                >
                  <X size={21} />
                </button>

              </div>

              {/* ==================================
                  MOBILE NAVIGATION
              ================================== */}

              <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">

                <p className="mb-4 px-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#85958A]">
                  {label(
                    "Explore Our Website",
                    "वेबसाइटवरील पेजेस"
                  )}
                </p>

                <nav className="space-y-2">

                  {navItems.map((item, index) => {
                    const active =
                      isLinkActive(item.path);

                    return (
                      <motion.div
                        key={item.path}
                        initial={
                          reduceMotion
                            ? false
                            : {
                                opacity: 0,
                                x: 14,
                              }
                        }
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          duration: reduceMotion
                            ? 0
                            : 0.3,
                          delay: reduceMotion
                            ? 0
                            : 0.03 + index * 0.025,
                        }}
                      >
                        <NavLink
                          to={item.path}
                          onClick={closeMenu}
                          aria-current={
                            active
                              ? "page"
                              : undefined
                          }
                          className={`group relative flex items-center justify-between overflow-hidden rounded-xl border px-4 py-3.5 text-[16px] font-semibold transition-all duration-300 ${
                            active
                              ? "border-[#BED8C5] bg-gradient-to-r from-[#EAF5ED] to-white text-[#17392E] shadow-[0_5px_15px_rgba(23,57,46,0.07)]"
                              : "border-transparent text-[#37483E] hover:border-[#D6E7D9] hover:bg-[#F0F7F2]"
                          }`}
                        >

                          {/* ACTIVE LEFT ACCENT */}

                          {active && (
                            <span className="absolute bottom-2 left-0 top-2 w-[3px] rounded-r-full bg-[#EF6250]" />
                          )}

                          <span>
                            {itemLabel(item)}
                          </span>

                          <ArrowUpRight
                            size={18}
                            className={`transition-all duration-300 ${
                              active
                                ? "text-[#D76550]"
                                : "text-[#9BAAA0] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D76550]"
                            }`}
                          />

                        </NavLink>

                      </motion.div>
                    );
                  })}

                </nav>

                {/* MOBILE DONATE BUTTON */}

                <div className="mt-6">
                  <DonateButton
                    label={label(
                      "Donate Now",
                      "देणगी द्या"
                    )}
                    mobile
                    active={isLinkActive("/donate")}
                    onClick={closeMenu}
                  />
                </div>

                {/* MOBILE CONTACT NUMBER */}

                <a
                  href={`tel:${CONTACT.phone.replace(
                    /[^+\d]/g,
                    ""
                  )}`}
                  className="mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#DDEAE0] bg-white px-5 py-3.5 text-[15px] font-medium text-[#17392E] transition-colors hover:bg-[#F1F7F2]"
                >
                  <Phone size={17} />

                  {CONTACT.phone}
                </a>

                {/* MOBILE EMAIL */}

                <a
                  href={`mailto:${CONTACT.email}`}
                  className="mt-5 flex items-center justify-center gap-2 break-all text-center text-[13px] text-[#738478] transition-colors hover:text-[#17392E]"
                >
                  <Mail
                    size={16}
                    className="shrink-0"
                  />

                  {CONTACT.email}
                </a>

                {/* MOBILE SOCIAL MEDIA ICONS */}

                <div className="mt-6 flex justify-center pb-6">
                  <SocialIcons />
                </div>

              </div>

            </motion.aside>
          </>
        )}

      </AnimatePresence>
    </>
  );
}