export default function CustomerStories() {
  return (
    <section className="mx-auto min-h-[771px] w-full max-w-[1152px] bg-[#fffef2] px-6 py-12 font-['Inter',sans-serif] text-[#102719]">
      {/* Heading */}
      <div className="mb-8 text-center">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#246b35]">
          • Customer Stories
        </p>

        <h2 className="text-[44px] font-bold leading-[1] tracking-[-0.03em]">
          <span className="text-[#246b35]">Trusted by</span>
          <br />
          Transportation Teams
        </h2>

        <p className="mt-4 text-[12px] font-normal text-[#697267]">
          See how modern transportation businesses use ChauffeurX to simplify
          operations and deliver better journeys.
        </p>
      </div>

      {/* Stories */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr]">
        {/* Featured story */}
        <article className="flex min-h-[560px] flex-col justify-start border border-[#477c4b] bg-[#062613] p-10 text-white">
          {/* Rating and status */}
          <div>
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-[#d5e75a]">★★★★★</span>
                <span className="text-[10px] uppercase tracking-[0.08em] text-[#d5e75a]">
                  5.0 Operational Excellence
                </span>
              </div>

              <span className="rounded-full bg-[#17482a] px-3 py-1 text-[9px] uppercase tracking-wide text-[#d8e9d5]">
                ● Active Fleet Sync
              </span>
            </div>

            {/* Quote */}
            <p className="text-[22px] font-medium leading-[1.65] tracking-[-0.02em]">
              “ChauffeurX has transformed the way we manage our daily
              transportation operations, giving our team better visibility and
              control across every trip.”
            </p>
          </div>

          {/* Stats and author */}
          <div className="mt-18">
            {/* Stats background box */}
            <div className="grid grid-cols-3 gap-4 rounded-[4px] bg-[#183d27] px-4 py-4">
              <div>
                <p className="text-[26px] font-bold">99.8%</p>
                <p className="mt-1 text-[10px] text-white/70">
                  On-time departure rate
                </p>
              </div>

              <div>
                <p className="text-[26px] font-bold text-[#d5e75a]">-34%</p>
                <p className="mt-1 text-[10px] text-white/70">
                  Decreased routing miles
                </p>
              </div>

              <div>
                <p className="text-[26px] font-bold">120+</p>
                <p className="mt-1 text-[10px] text-white/70">
                  Executive sedans deployed
                </p>
              </div>
            </div>

            {/* Author */}
            <div className="mt-6 flex items-center gap-3 border-t border-white/20 pt-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#d7dfc7] text-sm font-bold text-[#183b24]">
                JM
              </div>

              <div>
                <p className="text-[12px] font-semibold">
                  Julian Moreau <span className="text-[#a7d94e]">◉</span>
                </p>
                <p className="mt-1 text-[10px] text-white/70">
                  Operations Manager · Luminar Executive Mobility (Zurich /
                  Geneva)
                </p>
              </div>
            </div>
          </div>
        </article>

        {/* Right-side stories */}
        <div className="flex flex-col gap-8">
          <article className="flex-1 bg-[#f7f7e3] p-8">
            <div className="mb-4 text-[14px] tracking-[0.12em] text-[#8c9c35]">
              ★★★★★
            </div>

            <p className="text-[16px] font-medium leading-[1.5]">
              “Managing bookings, drivers and vehicles has become much simpler
              with ChauffeurX.”
            </p>

            <div className="mt-6 flex items-center gap-3 bg-[#fffef6] p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d8dfcf] text-[11px] font-bold">
                ER
              </div>

              <div>
                <p className="text-[11px] font-semibold">Elena Rostova</p>
                <p className="mt-1 text-[9px] text-[#626b5e]">
                  Fleet Manager · Apex Chauffeur Network (London)
                </p>
              </div>
            </div>
          </article>

          <article className="flex-1 bg-[#f7f7e3] p-8">
            <div className="mb-4 text-[14px] tracking-[0.12em] text-[#8c9c35]">
              ★★★★★
            </div>

            <p className="text-[16px] font-medium leading-[1.5]">
              “Our dispatch team can coordinate trips faster while keeping
              drivers informed.”
            </p>

            <div className="mt-6 flex items-center gap-3 bg-[#fffef6] p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d8dfcf] text-[11px] font-bold">
                HL
              </div>

              <div>
                <p className="text-[11px] font-semibold">Henrik Lindqvist</p>
                <p className="mt-1 text-[9px] text-[#626b5e]">
                  Operations Director · Nordic Prestige Fleet (Stockholm)
                </p>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}