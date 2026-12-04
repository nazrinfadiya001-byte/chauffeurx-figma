import React, { useState } from "react";
import { Plus, Minus, Headset } from "lucide-react";

const faqItems = [
  {
    question: "What is ChauffeurX?",
    answer:
      "ChauffeurX is an all-in-one executive fleet and dispatch management platform engineered for luxury transportation providers, private chauffeur operations, and corporate mobility teams.",
    tags: ["Real-time Telematics", "Enterprise SLA", "Direct B2B Feeds"],
  },
  {
    question: "Who is ChauffeurX built for?",
    answer:
      "ChauffeurX is built for private chauffeur companies, luxury transportation providers, and corporate mobility teams managing executive travel.",
  },
  {
    question: "Can I manage drivers and vehicles?",
    answer:
      "Yes. You can manage your drivers, vehicles, assignments, and fleet operations from one platform.",
  },
  {
    question: "Does ChauffeurX support recurring trips?",
    answer:
      "Yes. You can schedule recurring trips to simplify regular bookings and ongoing transportation needs.",
  },
  {
    question: "Can drivers use the ChauffeurX mobile app?",
    answer:
      "Yes. Drivers can use the mobile app to view assigned trips, access passenger and trip details, navigate, and update trip status.",
  },
  {
    question: "Does the platform support payments and invoices?",
    answer:
      "ChauffeurX supports payment and invoice management for your transportation operations.",
  },
  {
    question: "Can ChauffeurX integrate with other services?",
    answer:
      "ChauffeurX can support integrations with other services. Contact our team to discuss your integration requirements.",
  },
  {
    question: "How can I request a demo?",
    answer:
      "Contact our operations team to request a demo and learn how ChauffeurX can support your business.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1280px] px-5 py-[22px] sm:px-8 lg:px-16">
        <div className="mx-auto grid w-full max-w-[1152px] grid-cols-1 gap-10 lg:grid-cols-[431px_minmax(0,1fr)] lg:gap-[57px]">
          {/* Left column */}
          <div className="flex min-h-[726.5px] flex-col">
            <div>
              <p className="mb-4 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#175b27]">
                <span className="h-1 w-1 rounded-full bg-[#175b27]" />
                FAQ · Architecture &amp; Operations
              </p>

              <h2 className="max-w-[390px] text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#175b27]">
                Everything You
                <br />
                Need to Know
                <br />
                <span className="text-[#0b1d13]">About ChauffeurX</span>
              </h2>

              <p className="mt-3 max-w-[390px] text-[11px] leading-[1.65] text-[#7b807b]">
                Quick answers about the platform, driver app, fleet management,
                bookings, payments, and business operations.
              </p>
            </div>

            {/* Contact card */}
            <div className="mt-auto w-full max-w-[431px] rounded-[4px] bg-[#fbfbe9] p-4">
              <div className="flex items-start gap-3">
                <div className="flex h-[20px] w-[20px] shrink-0 items-center justify-center rounded-[2px] bg-[#e9efbd] text-[#175b27]">
                  <Headset size={13} strokeWidth={1.8} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-[11px] font-bold text-[#14291b]">
                    Still have questions?
                  </h3>

                  <p className="mt-1 text-[9px] leading-[1.6] text-[#7b807b]">
                    Our bespoke advisory group is available 24/7 for tailored
                    enterprise consultation.
                  </p>

                  <a
                    href="#contact"
                    className="mt-3 flex min-h-[31px] items-center gap-3 bg-[#e6e99b] px-3 text-[9px] font-semibold text-[#14291b] transition hover:bg-[#dce486]"
                  >
                    <span className="h-0 w-0 border-y-[7px] border-y-transparent border-l-[8px] border-l-[#14291b]" />
                    Talk to our operations team
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: FAQ accordion */}
          <div className="w-full min-w-0">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={item.question}
                  className={`border-b border-[#eceee5] ${
                    isOpen ? "bg-[#fbfbe9]" : "bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    aria-expanded={isOpen}
                    className="flex min-h-[37px] w-full items-center gap-4 px-3 py-2 text-left"
                  >
                    <span className="w-[12px] shrink-0 text-[9px] font-medium text-[#8a9a61]">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1 text-[11px] font-bold text-[#14291b]">
                      {item.question}
                    </span>

                    <span className="flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-[2px] bg-[#eff1c8] text-[#175b27]">
                      {isOpen ? (
                        <Minus size={11} strokeWidth={2} />
                      ) : (
                        <Plus size={11} strokeWidth={2} />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-3 pl-[37px] pr-10">
                      <p className="text-[10px] leading-[1.7] text-[#7b807b]">
                        {item.answer}
                      </p>

                      {item.tags && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#f0f2d2] px-2 py-1 text-[8px] font-medium text-[#263c20]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}