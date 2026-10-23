import React from "react";

/**
 * Buzzworthy Studio signature hexagonal geometric background mesh.
 * Recreates the subtle line-art wireframe pattern seen across the reference website.
 */
export default function BuzzworthyBackgroundPattern() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none opacity-[0.065]"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="buzzworthy-hex-grid"
            width="56"
            height="96.99"
            patternUnits="userSpaceOnUse"
          >
            {/* Seamless isometric hexagon wireframe tiles */}
            <path
              d="M28 0 L56 16.165 L56 48.497 L28 64.662 L0 48.497 L0 16.165 Z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.85"
            />
            <path
              d="M28 64.662 L56 80.827 L56 113.16 L28 129.324 L0 113.16 L0 80.827 Z"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.85"
            />
            <circle cx="28" cy="16.165" r="1.5" fill="#ffffff" opacity="0.6" />
            <circle cx="28" cy="80.827" r="1.5" fill="#ffffff" opacity="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#buzzworthy-hex-grid)" />
      </svg>
    </div>
  );
}
