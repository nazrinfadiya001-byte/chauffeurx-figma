import React from "react";
import logo from "../assets/logo.svg"; // അല്ലെങ്കിൽ logo.png

const navItems = [
  "Platform",
  "Features",
  "How It Works",
  "Solutions",
  "Resources",
];

function NavButton({ children, primary = false }) {
  return (
    <button
      type="button"
      className={`flex h-[32px] shrink-0 items-center gap-[6px] border pr-[12px] text-[11px] font-medium text-black transition cursor-pointer ${
        primary
          ? "min-w-[110px] border-[#d6df91] bg-[#e5eba5] hover:bg-[#d8e48d]"
          : "min-w-[85px] border-[#555555] bg-white hover:bg-gray-100"
      }`}
    >
      <span
        className="h-full w-[14px] shrink-0 bg-[#092d1c]"
        style={{
          clipPath: "polygon(0 0, 100% 50%, 0 100%)",
        }}
      />
      <span className="whitespace-nowrap">{children}</span>
    </button>
  );
}

export default function Navbar() {
  return (
    <header className="absolute left-1/2 top-[40px] z-50 w-[calc(100%-40px)] max-w-[1153px] -translate-x-1/2">
      <nav className="flex h-[45px] w-full items-center justify-between">
        
        {/* Logo + Brand Text */}
        <a
          href="/"
          className="flex h-[42px] shrink-0 items-center gap-[8px]"
        >
          <img
            src={logo}
            alt="ChauffeurX Logo"
            className="h-full w-auto object-contain"
          />
          <span className="text-[20px] font-extrabold tracking-tight text-[#0d3b1e] leading-none">
            CHAUFFEUR<span className="text-[#9cb32d]">X</span>
          </span>
        </a>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-[32px]">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="whitespace-nowrap text-[12px] font-medium text-[#171717] hover:text-[#849f32] transition"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="flex shrink-0 items-center gap-[10px]">
          <NavButton primary>
            Request a Demo
          </NavButton>

          <NavButton>
            Login
          </NavButton>
        </div>

      </nav>
    </header>
  );
}