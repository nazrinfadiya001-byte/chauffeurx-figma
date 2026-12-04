import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function JourneyCTA() {
  return (
    <section
      className="relative flex min-h-[460px] w-full items-center justify-center overflow-hidden bg-[#003b16] px-5 py-16"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Subtle background lines */}
        <div className="absolute inset-0 opacity-[0.08]">
          <div className="absolute left-[-8%] top-[30%] h-[1px] w-[116%] rotate-[-10deg] bg-[#9ebd76]" />
          <div className="absolute left-[-8%] top-[47%] h-[1px] w-[116%] rotate-[8deg] bg-[#9ebd76]" />
          <div className="absolute left-[15%] top-[-30%] h-[160%] w-[1px] rotate-[65deg] bg-[#9ebd76]" />
        </div>

        {/* Side circles */}
        <div className="absolute -left-[80px] top-[35px] h-[160px] w-[160px] rounded-full bg-[#006000] opacity-70 sm:-left-[65px] sm:h-[230px] sm:w-[230px]" />
        <div className="absolute -right-[80px] top-[35px] h-[160px] w-[160px] rounded-full bg-[#006000] opacity-70 sm:-right-[65px] sm:h-[230px] sm:w-[230px]" />

        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#003b16]/20 via-transparent to-[#002d11]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[840px] flex-col items-center px-0 text-center sm:px-10">
        {/* Badge */}
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#174c25] px-3 py-[6px]">
          <span className="h-[5px] w-[5px] rounded-full bg-[#dce77e]" />
          <span className="text-[9px] font-semibold tracking-[0.08em] text-[#dce77e]">
            READY TO MOVE FORWARD
          </span>
          <span className="text-[9px] text-[#dce77e]">|</span>
          <span className="text-[9px] text-[#dce77e]">
            Enterprise Dispatch 4.0
          </span>
        </div>

        {/* Heading */}
        <h2 className="max-w-[840px] text-[30px] font-bold leading-[1.15] tracking-[-0.8px] text-white sm:text-[40px]">
          Take Control of Every Journey.
        </h2>

        {/* Description */}
        <p className="mt-2 max-w-[680px] text-[11px] leading-[1.6] text-[#d2d9d0] sm:text-[12px]">
          Bring bookings, dispatch, drivers, vehicles, and trips together with
          ChauffeurX.
        </p>

        {/* Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <a
            href="#contact"
            className="group inline-flex h-[34px] items-center gap-2 bg-[#e6ed9d] pr-3 text-[10px] font-semibold text-[#102b16] transition hover:bg-[#d8e57b]"
          >
            <span className="flex h-full w-[9px] items-center justify-center bg-[#102b16]">
              <span className="h-0 w-0 border-y-[7px] border-l-[7px] border-y-transparent border-l-[#e6ed9d]" />
            </span>
            Request a Demo
          </a>

          <a
            href="#platform"
            className="group inline-flex h-[34px] items-center gap-2 border border-[#a8b9a5] pr-3 text-[10px] font-semibold text-white transition hover:bg-white hover:text-[#003b16]"
          >
            <span className="flex h-full w-[9px] items-center justify-center bg-white">
              <span className="h-0 w-0 border-y-[7px] border-l-[7px] border-y-transparent border-l-[#003b16]" />
            </span>
            Explore Platform
            <ArrowUpRight size={12} />
          </a>
        </div>

        {/* Bottom highlights */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[9px] text-[#dce77e]">
          <span>
            <span className="mr-1">•</span>
            Global Dispatch Ready
          </span>
          <span>
            <span className="mr-1">•</span>
            Sub-millisecond Telematics
          </span>
          <span>
            <span className="mr-1">•</span>
            Zero-Downtime Architecture
          </span>
        </div>
      </div>
    </section>
  );
}