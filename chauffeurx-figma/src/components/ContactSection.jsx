import React from "react";
import { Mail, Phone, Headset, LockKeyhole } from "lucide-react";

function ContactInfoItem({ icon: Icon, title, children }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-[24px] w-[24px] shrink-0 items-center justify-center rounded-[3px] bg-[#eef2c9] text-[#14591d]">
        <Icon size={13} strokeWidth={1.8} />
      </div>

      <div className="min-w-0">
        <p className="text-[8px] font-semibold uppercase tracking-[0.04em] text-[#344334]">
          {title}
        </p>
        {children}
      </div>
    </div>
  );
}

export default function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Connect your form submission logic here.
  };

  return (
    <section
      id="contact"
      className="w-full border-t-[3px] border-[#1686d9] bg-white"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      <div className="mx-auto w-full max-w-[1280px] px-5 py-[22px] sm:px-8 lg:px-16">
        <div className="mx-auto grid w-full max-w-[1152px] grid-cols-1 gap-8 lg:grid-cols-[431px_minmax(0,1fr)]">
          {/* LEFT COLUMN */}
          <div className="flex min-h-[759px] flex-col justify-between">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="h-[5px] w-[5px] rounded-full bg-[#14591d]" />
                <span className="text-[9px] font-bold tracking-[1px] text-[#14591d]">
                  GET IN TOUCH
                </span>
              </div>

              <h2 className="max-w-[400px] text-[30px] font-bold leading-[1.12] tracking-[-0.8px] text-[#14591d] sm:text-[34px]">
                Let’s Talk About Your
                <br />
                Transportation
                <br />
                <span className="text-[#081c11]">Operations.</span>
              </h2>

              <p className="mt-3 max-w-[390px] text-[10px] leading-[1.7] text-[#777c73]">
                Have questions about ChauffeurX or want to see how it can fit
                your business? Our team of enterprise mobility specialists is
                ready to help.
              </p>
            </div>

            {/* CONTACT DETAILS CARD */}
            <div className="mt-10 w-full max-w-[431px] rounded-[4px] bg-[#fbfbe9] p-4">
              <div className="space-y-4">
                <ContactInfoItem icon={Mail} title="Direct Correspondence">
                  <a
                    href="mailto:hello@chauffeurx.com"
                    className="mt-1 block text-[11px] font-bold text-[#14291a] hover:underline"
                  >
                    hello@chauffeurx.com
                  </a>
                </ContactInfoItem>

                <ContactInfoItem icon={Phone} title="Concierge Operations Line">
                  <a
                    href="tel:+18004829390"
                    className="mt-1 block text-[11px] font-bold text-[#14291a] hover:underline"
                  >
                    +1 (800) 482-9390
                  </a>
                </ContactInfoItem>

                <ContactInfoItem icon={Headset} title="Sales & Fleet Advisory">
                  <p className="mt-1 max-w-[300px] text-[9px] leading-[1.6] text-[#777c73]">
                    Available for architecture design, fleet telemetry
                    integrations, and bespoke enterprise queries.
                  </p>
                </ContactInfoItem>
              </div>

              <a
                href="#contact-form"
                className="mt-3 inline-flex h-[31px] w-full items-center gap-3 bg-[#e6e99b] pr-3 text-[9px] font-semibold text-[#14291a] transition hover:bg-[#dce486]"
              >
                <span className="flex h-full w-[10px] shrink-0 items-center justify-center bg-[#092d1c]">
                  <span className="h-0 w-0 border-y-[7px] border-l-[8px] border-y-transparent border-l-[#e6e99b]" />
                </span>
                Request a platform demo
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN - CONTACT FORM */}
          <div
            id="contact-form"
            className="w-full min-w-0 rounded-[16px] bg-[#fbfbe9] p-6 sm:p-10"
          >
            <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-[14px] font-bold text-[#14291a]">
                  Tell Us How We Can Help
                </h3>

                <p className="mt-2 max-w-[390px] text-[9px] leading-[1.6] text-[#777c73]">
                  Share a few details below and our executive desk will get back
                  to you with tailored documentation and system credentials.
                </p>
              </div>

              <span className="rounded-full bg-[#f1f2d6] px-2 py-1 text-[8px] text-[#777c73]">
                ◷ Avg. reply: ~45 mins
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name and email */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1 block text-[8px] font-bold uppercase text-[#14291a]"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="e.g. Julian Vance"
                    className="h-[32px] w-full rounded-[2px] border border-[#eceee2] bg-white px-3 text-[10px] text-[#14291a] outline-none placeholder:text-[#b8bdb5] focus:border-[#9ba86a]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="workEmail"
                    className="mb-1 block text-[8px] font-bold uppercase text-[#14291a]"
                  >
                    Work Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="workEmail"
                    name="workEmail"
                    type="email"
                    required
                    placeholder="name@company.com"
                    className="h-[32px] w-full rounded-[2px] border border-[#eceee2] bg-white px-3 text-[10px] text-[#14291a] outline-none placeholder:text-[#b8bdb5] focus:border-[#9ba86a]"
                  />
                </div>
              </div>

              {/* Company and phone */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="company"
                    className="mb-1 block text-[8px] font-bold uppercase text-[#14291a]"
                  >
                    Company / Organization
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="e.g. Aurelius Mobility Group"
                    className="h-[32px] w-full rounded-[2px] border border-[#eceee2] bg-white px-3 text-[10px] text-[#14291a] outline-none placeholder:text-[#b8bdb5] focus:border-[#9ba86a]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1 block text-[8px] font-bold uppercase text-[#14291a]"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="h-[32px] w-full rounded-[2px] border border-[#eceee2] bg-white px-3 text-[10px] text-[#14291a] outline-none placeholder:text-[#b8bdb5] focus:border-[#9ba86a]"
                  />
                </div>
              </div>

              {/* Request type */}
              <div>
                <label
                  htmlFor="requestType"
                  className="mb-1 block text-[8px] font-bold uppercase text-[#14291a]"
                >
                  How Can We Assist You?
                </label>

                <select
                  id="requestType"
                  name="requestType"
                  defaultValue="demo"
                  className="h-[32px] w-full rounded-[2px] border border-[#eceee2] bg-[#f3f4d9] px-3 text-[10px] text-[#14291a] outline-none focus:border-[#9ba86a]"
                >
                  <option value="demo">Schedule an Enterprise Platform Demo</option>
                  <option value="fleet">Fleet Management Consultation</option>
                  <option value="integration">Integration Inquiry</option>
                  <option value="support">General Inquiry</option>
                </select>
              </div>

              {/* Requirements */}
              <div>
                <label
                  htmlFor="requirements"
                  className="mb-1 block text-[8px] font-bold uppercase text-[#14291a]"
                >
                  Operational Scope &amp; Requirements <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="requirements"
                  name="requirements"
                  required
                  rows={4}
                  placeholder="Outline fleet size, dispatch metro areas, current software bottlenecks, or target deployment timeline..."
                  className="min-h-[68px] w-full resize-y rounded-[2px] border border-[#eceee2] bg-[#f7f8e2] px-3 py-3 text-[10px] leading-[1.6] text-[#14291a] outline-none placeholder:text-[#b8bdb5] focus:border-[#9ba86a]"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex h-[41px] w-full items-center gap-3 rounded-[3px] bg-[#14591d] pr-3 text-[10px] font-semibold text-white transition hover:bg-[#0b4315]"
              >
                <span className="flex h-full w-[17px] shrink-0 items-center justify-center bg-[#092d1c]">
                  <span className="h-0 w-0 border-y-[9px] border-l-[10px] border-y-transparent border-l-[#e6e99b]" />
                </span>

                <span className="flex-1 text-center">Transmit Operational Request</span>
              </button>
            </form>

            {/* Privacy note */}
            <div className="mt-4 flex items-start gap-2 text-[8px] leading-[1.6] text-[#344334]">
              <LockKeyhole size={11} className="mt-[1px] shrink-0" />
              <p>
                Enterprise SLA &amp; Strict Privacy. Your fleet telemetry and
                contact details are fully encrypted.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}