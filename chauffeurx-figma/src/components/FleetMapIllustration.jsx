import React from "react";

export default function FleetMapIllustration() {
  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-[#f7faf6] p-3 sm:p-5">
      <svg
        viewBox="0 0 640 520"
        className="h-auto w-full select-none"
        fill="none"
        xmlns="map 15.png"
      >
        <defs>
          <radialGradient id="softGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d9e89c" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
          <filter id="cardShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow
              dx="0"
              dy="6"
              stdDeviation="6"
              floodColor="#183622"
              floodOpacity="0.08"
            />
          </filter>
        </defs>

        {/* Soft Background */}
        <rect width="640" height="520" rx="16" fill="#f9fbf8" />
        <circle cx="340" cy="250" r="240" fill="url(#softGlow)" />

        {/* City Blocks */}
        <g fill="#eef2ed" stroke="#e2e8e0" strokeWidth="1.5">
          <rect x="45" y="55" width="120" height="90" rx="10" />
          <rect x="195" y="45" width="135" height="75" rx="10" />
          <rect x="360" y="60" width="110" height="85" rx="10" />
          <rect x="70" y="180" width="105" height="110" rx="10" />
          <rect x="205" y="155" width="120" height="95" rx="10" />
          <rect x="355" y="175" width="130" height="100" rx="10" />
          <rect x="90" y="325" width="130" height="110" rx="10" />
          <rect x="250" y="295" width="115" height="95" rx="10" />
          <rect x="400" y="310" width="145" height="115" rx="10" />
        </g>

        {/* River */}
        <path
          d="M460 0 C475 110, 540 160, 640 210 L640 275 C525 225, 435 160, 410 0 Z"
          fill="#d9efe6"
        />

        {/* Roads */}
        <g stroke="#ffffff" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round">
          <path d="M0 160 L640 130" />
          <path d="M0 310 L640 340" />
          <path d="M180 0 L235 520" />
          <path d="M345 0 L385 520" />
        </g>

        {/* Active Routes */}
        <g stroke="#8fb339" strokeWidth="2.5" strokeDasharray="5 5" strokeLinecap="round">
          <path d="M110 115 Q 210 70, 395 105" />
          <path d="M110 115 Q 175 230, 130 375" />
          <path d="M130 375 Q 260 410, 365 240" />
          <path d="M365 240 Q 470 185, 555 185" />
          <path d="M365 240 Q 445 340, 470 385" />
        </g>

        {/* Route Nodes */}
        <g fill="#ffffff" stroke="#8fb339" strokeWidth="3">
          <circle cx="245" cy="92" r="6" />
          <circle cx="152" cy="245" r="6" />
          <circle cx="365" cy="240" r="7" />
          <circle cx="470" cy="385" r="6" />
        </g>

        {/* Green Location Pins */}
        <g transform="translate(95, 75)" filter="url(#cardShadow)">
          <circle cx="15" cy="15" r="22" fill="#b7d64c" fillOpacity="0.25" />
          <path
            d="M15 2C8.9 2 4 6.9 4 13C4 21.3 15 32 15 32C15 32 26 21.3 26 13C26 6.9 21.1 2 15 2Z"
            fill="#4d7c1b"
          />
          <circle cx="15" cy="13" r="4.5" fill="#ffffff" />
        </g>

        <g transform="translate(540, 145)" filter="url(#cardShadow)">
          <circle cx="15" cy="15" r="22" fill="#b7d64c" fillOpacity="0.25" />
          <path
            d="M15 2C8.9 2 4 6.9 4 13C4 21.3 15 32 15 32C15 32 26 21.3 26 13C26 6.9 21.1 2 15 2Z"
            fill="#4d7c1b"
          />
          <circle cx="15" cy="13" r="4.5" fill="#ffffff" />
        </g>

        <g transform="translate(455, 345)" filter="url(#cardShadow)">
          <circle cx="15" cy="15" r="22" fill="#b7d64c" fillOpacity="0.25" />
          <path
            d="M15 2C8.9 2 4 6.9 4 13C4 21.3 15 32 15 32C15 32 26 21.3 26 13C26 6.9 21.1 2 15 2Z"
            fill="#4d7c1b"
          />
          <circle cx="15" cy="13" r="4.5" fill="#ffffff" />
        </g>

        {/* Fleet Vehicle Pills */}
        {[
          { x: 380, y: 92, rot: 12 },
          { x: 115, y: 362, rot: -65 },
          { x: 350, y: 225, rot: -35 },
          { x: 515, y: 315, rot: 25 },
        ].map((car, idx) => (
          <g
            key={idx}
            transform={`translate(${car.x}, ${car.y}) rotate(${car.rot})`}
            filter="url(#cardShadow)"
          >
            <rect x="-18" y="-10" width="36" height="20" rx="10" fill="#132619" />
            <rect x="-11" y="-6" width="22" height="12" rx="5" fill="#284230" />
            <circle cx="12" cy="-5" r="2" fill="#e6f07a" />
            <circle cx="12" cy="5" r="2" fill="#e6f07a" />
          </g>
        ))}

        {/* Small Trees */}
        <g fill="#7fb041">
          <circle cx="78" cy="132" r="5" />
          <circle cx="92" cy="138" r="4" />
          <circle cx="290" cy="185" r="5" />
          <circle cx="430" cy="115" r="5" />
          <circle cx="185" cy="405" r="5" />
          <circle cx="425" cy="395" r="5" />
        </g>
      </svg>
    </div>
  );
}