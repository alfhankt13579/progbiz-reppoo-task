"use client";

import { useEffect, useRef, useState } from "react";
import { strapiAPI } from "@/lib/strapi";
import Image from "next/image.js";

export default function FeaturesSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAbout = async () => {
      try {
        const data = await strapiAPI.fetchAbout();
        setAbout(Array.isArray(data) ? data[0] : data);
      } catch (error) {
        console.error("Failed to fetch about:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAbout();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </section>
    );
  }

  if (!about) {
    return null;
  }

  const tasks = [
    {
      title: "Loom UI Design system",
      time: "1:20:35",
    },
    {
      title: "Loom UI / UX Designer",
      time: "1:45:35",
    },
  ];

  const clients = [
    { title: "client-1", logo: "/client-1.png" },
    { title: "client-2", logo: "/client-2.png" },
    { title: "client-3", logo: "/client-3.png" },
    { title: "client-4", logo: "/client-4.png" },
    { title: "client-5", logo: "/client-5.png" },
  ];

  return (
    <div>
      <div className="flex px-20 justify-start items-center overflow-hidden min-h-44 gap-22.5">
        {clients.map((client) => (
          <img
            key={client.title}
            src={client.logo}
            alt={client.title}
            className="max-h-10 w-max"
          />
        ))}
      </div>
      <section
        ref={sectionRef}
        id="features"
        className="py-20 px-5 sm:px-10 font-manrope"
      >
        <div className="max-w-7xl mx-auto">
          <div
            ref={contentRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          >
            <div>
              <div className="flex flex-col gap-6">
                <h2 className="text-4xl sm:text-5xl font-semibold text-gray-900 leading-[120%]">
                  {about.title}
                </h2>

                <div>
                  {about.subtitle && (
                    <p className="text-lg leading-relaxed font-medium text-gray-700">
                      {about.subtitle}
                    </p>
                  )}

                  {about.description && (
                    <div
                      className="text-lg text-gray-600 leading-relaxed max-w-[430px]"
                      dangerouslySetInnerHTML={{ __html: about.description }}
                    />
                  )}
                </div>
              </div>

              <button className="rounded-[96px] min-h-[156px] min-w-14 inline-flex items-center text-lg font-semibold text-gray-900 transition-colors duration-300 group">
                Read More
              </button>
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative w-full bg-[#F4F5F6] p-10 rounded-[20px]">
                <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 max-w-[460px] mx-auto">
                  <div className="flex border-b border-gray-100 px-6 py-4 ">
                    <button className="flex items-center gap-2 text-gray-900 font-medium  text-lg">
                      <img src="/stopwatch.png" alt="stopwatch" />
                      Time Tracker
                    </button>
                    <button className="flex items-center gap-1 text-gray-500 font-semibold text-sm ml-auto">
                      <img src="/clock.png" alt="clock" />
                      History
                    </button>
                  </div>

                  <div className="px-5">
                    <div className="p-5 bg-[#F1F3F5] rounded-3xl">
                      <div className="text-sm text-gray-600 font-medium">
                        Design System
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-[52px] font-bold">
                          <span className="text-gray-900">10:34:</span>
                          <span className="text-[#2075FF]">00</span>
                        </div>
                        <button className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2075FF] text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                          <svg
                            className="w-8 h-8"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    <div className="pt-2.5 pb-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-4">
                        Previous Tasks
                      </h3>

                      <div className="flex flex-col items-start justify-between gap-2 rounded-lg transition-colors duration-300">
                        {tasks.map((task, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 w-full hover:bg-gray-50"
                          >
                            <div className="rounded-full flex bg-[#F1F3F5] min-w-10 min-h-10">
                              <Image
                                className="inline-flex  m-auto"
                                src="/reppoo-logo.png"
                                alt="Reppoo logo"
                                width="23"
                                height="23"
                              />
                            </div>

                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {task.title}
                              </p>
                              <p className="text-xs text-gray-600">
                                {task.time}
                              </p>
                            </div>
                            <button className="text-gray-400 hover:text-gray-600 ml-auto">
                              <Image
                                className="inline-flex"
                                src="/dots-vertical.png"
                                alt="More options"
                                width="23"
                                height="23"
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
