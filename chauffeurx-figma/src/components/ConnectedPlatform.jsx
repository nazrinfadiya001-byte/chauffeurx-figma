
import React from "react";
import connectedImg from "../assets/connected.png";

const platformModules = [
  {
    number: "01",
    title: "Operations",
    items: "Bookings · Dispatch · Trips · Scheduling",
  },
  {
    number: "02",
    title: "Fleet Management",
    items: "Drivers · Vehicles · Availability · Maintenance",
  },
  {
    number: "03",
    title: "Finance",
    items: "Payments · Pricing · Invoices",
  },
  {
    number: "04",
    title: "Insights",
    items: "Reports · Analytics · Activity Logs",
  },
];

export default function ConnectedPlatform() {
  return (
    <section
      id="platform"
      className="relative w-full overflow-hidden bg-white py-16 md:py-24"
    >
      <div className="mx-auto w-[calc(100%-16px)] max-w-[1280px]">

        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">

          {/* LEFT COLUMN */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-start">

            {/* Olive Circle */}
            <div
              className="pointer-events-none absolute -top-6 right-50 z-0 h-[260px] w-[260px] rounded-full bg-[#8aa62b] sm:h-[320px] sm:w-[320px] lg:-top-8 lg:right-6"
              aria-hidden="true"
            />

            {/* Connected Platform Image */}
            <div
              className="relative z-50 w-full max-w-[910px] overflow-hidden rounded-2xl lg:-ml-[32px] lg:relative lg:left-[calc((1280px-100vw)/2+32px)]"
            >
              <img
                src={connectedImg}
                alt="ChauffeurX Connected Platform"
                className="block h-auto w-full object-contain"
              />
            </div>

          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:pl-4">

            {/* Eyebrow */}
            <div className="mb-3 flex items-center gap-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#1c4d26]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#1c4d26]" />
              <span>ONE CONNECTED PLATFORM</span>
            </div>

            {/* Heading */}
            <h2 className="text-[34px] font-bold leading-[1.08] tracking-[-0.025em] sm:text-[42px] lg:text-[46px]">
              <span className="block text-[#115e1c]">
                One Platform. Complete
              </span>

              <span className="block text-[#115e1c]">
                Transportation
              </span>

              <span className="block text-[#0f1712]">
                Control.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-[540px] text-[13px] leading-[1.6] text-[#6b726e]">
              Manage every part of your chauffeur operation—from bookings and
              dispatch to fleet, trips, finance, and reporting—all from one
              connected platform.
            </p>

            {/* Modules */}
            <div className="mt-6 border-t border-[#ecefe9]">
              {platformModules.map((mod) => (
                <div
                  key={mod.number}
                  className="flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-[#ecefe9] py-3.5"
                >
                  <span className="text-[11px] font-semibold text-[#8fa832]">
                    {mod.number}
                  </span>

                  <h3 className="text-[15px] font-bold text-[#0b2e17]">
                    {mod.title}
                  </h3>

                  <span className="text-[11.5px] text-[#6d756f]">
                    {mod.items}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="mt-6">
              <a
                href="#how-it-works"
                className="group inline-flex h-[38px] shrink-0 items-center bg-[#e5eba5] pr-4 text-[11.5px] font-semibold text-[#0b2e17] transition hover:bg-[#d8e48d]"
              >
                <span
                  className="mr-3 h-full w-[14px] shrink-0 bg-[#092d1c] transition-transform group-hover:translate-x-0.5"
                  style={{
                    clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                  }}
                />

                <span className="whitespace-nowrap">
                  Explore the Platform
                </span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
