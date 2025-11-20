"use client";

import Link from "next/link.js";
import ReppooLogo from "@/components/ui/ReppooLogo.jsx";

export default function Navbar() {
  return (
    <header className="text-[#0C0C13]">
      <nav className="max-w-6xl mx-auto px-2">
        <div className="grid grid-cols-2 place-content-center h-24">
          <div className="col-span-1 place-self-start my-auto ">
            <Link className="flex items-center gap-2" href="/">
              <ReppooLogo />
            </Link>
          </div>

          <div className="col-span-1 font-manrope my-auto place-self-end">
            <button className="text-2xl font-bold text-[18px]">
              Admin Login
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
