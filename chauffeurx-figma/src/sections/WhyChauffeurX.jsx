import React from "react";

import {
  Network,
  Zap,
  Globe,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

import mapBackground from "../assets/background 1.png";
import carImage from "../assets/car.png";

// FEATURES
const features = [
  {
    number: "01",
    title: "Operations",
    description:
      "Centralize your transportation operations in one connected platform.",
    icon: Network,
  },
  {
    number: "02",
    title: "Operations",
    description:
      "Assign drivers and vehicles with greater speed and confidence.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Operations",
    description:
      "Get complete visibility across your drivers, fleet and trips.",
    icon: Globe,
  },
  {
    number: "04",
    title: "Operations",
    description:
      "Simplify notifications, payments, invoices and recurring operations.",
    icon: RefreshCw,
  },
  {
    number: "05",
    title: "Operations",
    description:
      "Support growing fleets, teams and transportation operations without adding unnecessary complexity.",
    icon: TrendingUp,
  },
];

// FEATURE ITEM
function FeatureItem({ feature }) {
  const Icon = feature.icon;

  return (
    <div className="group flex min-h-[82px] items-center justify-between gap-4 border-b border-[#edf0e5] py-4 transition-all duration-300 hover:bg-[#fbfcf3]">

      {/* NUMBER AND TEXT */}
      <div className="flex items-start gap-4">

        <span className="mt-1 text-[9px] font-medium tracking-[1px] text-[#a0ae78]">
          {feature.number}
        </span>

        <div>
          <h3 className="text-[14px] font-bold text-[#14291a]">
            {feature.title}
          </h3>

          <p className="mt-1 max-w-[390px] text-[11px] leading-[1.6] text-[#747a72]">
            {feature.description}
          </p>
        </div>

      </div>

      {/* ICON */}
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#eef2d1] text-[#14591D] transition-all duration-300 group-hover:bg-[#14591D] group-hover:text-white">
        <Icon size={16} strokeWidth={1.8} />
      </div>

    </div>
  );
}

// MAP IMAGE WITH CAR
function MapIllustration() {
  return (
    <div className="relative h-[399px] min-h-[320px] w-full max-w-[505px] overflow-hidden">

      {/* MAP BACKGROUND */}
      <img
        src={mapBackground}
        alt="ChauffeurX transportation map"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* CAR IMAGE */}
      <img
        src={carImage}
        alt="ChauffeurX vehicle"
        className="absolute left-[40%] top-[58%] z-10 w-[1300px] -translate-x-1/2 -translate-y-1/2 object-contain"
      />

    </div>
  );
}

// MAIN COMPONENT
function WhyChauffeurX() {
  return (
    <section
      id="why-chauffeurx"
      className="w-full overflow-hidden bg-white"
      style={{
        fontFamily: "Inter, sans-serif",
      }}
    >

      {/* MAIN FRAME */}
      <div className="mx-auto w-full max-w-[1280px] px-5 py-16 sm:px-8 lg:px-[64px]">

        <div className="mx-auto w-full max-w-[1153px]">

          {/* HEADER SECTION */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-end lg:gap-[71px]">

            {/* LEFT HEADING */}
            <div>

              <div className="mb-4 flex items-center gap-2">

                <span className="h-[5px] w-[5px] rounded-full bg-[#14591D]" />

                <span className="text-[9px] font-bold tracking-[1.2px] text-[#14591D]">
                  WHY CHAUFFEURX
                </span>

              </div>

              <h2 className="max-w-[550px] text-[32px] font-bold leading-[1.12] tracking-[-1.2px] text-[#14591D] sm:text-[40px]">
                Built to Make Transportation

                <span className="block text-[#081c11]">
                  Operations Simpler
                </span>
              </h2>

            </div>

            {/* RIGHT DESCRIPTION */}
            <div className="flex items-end">

              <p className="max-w-[500px] text-[12px] leading-[1.7] text-[#777c73]">
                From daily dispatch to fleet visibility and financial
                management, ChauffeurX helps your team operate with greater
                efficiency, clarity, and control.
              </p>

            </div>

          </div>

          {/* MAIN CONTENT */}
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-stretch lg:gap-[55px]">

            {/* LEFT SIDE - MAP */}
            <div className="flex min-w-0 items-start justify-center lg:justify-start">

              <MapIllustration />

            </div>

            {/* RIGHT SIDE - FEATURES */}
            <div className="flex flex-col justify-between">

              {features.map((feature) => (
                <FeatureItem
                  key={feature.number}
                  feature={feature}
                />
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChauffeurX;