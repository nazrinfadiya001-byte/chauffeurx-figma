import React from "react";

const kpiItems = [
  "Zero-loss telemetry handshake",
  "Automated flight buffer tracking",
  "Sub-second driver dispatch broadcast",
];

const topSteps = [
  {
    num: "01",
    title: "Booking",
    titleColor: "#14591D",
    desc: "Create and manage passenger bookings with all required trip details and passenger manifests.",
    tag: "OMNICHANNEL INGESTION",
    dotColor: "#14591D",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Availability",
    titleColor: "#081c11",
    desc: "Check driver schedules, vehicle specs, and geo-readiness before committing the reservation.",
    tag: "TELEMETRY PING MATCH",
    dotColor: "#14591D",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Assignment",
    titleColor: "#081c11",
    desc: "Assign the right certified chauffeur and executive vehicle to the booking with intelligent algorithmic pairing.",
    tag: "VIP TIER ROUTING",
    dotColor: "#14591D",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="2.5" />
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="6" r="2" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M7.5 7.5 10 10M16.5 7.5 14 10M7.5 16.5 10 14M16.5 16.5 14 14" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Confirmation",
    titleColor: "#081c11",
    desc: "Confirm the itinerary and push dynamic calendar updates directly to passenger and PA assistants.",
    tag: "ENCRYPTED ITINERARY PUSH",
    dotColor: "#14591D",
    hasTitleDot: true,
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

const bottomSteps = [
  {
    num: "05",
    title: "Driver Notification",
    titleColor: "#081c11",
    desc: "Send encrypted trip details, security preferences, and real-time gate coordinates directly to the chauffeur app.",
    tag: "ZERO-LAG PROTOCOL",
    dotColor: "#14591D",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 12v5M8.5 8.5a5 5 0 0 1 7 0M6 6a8.5 8.5 0 0 1 12 0" />
        <circle cx="12" cy="12" r="1.5" />
      </svg>
    ),
  },
  {
    num: "06",
    title: "Trip Execution",
    titleColor: "#081c11",
    desc: "Track the journey through live status milestones and telemetry with real-time ETA updates.",
    tag: "LIVE TRIP TRACKING",
    dotColor: "#7ea328",
    hasTitleDot: true,
    highlighted: true,
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="3 11 22 2 13 21 11 13 3 11" />
      </svg>
    ),
  },
  {
    num: "07",
    title: "Completion",
    titleColor: "#081c11",
    desc: "Complete or close the trip with electronic passenger sign-off and final operational status verification.",
    tag: "SIGN-OFF ARCHIVING",
    dotColor: "#14591D",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M10 16V8l6 3-6 3" />
      </svg>
    ),
  },
  {
    num: "08",
    title: "Payment & Reports",
    titleColor: "#081c11",
    desc: "Process payment, generate tax invoices, apply corporate billing codes, and capture trip data for reporting.",
    tag: "AUTOMATED LEDGER",
    dotColor: "#14591D",
    icon: (
      <svg
        className="h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <path d="M14 2v6h6M8 13h8M8 17h5" />
      </svg>
    ),
  },
];

