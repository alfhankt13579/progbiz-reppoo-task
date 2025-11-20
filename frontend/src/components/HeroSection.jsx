"use client";

import { useEffect, useRef, useState } from "react";
import { strapiAPI } from "@/lib/strapi";
import LoginModal from "./LoginModal";
import AppDownload from "@/components/ui/AppDownload.jsx";

export default function HeroSection() {
  const sectionRef = useRef(null);
  const [hero, setHero] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const fetchHero = async () => {
      try {
        const data = await strapiAPI.fetchHero();
        setHero(Array.isArray(data) ? data[0] : data);
      } catch (error) {
        console.error("Failed to fetch hero:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHero();
  }, []);

  if (loading) {
    return (
      <section className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </section>
    );
  }

  if (!hero) {
    return null;
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="min-h-screen bg-[#F9F9F9] flex items-center justify-center px-6 lg:px-17.5 py-20"
    >
      <div className="max-w-7xl mx-auto w-full font-manrope">
        <div className="flex flex-col items-center">
          <div className="relative w-full flex items-end justify-center gap-4">
            <div className="absolute inset-0 mx-6 -my-6 bg-linear-to-b from-transparent via-transparent  to-white z-15" />
            <div className="hidden scale-[175%] mix-blend-multiply sm:flex pb-10 pe-10 w-64 bg-white rounded-2xl transform hover:rotate-0 transition-transform duration-300">
              <img src="/hero-card-1.png" alt="hero-card-1" />
            </div>

            <div className="relative z-10 w-48 sm:w-130 flex justify-center">
              <img src="/iphone.png" alt="iphone" />
            </div>

            <div className="hidden scale-[175%] mix-blend-multiply sm:flex pb-10 ps-10 w-64 bg-white rounded-2xl transform hover:rotate-0 transition-transform duration-300">
              <img src="/hero-card-2.png" alt="hero-card-2" />
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mt-12">
            <div className="flex flex-col gap-5">
              <div className="text-gray-900 font-semibold flex items-center justify-center gap-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-linear-to-br from-orange-400 to-orange-600 border-2 border-white flex items-center justify-center text-white text-sm font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>

                <div className="inline-flex items-center text-base gap-2">
                  <span className="text-2xl font-bold">59,182</span> Happy Users
                </div>
              </div>

              <div className="text-center max-w-3xl mx-auto flex flex-col gap-5">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-gray-900">
                  {hero.title}
                </h1>

                {hero.description && (
                  <div
                    className="text-lg text-gray-600 leading-relaxed max-w-[525px]"
                    dangerouslySetInnerHTML={{ __html: hero.description }}
                  />
                )}

                <AppDownload />
              </div>
            </div>
          </div>
        </div>
      </div>

      <LoginModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
