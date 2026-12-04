import React from "react";
import {
  CalendarDays,
  Target,
  Network,
  ShieldCheck,
  RadioTower,
  Send,
  CircleDollarSign,
  ReceiptText,
  PlaneTakeoff,
  Building2,
  Radio,
} from "lucide-react";

import WorkflowVector from "../assets/Vector.svg";

const steps = [
  {
    number: "01",
    title: "Booking",
    description:
      "Create and manage passenger bookings with all required trip details and passenger manifests.",
    tag: "OMNICHANNEL INGESTION",
    icon: CalendarDays,
  },
  {
    number: "02",
    title: "Availability",
    description:
      "Check driver schedules, vehicle specs, and geo-readiness before committing the reservation.",
    tag: "TELEMETRY PING MATCH",
    icon: Target,
  },
  {
    number: "03",
    title: "Assignment",
    description:
      "Assign the right certified chauffeur and executive vehicle to the booking with intelligent algorithmic pairing.",
    tag: "VIP TIER ROUTING",
    icon: Network,
  },
  {
    number: "04",
    title: "Confirmation",
    description:
      "Confirm the itinerary and push dynamic calendar updates directly to passenger and PA assistants.",
    tag: "ENCRYPTED ITINERARY PUSH",
    icon: ShieldCheck,
    dot: true,
  },
  {
    number: "05",
    title: "Driver Notification",
    description:
      "Send encrypted trip details, security preferences, and real-time gate coordinates directly to the chauffeur app.",
    tag: "ZERO-LAG PROTOCOL",
    icon: RadioTower,
  },
  {
    number: "06",
    title: "Trip Execution",
    description:
      "Track the journey through live status milestones and telemetry with real-time ETA updates.",
    tag: "LIVE TRIP TRACKING",
    icon: Send,
    dot: true,
    highlight: true,
  },
  {
    number: "07",
    title: "Completion",
    description:
      "Complete or close the trip with electronic passenger sign-off and final operational status verification.",
    tag: "SIGN-OFF ARCHIVING",
    icon: CircleDollarSign,
  },
  {
    number: "08",
    title: "Payment & Reports",
    description:
      "Process payment, generate tax invoices, apply corporate billing codes, and capture trip data for reporting.",
    tag: "AUTOMATED LEDGER",
    icon: ReceiptText,
  },
];

function WorkflowCard({ item }) {
  const Icon = item.icon;

  return (
    <article
      className={`relative z-10 flex min-h-[258px] flex-col justify-between rounded-[12px] border p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
        item.highlight
          ? "border-[#c9d878]"
          : "border-[#ecefd8]"
      }`}
      style={{ backgroundColor: "#f7f8e8" }}
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="flex h-8 w-8 items-center justify-center rounded-[7px] bg-[#14591D] text-[12px] font-bold text-[#dce387]">
            {item.number}
          </span>

          <span className="flex h-8 w-8 items-center justify-center rounded-[7px] bg-[#eaf0c8] text-[#14591D]">
            <Icon size={16} strokeWidth={1.8} />
          </span>
        </div>

        <h3 className="mt-5 flex items-center gap-2 text-[15px] font-bold text-[#081c11]">
          {item.title}

          {item.dot && (
            <span className="h-1.5 w-1.5 rounded-full bg-[#a8bd45]" />
          )}
        </h3>

        <p className="mt-2.5 text-[12px] leading-[1.6] text-[#5f6861]">
          {item.description}
        </p>
      </div>

      <div className="mt-5 flex items-center gap-2 text-[9px] font-semibold tracking-[0.08em] text-[#27472c]">
        <span className="h-[5px] w-[5px] rounded-full bg-[#14591D]" />
        {item.tag}
      </div>
    </article>
  );
}

