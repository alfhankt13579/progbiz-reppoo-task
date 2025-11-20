"use client";

import ReppooLogo from "@/components/ui/ReppooLogo.jsx";
import Image from "next/image.js";

export default function Footer() {
  const socialLinks = [
    { icon: "/facebook.png", label: "Facebook" },
    { icon: "/x.png", label: "Twitter" },
    { icon: "/instagram.png", label: "Instagram" },
    { icon: "/linkedin.png", label: "LinkedIn" },
  ];

  return (
    <footer className="text-[#0C0C13] pt-20 pb-10 px-10 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 font-manrope">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <ReppooLogo />
              </div>
              <p className="text-[#1F221E] text-sm leading-relaxed mb-6">
                innovative health assistant app that leverages artificial
                <br />
                intelligence to provide personalized wellness recommendations.
              </p>

              <p className="text-[#1F221E] text-sm leading-relaxed mb-6">
                hello@reppoo.com
              </p>
            </div>

            <div>
              <h4 className="text-base font-bold mb-6 text-[#1F221E]">
                Company
              </h4>
              <ul className="space-y-3 text-[#696B68] text-base">
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    Early Access
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    404
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-bold mb-6 text-[#1F221E]">App</h4>
              <ul className="space-y-3 text-[#696B68] text-base">
                <li>
                  <a
                    href="#features"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    Download for IOS
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    Download for Android
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-base font-bold mb-6 text-[#1F221E]">
                Legal Pages
              </h4>
              <ul className="space-y-3 text-[#696B68] text-base">
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-indigo-400 transition-colors"
                  >
                    Terms & Conditions
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <hr className="bg-[#696B68]/40 border-none h-px " />

        <div className="pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-black text-base">© Copyright Reppoo</p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-12 h-12 rounded-full border border-gray-400 flex items-center justify-center transition-colors duration-300"
                  title={social.label}
                >
                  <Image
                    src={social.icon}
                    alt={social.label}
                    width="24"
                    height="24"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
