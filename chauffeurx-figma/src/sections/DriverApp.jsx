import React from "react";
import {
  CalendarDays,
  ClipboardList,
  Navigation,
  History,
  ArrowUpRight,
} from "lucide-react";

import DriverAppp from "../assets/Driver app.png";

const driverFeatures = [
  {
    number: "01",
    title: "Assigned Trips",
    description:
      "View today's assigned trips with pickup time, passenger details, and trip priority.",
    icon: CalendarDays,
  },
  {
    number: "02",
    title: "Trip & Passenger Details",
    description:
      "Access pickup, destination, passenger contact information, and special trip instructions.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Navigation & Live Status",
    description:
      "Navigate to pickup and destination while updating trip status in real time.",
    icon: Navigation,
  },
  {
    number: "04",
    title: "Trip History",
    description:
      "Review completed trips, earnings, schedules, and previous journey history.",
    icon: History,
  },
];

export default function DriverApp() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1528px] px-5 py-12 sm:px-8 lg:px-0">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-[5.2%]">

          {/* Left Image */}
          <div className="flex w-full min-w-0 justify-center overflow-hidden lg:justify-start">
            <img
              src={DriverAppp}
              alt="ChauffeurX driver app"
              className="block h-auto w-full max-w-[560px] object-contain object-left"
            />
          </div>

          {/* Right Content */}
          <div className="w-full min-w-0 lg:pr-10">
            <p className="mb-5 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#175b27]">
              <span className="h-1 w-1 rounded-full bg-[#175b27]" />
              ChauffeurX Driver App
            </p>

            <h2 className="mb-3 max-w-[510px] text-[34px] font-bold leading-[1.12] tracking-[-0.03em] text-[#175b27] sm:text-[38px]">
              Keep Your Drivers
              <br />
              Connected on
              <br />
              <span className="text-[#0b1d13]">Every Journey.</span>
            </h2>

            <p className="mb-8 max-w-[510px] text-[11px] leading-[1.7] text-[#7b807b]">
              Give drivers everything they need to manage assigned trips,
              navigate to destinations, update trip status, and stay connected
              with your operations team — all from a simple mobile experience.
            </p>

            {/* Features */}
            <div className="w-full">
              {driverFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.number}
                    className="grid grid-cols-[20px_minmax(0,1fr)_30px] items-start gap-3 border-b border-[#e8ebdf] py-6 first:pt-4"
                  >
                    <span className="pt-1 text-[9px] font-medium text-[#8a9a61]">
                      {feature.number}
                    </span>

                    <div className="min-w-0">
                      <h3 className="mb-1 text-[12px] font-bold text-[#14291b]">
                        {feature.title}
                      </h3>

                      <p className="max-w-[390px] text-[10px] leading-[1.65] text-[#7b807b]">
                        {feature.description}
                      </p>
                    </div>

                    <div className="flex h-[30px] w-[30px] items-center justify-center rounded-[2px] bg-[#eff3d7] text-[#175b27]">
                      <Icon size={13} strokeWidth={1.7} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Button */}
            <a
              href="#"
              className="mt-6 inline-flex min-h-[42px] items-center gap-3 border border-[#9ba86a] bg-[#e8edb6] px-3 text-[10px] font-semibold text-[#14291b] transition hover:bg-[#dfe7a0]"
            >
              <span className="h-0 w-0 border-y-[7px] border-y-transparent border-l-[8px] border-l-[#14291b]" />
              Explore Driver App
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}