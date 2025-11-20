"use client";

import React from "react";
import Image from "next/image.js";

const ReppooLogo = () => {
  return (
    <>
      <Image
        className="inline-flex"
        src="/reppoo-logo.png"
        alt="Reppoo logo"
        width="30"
        height="30"
      />
      <h3 className="font-manrope text-[24px] font-semibold">Reppoo</h3>
    </>
  );
};

export default ReppooLogo;
