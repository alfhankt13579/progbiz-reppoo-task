"use client";

import AppDownload from "@/components/ui/AppDownload.jsx";

export default function DownloadSection() {
  return (
    <>
      <section
        id="download"
        className="py-10 sm:py-50 px-12.5 sm:px-6 lg:px-8 "
      >
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col gap-4 font-manrope">
            <div className="font-medium flex flex-col gap-4 items-center text-center">
              <p className="text-base text-[#23262F] uppercase tracking-wide">
                Special Launch Offer
              </p>

              <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-5">
                  <h2 className="text-4xl sm:text-[64px] text-[#23262F] leading-[110%]">
                    Your journey to better
                    <br />
                    health starts now
                  </h2>
                  <p className="text-lg text-[#777E90] mx-auto">
                    Get 50% off your first 3 months when you start your trial
                    today!
                  </p>
                </div>

                <AppDownload />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
