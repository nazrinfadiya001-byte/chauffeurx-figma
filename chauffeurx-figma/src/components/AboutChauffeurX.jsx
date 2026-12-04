import React from "react";
import CheckIcon from "./CheckIcon";
import FleetMapImage from "../assets/map 15.png";

const features = [
  "Real-Time Fleet Sync",
  "Zero Double Bookings",
  "Automated Dispatching",
  "Integrated Billing",
];

export default function AboutChauffeurX() {
  return (
    <section
      id="about-chauffeurx"
      className="relative w-full bg-white py-16 md:py-24"
    >
      <div className="mx-auto grid w-[calc(100%-40px)] max-w-[1153px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Text & CTA */}
        <div className="lg:col-span-6">
          {/* Eyebrow */}
          <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1c4d26]">
            <span className="h-[6px] w-[6px] rounded-full bg-[#1c4d26]" />
            <span>ABOUT CHAUFFEURX</span>
          </div>

          {/* Main Heading */}
          <h2 className="text-[36px] font-bold leading-[1.12] tracking-[-0.025em] text-black sm:text-[44px] md:text-[48px]">
            <br />
            <span className="text-[#082b14]">
              Everything Your Transportation Team Needs
            </span>
            ,
            <br />
            Connected in One Place.
          </h2>

          {/* Description */}
          <p className="mt-5 max-w-[500px] text-[14px] leading-[1.65] text-[#6b726e] sm:text-[15px]">
            ChauffeurX brings bookings, availability, dispatch, drivers,
            vehicles, trips, finance, and reporting together, giving your team
            complete visibility across daily operations.
          </p>

          {/* 2x2 Feature Checklist */}
          <div className="mt-7 grid max-w-[490px] grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            {features.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckIcon />
                <span className="text-[13.5px] font-semibold text-[#0b2e17]">
                  {item}
                </span>
              </div>
            ))}
          </div>

          {/* Bottom Button + Trust Badge */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <a
              href="#platform"
              className="group inline-flex h-[42px] items-center bg-[#e5eba5] pr-5 text-[12.5px] font-semibold text-[#0b2e17] transition hover:bg-[#d8e48d]"
            >
              <span
                className="mr-3.5 h-full w-[16px] shrink-0 bg-[#092d1c] transition-transform group-hover:translate-x-0.5"
                style={{
                  clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                }}
              />
              <span className="whitespace-nowrap">Explore the Platform</span>
            </a>

            {/* Trust Avatars + Text */}
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#13381f] text-[9px] font-bold text-[#e5eba5]">
                  LX
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#789626] text-[9px] font-bold text-white">
                  VIP
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#244e31] text-[9px] font-bold text-white">
                  GT
                </span>
              </div>
              <span className="text-[12px] font-medium text-[#5c645f]">
                Trusted by{" "}
                <strong className="font-semibold text-[#17261c]">350+</strong>{" "}
                luxury fleets
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Map Image */}
        <div className="flex items-center justify-center lg:col-span-6">
          <img
            src={FleetMapImage}
            alt="ChauffeurX fleet map"
            className="h-auto w-full max-w-[550px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}