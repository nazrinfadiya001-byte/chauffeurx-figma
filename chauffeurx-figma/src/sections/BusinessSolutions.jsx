import React from "react";

import {
  BriefcaseBusiness,
  Plane,
  CarFront,
  CircleUserRound,
  ArrowUpRight,
  ShieldCheck,
  MapPin,
} from "lucide-react";

import image from "../assets/image.png";

// BUSINESS SERVICES
const businessServices = [
  {
    number: "01",
    title: "Corporate Travel",
    description:
      "Professional transportation for meetings, events, and business travel.",
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    title: "Airport Transfers",
    description:
      "Reliable pickup and drop-off services for executives, employees, and clients.",
    icon: Plane,
  },
  {
    number: "03",
    title: "Employee Transportation",
    description:
      "Simplify recurring employee transportation with organized scheduling and fleet coordination.",
    icon: CarFront,
  },
  {
    number: "04",
    title: "Executive Chauffeur Services",
    description:
      "Premium point-to-point transportation for executives and VIP clients.",
    icon: CircleUserRound,
  },
];

// BUSINESS SERVICE ITEM
function BusinessServiceItem({ service }) {
  const Icon = service.icon;

  return (
    <div className="group flex min-h-[79px] items-start gap-3 border-b border-[#edf0e5] py-3 transition-all duration-300 hover:bg-[#fbfcf3]">

      {/* NUMBER */}
      <span className="mt-2 w-[15px] shrink-0 text-[9px] font-medium text-[#a0ae78]">
        {service.number}
      </span>

      {/* ICON */}
      <div className="mt-1 flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-sm bg-[#eef2d1] text-[#14591D] transition-all duration-300 group-hover:bg-[#14591D] group-hover:text-white">
        <Icon size={16} strokeWidth={1.8} />
      </div>

      {/* TEXT */}
      <div className="flex-1 pt-0.5">

        <h3 className="text-[12px] font-bold leading-[1.4] text-[#14291a]">
          {service.title}
        </h3>

        <p className="mt-1 max-w-[390px] text-[10px] leading-[1.6] text-[#747a72]">
          {service.description}
        </p>

      </div>

    </div>
  );
}

// IMAGE CARD
function BusinessImageCard() {
  return (
    <div className="relative h-[570px] w-full overflow-hidden rounded-[3px] border border-[#dce7d5] bg-[#a8c5a8] sm:h-[650px] lg:h-[759px]">

      {/* IMAGE BACKGROUND */}
      <img
        src={image}
        alt="ChauffeurX executive transportation"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* GREEN OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#174b32]/20 via-transparent to-[#174b32]/40" />

      {/* TOP BADGE */}
      <div className="absolute left-3 top-3 z-20 flex items-center gap-2 rounded-full bg-[#f8fbea] px-3 py-2 sm:left-4 sm:top-4">

        <span className="h-[5px] w-[5px] rounded-full bg-[#14591D]" />

        <span className="text-[8px] font-bold tracking-[0.6px] text-[#14591D]">
          ENTERPRISE MOBILITY
        </span>

      </div>

      {/* PICKUP BADGE */}
      <div className="absolute left-[10%] top-[24%] z-20 flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 shadow-sm">

        <MapPin size={11} className="text-[#14591D]" />

        <span className="text-[8px] font-bold text-[#14591D]">
          HQ NODE // PICKUP VERIFIED
        </span>

      </div>

      {/* ROUTE LINE */}
      <svg
        className="pointer-events-none absolute left-[15%] top-[27%] z-10 h-[45%] w-[55%]"
        viewBox="0 0 250 250"
        fill="none"
      >
        <path
          d="M20 5 C70 50 20 110 95 140 S180 180 220 235"
          stroke="#14591D"
          strokeWidth="1.5"
          strokeDasharray="4 5"
        />
      </svg>

      {/* EXECUTIVE BADGE */}
      <div className="absolute bottom-[23%] right-[4%] z-20 flex items-center gap-2 rounded-full bg-[#f5f7dc] px-3 py-2 shadow-sm">

        <span className="h-[5px] w-[5px] rounded-full bg-[#14591D]" />

        <span className="text-[8px] font-bold text-[#14591D]">
          EXECUTIVE TERMINAL // EN ROUTE
        </span>

      </div>

      {/* BOTTOM STATUS BAR */}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex items-center justify-between gap-2 border border-[#d3df9b] bg-[#e7edb0] px-3 py-3 sm:bottom-4 sm:left-4 sm:right-4">

        <div className="flex items-center gap-2">

          <ShieldCheck size={12} className="shrink-0 text-[#14591D]" />

          <span className="text-[8px] font-bold tracking-[0.4px] text-[#14591D]">
            FLEET PROTOCOL: VIP EXECUTIVE
          </span>

        </div>

        <div className="flex items-center gap-1.5">

          <span className="h-[5px] w-[5px] rounded-full bg-[#14591D]" />

          <span className="whitespace-nowrap text-[8px] font-bold text-[#14591D]">
            ACTIVE ROUTE
          </span>

        </div>

      </div>

    </div>
  );
}

// MAIN COMPONENT
function BusinessSolutions() {
  return (
    <section
      id="business-solutions"
      className="w-full overflow-hidden bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >

      {/* MAIN FRAME */}
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-8 lg:px-[62px]">

        <div className="mx-auto grid w-full max-w-[1153px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[62px]">

          {/* LEFT CONTENT */}
          <div className="flex w-full flex-col gap-[22px] lg:max-w-[545px]">

            {/* HEADING */}
            <div>

              <div className="mb-4 flex items-center gap-2">

                <span className="h-[5px] w-[5px] rounded-full bg-[#14591D]" />

                <span className="text-[9px] font-bold tracking-[1px] text-[#14591D]">
                  FOR MODERN BUSINESSES
                </span>

              </div>

              <h2 className="max-w-[520px] text-[32px] font-bold leading-[1.08] tracking-[-1.2px] text-[#14591D] sm:text-[40px]">

                Transportation

                <span className="block text-[#081c11]">
                  Built for Business
                </span>

              </h2>

              <p className="mt-3 max-w-[500px] text-[11px] leading-[1.7] text-[#777c73]">

                Deliver reliable, professional transportation for employees,
                executives, clients, and business travel with operations
                managed from one connected platform.

              </p>

            </div>

            {/* BUSINESS SERVICES */}
            <div className="flex flex-col">

              {businessServices.map((service) => (
                <BusinessServiceItem
                  key={service.number}
                  service={service}
                />
              ))}

            </div>

            {/* CTA BUTTON */}
            <div>

              <button
                type="button"
                className="group flex h-[41px] items-center gap-2 border border-[#a6ad76] bg-[#e7edb0] pr-3 text-[10px] font-semibold text-[#14291a] transition-all duration-300 hover:bg-[#14591D] hover:text-white"
              >

                {/* LEFT TRIANGLE */}
                <span className="flex h-full w-[9px] items-center justify-center bg-[#092d1c]">

                  <span className="h-0 w-0 border-y-[7px] border-l-[7px] border-y-transparent border-l-[#e7edb0]" />

                </span>

                <span>
                  Explore Business Solutions
                </span>

                <ArrowUpRight
                  size={13}
                  className="ml-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />

              </button>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="w-full lg:max-w-[545px]">

            <BusinessImageCard />

          </div>

        </div>

      </div>

    </section>
  );
}

export default BusinessSolutions;