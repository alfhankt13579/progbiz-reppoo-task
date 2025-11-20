import React from "react";

import Image from "next/image.js";

const downloadLinks = [
  {
    icon: "/apple-app-store.png",
    label: "Apple",
    width: "26",
    height: "26",
  },
  {
    icon: "/google-play-store.png",
    label: "Google",
    width: "23",
    height: "23",
  },
];

const AppDownload = () => {
  return (
    <div className="flex flex-row flex-wrap gap-4 justify-center items-center font-bold">
      {downloadLinks.map((download) => (
        <button
          key={download.label}
          href="#"
          className="w-47.5 h-14 bg-white rounded-full border border-gray-200 inline-flex gap-2.5 items-center justify-center transition-colors duration-300"
          title={download.label}
        >
          <Image
            src={download.icon}
            alt={download.label}
            width={download.width}
            height={download.height}
          />
          <span> Download</span>
        </button>
      ))}
    </div>
  );
};

export default AppDownload;
