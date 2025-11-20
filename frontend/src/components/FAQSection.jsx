"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { strapiAPI } from "@/lib/strapi";
import { Plus, Minus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function FAQSection() {
  const sectionRef = useRef(null);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedIndex, setExpandedIndex] = useState(null);

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const data = await strapiAPI.fetchFAQs();
        setFaqs(Array.isArray(data) ? data : [data]);
      } catch (error) {
        console.error("Failed to fetch FAQs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFAQs();
  }, []);

  useEffect(() => {
    if (!loading && sectionRef.current) {
      const items = sectionRef.current.querySelectorAll(".faq-item");

      items.forEach((item, index) => {
        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            end: "top 60%",
            scrub: 1,
          },
          opacity: 0,
          y: 30,
          duration: 0.6,
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [loading]);

  const toggleExpanded = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="py-20 px-4 sm:px-6 lg:px-8 font-manrope"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 flex flex-col gap-5">
          <h2 className="text-5xl font-semibold text-[#23262F] leading-[120%]">
            Frequently Asked <br /> Questions
          </h2>
          <p className="text-xl  font-medium  text-[#777E90]">
            Get answers to common questions about our AI health
            <br /> assistant app
          </p>
        </div>

        <div>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="faq-item shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 last:border-b-0 border-b border-gray-200"
            >
              <button
                onClick={() => toggleExpanded(index)}
                className={`w-full px-6 py-4 flex items-center justify-between transition-colors duration-300 text-left group hover:bg-gray-100 ${
                  expandedIndex === index && "bg-gray-100"
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-900 transition-colors duration-300">
                  {faq.question}
                </h3>
                <span className="transition-all duration-300">
                  {expandedIndex === index ? <Minus /> : <Plus />}
                </span>
              </button>

              {expandedIndex === index && (
                <div className="px-6 py-4 bg-gray-100 border-t border-indigo-100 animation-fadeIn text-gray-700">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
