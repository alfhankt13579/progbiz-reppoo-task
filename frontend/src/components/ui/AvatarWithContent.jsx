"use client";

import React from "react";
import Image from "next/image.js";

const AvatarWithContent = ({ current, sliceContent }) => {
  return (
    <div className="flex gap-5">
      {current.avatar ? (
        <Image
          src={strapiAPI.getImageUrl(current.avatar)}
          alt={current.name}
          width={14}
          height={14}
          className="rounded-full object-cover mb-4 border-4 border-indigo-100 transition-transform duration-300 hover:scale-110"
        />
      ) : (
        <div className="min-w-14 h-14 rounded-full bg-[#FFBC99]" />
      )}
      <div>
        <h3 className="font-semibold text-gray-900 text-lg line-clamp-1">{current.name}</h3>
        {current.position && (
          <p className="text-sm text-gray-600 line-clamp-1">
            {current.position}
            {current.company && ` • ${current.company}`}
          </p>
        )}
      </div>
    </div>
  );
};

export default AvatarWithContent;
