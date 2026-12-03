
import React from "react";

import background from "../assets/background.png";

function HeroButton({ children, primary = false }) {
  return (
    <button
      type="button"
      className={`flex h-[41px] w-full items-center gap-[6px] border pr-2 text-[10px] font-medium whitespace-nowrap transition ${
        primary
          ? "border-[#a6ad76] bg-[#e7edb0] hover:bg-[#dce79a]"
          : "border-[#777] bg-white hover:bg-gray-100"
      }`}
    >
      <span
        className="h-full w-[10px] shrink-0 bg-black"
        style={{
          clipPath: "polygon(0 0, 100% 50%, 0 100%)",
        }}
      />

      {children}
    </button>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-[875px] w-full overflow-hidden bg-white">

      {/* Background Image */}
      <div className="absolute bottom-0 left-0 z-0 h-[1000px] w-full">

 <img
  src={background}
  alt="ChauffeurX Dashboard"
  className="h-full w-full object-cover object-center"
/>

        {/* White Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white via-white/10 to-transparent" />

      </div>

      {/* Hero Content */}
      <div
        className="absolute left-1/2 top-[185px] z-10 flex w-[784px] max-w-[calc(100%-32px)] -translate-x-1/2 flex-col items-center text-center"
      >

        {/* Heading */}
        <h1
          className="flex h-[160px] w-full flex-col items-center justify-center text-[clamp(34px,5vw,64px)] font-bold uppercase leading-[1.05] tracking-[-1px] text-[#849f32]"
          style={{
            fontFamily: "'Oswald', 'Arial Narrow', sans-serif",
          }}
        >
          <span className="whitespace-nowrap">
            SMARTER WAY TO MANAGE
          </span>

          <span className="whitespace-nowrap">
            CHAUFFEUR OPERATIONS
          </span>
        </h1>

        {/* Paragraph */}
        <p className="mt-[10px] flex h-[44px] w-full max-w-[693px] items-center justify-center text-center text-[12px] leading-[17px] text-[#333333]">

          <span>
            Manage bookings, drivers, vehicles, dispatch, and trips from one connected
            <br />
            transportation management platform.
          </span>

        </p>

        {/* Button Group */}
        <div className="mt-[14px] flex h-[41px] w-[314px] items-center gap-[14px]">

          <div className="w-[171px] shrink-0">
            <HeroButton primary>
              Request a Demo
            </HeroButton>
          </div>

          <div className="w-[129px] shrink-0">
            <HeroButton>
              Explore Platform
            </HeroButton>
          </div>
        

        </div>

      </div>

    </section>
  );
}
