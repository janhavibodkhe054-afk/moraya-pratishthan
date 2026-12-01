
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  Building2,
  GraduationCap,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

import { useLanguage } from "../../context/Languagecontext";

// ==========================================
// OFFICE LOCATIONS
// ==========================================

const offices = [
  {
    id: "registered",
    Icon: Building2,

    enTitle: "Registered Office",
    mrTitle: "नोंदणीकृत कार्यालय",

    enLocation: "Chinchwad Gaon, Pune",
    mrLocation: "चिंचवड गाव, पुणे",

    address:
      "Heritage Plaza, Wing No. 2, 2nd Floor, Pimpri Chinchwad Link Road, Opposite Morya Hospital, Chinchwad Gaon, Pune, Maharashtra, India",

    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.8031222551485!2d73.7832466!3d18.627923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b9b0085c2041%3A0xa8f2c396724c24a2!2sMorya%20Samajik%20Pratishthan%20.!5e0!3m2!1sen!2sin!4v1795763532982!5m2!1sen!2sin",

    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Morya+Samajik+Pratishthan+Chinchwad+Pune",
  },

  // ==========================================
  // UPDATED SECOND OFFICE LOCATION
  // ==========================================

{
  id: "branch",
  Icon: GraduationCap,

  enTitle: "Branch Office",
  mrTitle: "शाखा कार्यालय",

  enLocation: "New Sangvi, Pune",
  mrLocation: "नवी सांगवी, पुणे",

  address:
    "Loknete Aamdar Lakshman Jagtap Paramedical College, 3rd Floor, The New Millennium English Medium School & Junior College, Samarth Nagar, Opposite SBI Bank, New Sangvi, Pune, Maharashtra, India",

  mapUrl:
    "https://maps.google.com/maps?q=New+Millenium+English+Medium+School,+New+Sangvi,+Pune&ll=18.5790391,73.8198757&z=18&output=embed",

  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=18.5790391%2C73.8198757",
},
];

// ==========================================
// OFFICE LOCATIONS COMPONENT
// ==========================================

export default function OfficeLocations() {
  const { language } = useLanguage();

  const isMarathi = language === "mr";

  const reduceMotion = useReducedMotion();

  const content = isMarathi
    ? {
        eyebrow: "आमची कार्यालये",

        heading1: "आमच्या कार्यालयांना",

        heading2: "भेट द्या.",

        description:
          "आमच्या नोंदणीकृत कार्यालयाचे आणि शाखा कार्यालयाचे स्थान नकाशावर पाहा.",

        directions: "Google Maps वर दिशा पाहा",
      }
    : {
        eyebrow: "FIND OUR OFFICES",

        heading1: "Visit Our",

        heading2: "Locations.",

        description:
          "Find our registered and branch offices on the map and get directions to visit us.",

        directions: "Get Directions",
      };

  // ==========================================
  // ANIMATION
  // ==========================================

  const reveal = (delay = 0) => ({
    initial: reduceMotion
      ? false
      : { opacity: 0, y: 18 },

    whileInView: {
      opacity: 1,
      y: 0,
    },

    viewport: {
      once: true,
      amount: 0.15,
    },

    transition: {
      duration: reduceMotion ? 0 : 0.6,

      delay: reduceMotion ? 0 : delay,

      ease: [0.22, 1, 0.36, 1],
    },
  });

  return (
    <section
      id="office-locations"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">

        {/* ======================================
            SECTION HEADING
        ====================================== */}

        <motion.div
          {...reveal()}
          className="mb-8"
        >

          <div className="mb-3 flex items-center gap-3">

            <span className="h-[2px] w-8 bg-[#EF4444]" />

            <span className="text-[11px] font-extrabold uppercase tracking-[0.15em] text-[#006B2E]">

              {content.eyebrow}

            </span>

          </div>

          {/* BILINGUAL HEADING */}

          <h2
            lang={isMarathi ? "mr" : "en"}
            className={`text-[clamp(1.85rem,2.7vw,2.65rem)] font-extrabold text-[#17392E] ${
              isMarathi
                ? "leading-[1.5] tracking-normal"
                : "leading-[1.2] tracking-[-0.035em]"
            }`}
          >

            {content.heading1}{" "}

            <span className="text-[#EF4444]">

              {content.heading2}

            </span>

          </h2>

          <p className="mt-3 text-[14px] leading-[1.8] text-[#66746B]">

            {content.description}

          </p>

        </motion.div>

        {/* ======================================
            MAPS GRID
        ====================================== */}

        <div className="grid gap-6 lg:grid-cols-2">

          {offices.map((office, index) => {

            const Icon = office.Icon;

            return (

              <motion.article
                key={office.id}

                {...reveal(index * 0.12)}

                className="overflow-hidden rounded-[17px] border border-[#E1EAE3] bg-[#FAFCFA]"
              >

                {/* ==================================
                    OFFICE TITLE
                ================================== */}

                <div className="flex items-center gap-3 p-5">

                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8F3EB] text-[#006B2E]">

                    <Icon
                      size={22}
                      strokeWidth={1.7}
                    />

                  </div>

                  <div>

                    <h3 className="text-[16px] font-extrabold text-[#17392E]">

                      {isMarathi
                        ? office.mrTitle
                        : office.enTitle}

                    </h3>

                    <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#66746B]">

                      <MapPin
                        size={13}
                        className="shrink-0 text-[#EF4444]"
                      />

                      {isMarathi
                        ? office.mrLocation
                        : office.enLocation}

                    </p>

                  </div>

                </div>

                {/* ==================================
                    GOOGLE MAP
                ================================== */}

                <div className="relative h-[260px] overflow-hidden bg-[#E8EEE8] sm:h-[300px]">

                  <iframe
                    title={
                      isMarathi
                        ? office.mrTitle
                        : office.enTitle
                    }

                    src={office.mapUrl}

                    width="100%"

                    height="100%"

                    style={{ border: 0 }}

                    loading="lazy"

                    referrerPolicy="strict-origin-when-cross-origin"

                    allowFullScreen

                    className="absolute inset-0 h-full w-full"
                  />

                </div>

                {/* ==================================
                    GET DIRECTIONS
                ================================== */}

                <div className="flex justify-end border-t border-[#E1EAE3] bg-white px-5 py-4">

                  <a
                    href={office.directionsUrl}

                    target="_blank"

                    rel="noopener noreferrer"

                    className="group inline-flex items-center gap-2 text-[12px] font-extrabold text-[#006B2E] transition-colors duration-300 hover:text-[#EF4444]"
                  >

                    {content.directions}

                    <ArrowUpRight
                      size={16}

                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />

                  </a>

                </div>

              </motion.article>

            );

          })}

        </div>

      </div>

    </section>
  );
}
