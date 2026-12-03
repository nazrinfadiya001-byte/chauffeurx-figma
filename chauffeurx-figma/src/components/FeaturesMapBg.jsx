import React from "react";
import CheckIcon from "./CheckIcon";
import featuresBg from "../assets/image 3.png";

const featuresList = [
  {
    title: "Booking Management",
    description: "Create, organize, and track passenger bookings from one place.",
  },
  {
    title: "Fleet Management",
    description: "Keep track of vehicles, categories, availability, and maintenance.",
  },
  {
    title: "Smart Dispatch",
    description: "Find available drivers and vehicles and assign trips with confidence.",
  },
  {
    title: "Trip Management",
    description: "Monitor trips from assignment and pickup through completion.",
  },
  {
    title: "Driver Management",
    description: "Manage driver profiles, schedules, availability, assignments, and history.",
  },
  {
    title: "Pool & Recurring Trips",
    description: "Create scheduled transportation pools and manage recurring journeys.",
  },
];

export default function PowerfulFeatures() {
  return (
    <section
      id="features"
      className="relative w-full overflow-hidden bg-white pt-20 pb-36 md:pt-24 md:pb-44"
    >
      {/* Background Image */}
      <img
        src={featuresBg}
        alt="ChauffeurX Features Background"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-bottom select-none"
      />

      {/* Content Container */}
      <div className="relative z-10 mx-auto w-[calc(100%-32px)] max-w-[1195px]">
        {/* Header */}
        <div className="mx-auto max-w-[680px] text-center">
          <div className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1c4d26]">
            <span className="h-[6px] w-[6px] rounded-full bg-[#1c4d26]" />
            <span>POWERFUL FEATURES</span>
          </div>

          <h2 className="text-[32px] font-bold leading-[1.15] tracking-[-0.025em] text-[#082b14] sm:text-[40px] md:text-[44px]">
            Everything You Need to Run Smarter
          </h2>

          <p className="mx-auto mt-3.5 max-w-[600px] text-[13px] leading-[1.6] text-[#6b726e] sm:text-[14px]">
            From booking and dispatch to fleet management and trip operations,
            ChauffeurX brings the essential tools for managing your
            transportation business into one connected platform.
          </p>
        </div>

        {/* 2-Column Features Grid */}
        <div className="mx-auto mt-12 grid max-w-[920px] grid-cols-1 gap-x-16 md:grid-cols-2">
          {featuresList.map((feature, index) => {
            const isLastRow = index >= featuresList.length - 2;

            return (
              <div
                key={feature.title}
                className={`py-5 ${
                  !isLastRow ? "border-b border-[#e5eae2]" : ""
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <CheckIcon />
                  <h3 className="text-[14.5px] font-bold text-[#0b2e17]">
                    {feature.title}
                  </h3>
                </div>

                <p className="mt-1.5 pl-[30px] text-[12px] leading-[1.55] text-[#6c736e]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}