function RelayBanner() {
  return (
    <div className="relative z-10 flex w-full flex-col items-center justify-between gap-6 rounded-[16px] border border-[#ecefd8] bg-[#f5f7e4]/70 px-6 py-7 backdrop-blur-[1px] lg:flex-row">

      {/* Origin */}
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#e8efbe] text-[#14591D]">
          <PlaneTakeoff size={20} />
        </div>

        <div>
          <p className="text-[9px] font-bold tracking-[1px] text-[#6a746c]">
            ORIGIN HANDSHAKE
          </p>

          <h3 className="text-[13px] font-bold text-[#081c11]">
            FBO Private Terminal Sync
          </h3>

          <p className="text-[10px] text-[#6d766f]">
            Tail #N842CX • Inbound 14:10 UTC
          </p>
        </div>
      </div>

      {/* Relay */}
      <div className="flex w-full max-w-[340px] items-center gap-2">

        <span className="h-3 w-3 shrink-0 rounded-full border-[4px] border-[#dce6a8] bg-[#14591D]" />

        <div className="h-[2px] flex-1 bg-[#2f6b36]" />

        {/* Transparent Active Relay */}
        <div className="relative z-20 flex shrink-0 items-center gap-2 rounded-lg border border-[#547b50]/40 bg-[#092b15]/35 px-4 py-3 text-[#14591D] backdrop-blur-[2px]">
          <Radio size={14} />

          <span className="text-[9px] font-bold tracking-[1px]">
            ACTIVE RELAY
          </span>
        </div>

        <div className="h-[2px] flex-1 bg-[#2f6b36]" />

        <span className="h-3 w-3 shrink-0 rounded-full border-[4px] border-[#dce6a8] bg-[#14591D]" />
      </div>

      {/* Destination */}
      <div className="flex items-center gap-3">
        <div className="text-left lg:text-right">
          <p className="text-[9px] font-bold tracking-[1px] text-[#6a746c]">
            DESTINATION NODE
          </p>

          <h3 className="text-[13px] font-bold text-[#081c11]">
            Zurich Dolder Grand
          </h3>

          <p className="text-[10px] text-[#6d766f]">
            Chauffeur: M. Keller • Grade 1
          </p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#e8efbe] text-[#14591D]">
          <Building2 size={20} />
        </div>
      </div>
    </div>
  );
}

function Workflow() {
  return (
    <section
      id="workflow"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#fbfcf3",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-[66px] sm:px-8 lg:px-[64px]">
        <div className="mx-auto flex w-full max-w-[1153px] flex-col gap-8">

          {/* HEADER */}
          <div className="flex flex-col items-center text-center">
            <div className="flex h-6 items-center justify-center gap-2 pb-[6px] text-[10px] font-bold tracking-[1.4px] text-[#14591D]">
              <span className="h-[5px] w-[5px] rounded-full bg-[#14591D]" />
              THE CHAUFFEURX WORKFLOW
            </div>

            <h2 className="mt-3 max-w-[584px] text-[34px] font-bold leading-[1] tracking-[-0.03em] text-[#14591D] sm:text-[44px]">
              From Booking to
              <span className="mt-1 block text-[#081c11]">
                Completion, Seamlessly.
              </span>
            </h2>

            <p className="mt-4 max-w-[560px] text-[12px] leading-[1.6] text-[#68706a]">
              ChauffeurX connects every step of the transportation journey,
              helping your team move from booking to successful trip
              completion with less manual coordination.
            </p>

            {/* KPI STRIP */}
            <div className="mt-4 flex min-h-[34px] w-full max-w-[807px] flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-4 text-[10px] text-[#68706a]">
              <span>● Zero-loss telemetry handshake</span>
              <span className="hidden sm:block">/</span>
              <span>● Automated flight buffer tracking</span>
              <span className="hidden sm:block">/</span>
              <span>● Sub-second driver dispatch broadcast</span>
            </div>
          </div>

          {/* WORKFLOW CONTENT */}
          <div className="relative flex flex-col gap-7">

            {/* CENTERED CONNECTING LINE */}
            <img
              src={WorkflowVector}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 z-0 hidden h-auto w-full -translate-y-1/2 object-contain lg:block"
            />

            {/* FIRST FOUR CARDS */}
            <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.slice(0, 4).map((item) => (
                <WorkflowCard key={item.number} item={item} />
              ))}
            </div>

            {/* RELAY SECTION */}
            <RelayBanner />

            {/* LAST FOUR CARDS */}
            <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {steps.slice(4, 8).map((item) => (
                <WorkflowCard key={item.number} item={item} />
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default Workflow;