function WorkflowCard({ step }) {
  return (
    <div
      className="relative z-10 flex min-h-[258px] flex-col justify-between rounded-[14px] p-5"
      style={{
        backgroundColor: "#f7f8e8",
        border: step.highlighted
          ? "1.5px solid #c9d878"
          : "1px solid #ecefd8",
        opacity: 1,
      }}
    >
      <div>
        {/* Top Row: Number Badge + Icon Box */}
        <div className="flex items-center justify-between">
          <span
            className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[7px] text-[12px] font-bold"
            style={{ backgroundColor: "#14591D", color: "#dce387" }}
          >
            {step.num}
          </span>
          <span
            className="inline-flex h-[32px] w-[32px] items-center justify-center rounded-[7px]"
            style={{ backgroundColor: "#eaf0c8", color: "#14591D" }}
          >
            {step.icon}
          </span>
        </div>

        {/* Title */}
        <h3
          className="mt-5 flex items-center gap-2 text-[17px] font-bold leading-snug"
          style={{ color: step.titleColor || "#081c11" }}
        >
          <span>{step.title}</span>
          {step.hasTitleDot && (
            <span
              className="inline-block h-[6px] w-[6px] rounded-full"
              style={{
                backgroundColor: step.highlighted ? "#14381d" : "#b8cc52",
              }}
            />
          )}
        </h3>

        {/* Description */}
        <p
          className="mt-2.5 text-[12.5px] leading-[1.55]"
          style={{ color: "#5f6861" }}
        >
          {step.desc}
        </p>
      </div>

      {/* Footer Tag */}
      <div
        className="mt-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.11em]"
        style={{ color: "#27472c" }}
      >
        <span
          className="inline-block h-[5px] w-[5px] shrink-0 rounded-full"
          style={{ backgroundColor: step.dotColor }}
        />
        <span>{step.tag}</span>
      </div>
    </div>
  );
}

