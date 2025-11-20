"use client";

import { useEffect, useRef, useState } from "react";
import { strapiAPI } from "@/lib/strapi";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AvatarWithContent from "@/components/ui/AvatarWithContent";

export default function TestimonialsSection() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const data = await strapiAPI.fetchTestimonials();
        setTestimonials(Array.isArray(data) ? data : [data]);
      } catch (error) {
        console.error("Failed to fetch testimonials:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  useEffect(() => {
    if (!loading && containerRef.current) {
      const container = containerRef.current;
      container.style.opacity = "1";
      container.style.transform = "translateY(0)";
    }
  }, [loading]);

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (!loading && containerRef.current) {
      const card = containerRef.current.querySelector(".testimonial-main-card");
      if (card) {
        card.classList.remove("opacity-0", "translate-x-5");
        card.classList.add("opacity-100", "translate-y-0");
      }
    }
  }, [currentIndex, loading]);

  if (loading) {
    return (
      <section className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  const current = testimonials[currentIndex];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-20 bg-[#F4F5F6] px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-16 font-manrope">
          <div className="flex flex-col gap-5 text-center">
            <h2 className="text-4xl sm:text-5xl font-semibold text-[#23262F] leading-[120%]">
              Our Users Feel the
              <br /> Transformation
            </h2>
            <p className="text-xl font-medium text-[#777E90]">
              Real Stories from People Empowered by Personalized <br /> Wellness
            </p>
          </div>

          <div ref={containerRef}>
            <div className="relative mx-auto">
              <div className=" flex flex-col gap-5">
                <div className="flex justify-center items-center gap-12.5 min-h-80">
                  <button
                    onClick={handlePrev}
                    className={`shrink-0 w-12 h-12 rounded-full group hover:bg-[#3772FF]  flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 ${
                      currentIndex + 1 !== 1
                        ? "bg-[#3772FF] text-white"
                        : "bg-gray-300 text-[#3772FF]"
                    }`}
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft
                      className={`group-hover:text-white ${
                        currentIndex + 1 !== 1
                          ? " text-white"
                          : " text-[#3772FF] "
                      }`}
                    />
                  </button>

                  <div
                    key={`testimonial-${currentIndex}`}
                    className="testimonial-main-card max-w-180 bg-white rounded-2xl shadow-lg p-8 sm:p-12 transition-all duration-500 opacity-0"
                  >
                    <p className="text-center text-lg sm:text-xl text-[#23262F] mb-8 font-medium leading-relaxed animate-fade-in-delay line-clamp-4">
                      {current.content}
                    </p>

                    <div className="flex justify-center items-center gap-5 animate-fade-in-delay-2">
                      <AvatarWithContent current={current} />
                    </div>
                  </div>

                  <button
                    onClick={handleNext}
                    className={`shrink-0 w-12 h-12 rounded-full group  hover:bg-[#3772FF]  flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 active:scale-95 ${
                      currentIndex + 1 !== testimonials.length
                        ? "bg-[#3772FF] text-white"
                        : "bg-gray-300 text-[#3772FF]"
                    }`}
                    aria-label="Next testimonial"
                  >
                    <ChevronRight
                      className={`group-hover:text-white ${
                        currentIndex + 1 !== testimonials.length
                          ? " text-white"
                          : " text-[#3772FF] "
                      }`}
                    />
                  </button>
                </div>

                {testimonials.length > 1 && (
                  <div className="flex justify-center items-center gap-4 flex-wrap animate-fade-in-delay-3">
                    {testimonials.slice(0, 3).map((testimonial, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`transition-all duration-300 cursor-pointer px-4 h-22.5 max-w-60 bg-white rounded-[20px] ${
                          index === currentIndex
                            ? "opacity-100"
                            : "hover:scale-105 opacity-60 hover:opacity-100"
                        }`}
                      >
                        <AvatarWithContent current={testimonial} />
                      </button>
                    ))}

                    {testimonials.length > 3 && (
                      <div className="text-center">
                        <p className="text-sm text-gray-600">
                          +{testimonials.length - 3} more
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