export default function ChauffeurXWorkflow() {
  return (
    <section
      id="workflow"
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#fbfcf3",
        fontFamily: "Inter, sans-serif",
        opacity: 1,
      }}
    >
      {/* Outer Frame: 1280px width, 66px top/bottom, 64px left, 63px right */}
      <div
        className="mx-auto w-full max-w-[1280px] px-4 py-12 sm:px-8 md:py-[66px]"
        style={{
          paddingLeft: undefined,
          paddingRight: undefined,
        }}
      >
        <div className="mx-auto w-full max-w-[1153px] lg:pl-[64px] lg:pr-[63px] xl:px-0">
          {/* Inner Frame: 1153px width, 32px gap */}
          <div
            className="mx-auto flex w-full max-w-[1153px] flex-col items-center"
            style={{ gap: "32px", opacity: 1 }}
          >
            {/* Header Block */}
            <div className="flex w-full flex-col items-center text-center">
              {/* Eyebrow with Precision Badge */}
              <div
                className="flex min-h-[24px] w-full max-w-[240px] items-center justify-center gap-2 text-[10.5px] font-bold uppercase tracking-[0.14em]"
                style={{
                  color: "#14591D",
                  paddingBottom: "6px",
                  opacity: 1,
                }}
              >
                <span
                  className="inline-block h-[5px] w-[5px] shrink-0 rounded-full"
                  style={{ backgroundColor: "#14591D" }}
                />
                <span className="whitespace-nowrap leading-none">
                  THE CHAUFFEURX WORKFLOW
                </span>
              </div>

              {/* Main Heading: From Booking to Completion, Seamlessly. */}
              <h2
                className="w-full max-w-[584px] text-center font-bold"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(32px, 3.5vw, 44px)",
                  lineHeight: "100%",
                  letterSpacing: "-0.03em",
                  color: "#14591D",
                  opacity: 1,
                }}
              >
                <span className="block">From Booking to</span>
                <span className="mt-1 block" style={{ color: "#081c11" }}>
                  Completion, Seamlessly.
                </span>
              </h2>

              {/* Subtitle */}
              <p
                className="mt-4 max-w-[560px] text-[13px] leading-[1.55]"
                style={{ color: "#68706a" }}
              >
                ChauffeurX connects every step of the transportation journey,
                helping your team move from booking to successful trip completion
                with less manual coordination.
              </p>

              {/* KPI Ticker Badge Strip (max-width: 807px, min-height: 34px, gap: 24px, padding-top: 16px) */}
              <div
                className="flex min-h-[34px] w-full max-w-[807px] flex-wrap items-center justify-center text-[11px] font-medium"
                style={{
                  gap: "24px",
                  paddingTop: "16px",
                  color: "#5e6760",
                  opacity: 1,
                }}
              >
                {kpiItems.map((kpi, idx) => (
                  <React.Fragment key={kpi}>
                    <div className="flex items-center gap-2">
                      <span
                        className="inline-block h-[5px] w-[5px] shrink-0 rounded-full"
                        style={{ backgroundColor: "#14591D" }}
                      />
                      <span>{kpi}</span>
                    </div>
                    {idx < kpiItems.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="hidden sm:inline-block"
                        style={{ color: "#cbd2c6" }}
                      >
                        /
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Workflow Body with Connecting Path */}
            <div
              className="relative flex w-full flex-col"
              style={{ gap: "28px" }}
            >
              {/* Subtle Route Line */}
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
                viewBox="0 0 1153 680"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M140 135 H1010 C1050 135 1065 170 1045 210 L965 340 H190 C150 340 135 385 160 430 L240 540 H1010"
                  stroke="#85a638"
                  strokeWidth="2.5"
                  strokeOpacity="0.45"
                  fill="none"
                />
              </svg>

              {/* Row 1: Steps 01 - 04 */}
              <div className="relative z-10 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {topSteps.map((step) => (
                  <WorkflowCard key={step.num} step={step} />
                ))}
              </div>

              {/* Middle Relay Banner */}
              <div
                className="relative z-10 flex w-full flex-col items-center justify-between gap-4 rounded-[16px] px-5 py-4 md:flex-row md:px-7"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(244,247,223,0.92) 0%, rgba(250,251,238,0.96) 50%, rgba(242,246,220,0.92) 100%)",
                  border: "1px solid #ecefd8",
                }}
              >
                {/* Origin Node */}
                <div className="flex items-center gap-3.5">
                  <div
                    className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: "#e8efbe", color: "#14591D" }}
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
                    </svg>
                    <span
                      className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: "#9ec23b" }}
                    />
                  </div>
                  <div className="text-left">
                    <div
                      className="text-[9.5px] font-bold uppercase tracking-[0.12em]"
                      style={{ color: "#6a746c" }}
                    >
                      ORIGIN HANDSHAKE
                    </div>
                    <div
                      className="text-[14px] font-bold leading-snug"
                      style={{ color: "#081c11" }}
                    >
                      FBO Private Terminal Sync
                    </div>
                    <div
                      className="text-[11px]"
                      style={{ color: "#6d766f" }}
                    >
                      Tail #N842CX • Inbound 14:10 UTC
                    </div>
                  </div>
                </div>

                {/* Center Relay Connector */}
                <div className="flex w-full max-w-[340px] items-center justify-center gap-2">
                  <span
                    className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#dce6a8" }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: "#14591D" }}
                    />
                  </span>
                  <div
                    className="h-[1.5px] flex-1"
                    style={{ backgroundColor: "#2f6b36" }}
                  />
                  <span
                    className="inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em]"
                    style={{ backgroundColor: "#092b15", color: "#dce387" }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: "#dce387" }}
                    />
                    <span>ACTIVE RELAY</span>
                  </span>
                  <div
                    className="h-[1.5px] flex-1"
                    style={{ backgroundColor: "#2f6b36" }}
                  />
                  <span
                    className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                    style={{ backgroundColor: "#dce6a8" }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: "#14591D" }}
                    />
                  </span>
                </div>

                {/* Destination Node */}
                <div className="flex items-center gap-3.5 md:text-right">
                  <div className="text-left md:text-right">
                    <div
                      className="text-[9.5px] font-bold uppercase tracking-[0.12em]"
                      style={{ color: "#6a746c" }}
                    >
                      DESTINATION NODE
                    </div>
                    <div
                      className="text-[14px] font-bold leading-snug"
                      style={{ color: "#081c11" }}
                    >
                      Zurich Dolder Grand
                    </div>
                    <div
                      className="text-[11px]"
                      style={{ color: "#6d766f" }}
                    >
                      Chauffeur: M. Keller • Grade 1
                    </div>
                  </div>
                  <div
                    className="relative flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[10px]"
                    style={{ backgroundColor: "#e8efbe", color: "#14591D" }}
                  >
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4" />
                    </svg>
                    <span
                      className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: "#14591D" }}
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Steps 05 - 08 */}
              <div className="relative z-10 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {bottomSteps.map((step) => (
                  <WorkflowCard key={step.num} step={step} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
