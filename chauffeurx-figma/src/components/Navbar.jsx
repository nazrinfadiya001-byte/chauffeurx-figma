import React from "react";
import logo from "../assets/logo.svg"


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
      className={`flex h-[30px] shrink-0 items-center gap-[5px] border pr-[9px] text-[10px] font-medium text-black transition ${
        primary
          ? "w-[99px] border-[#d6df91] bg-[#e5eba5] hover:bg-[#d8e48d]"
          : "w-[84px] border-[#555555] bg-white hover:bg-gray-100"
      }`}
    >
      <span
        className="h-full w-[13px] shrink-0 bg-[#092d1c]"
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
    <header className="absolute left-1/2 top-[54px] z-50 w-[calc(100%-40px)] max-w-[1153px] -translate-x-1/2">

      <nav className="flex h-[41px] w-full items-center justify-between">

        {/* Logo */}
<a
  href="/"
  className="flex h-[41px] w-[171.086px] shrink-0 items-center"
>
  <img
    src="/logo.svg"
    alt="ChauffeurX"
    className="h-[41px] w-full object-contain object-left"
  />
</a>

        {/* Navigation Links */}
        <div className="flex items-center gap-[28px]">
          {navItems.map((item) => (
            <a
              key={item}
              href="#"
              className="whitespace-nowrap text-[11px] font-medium text-[#171717] hover:text-[#849f32] transition"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Right Buttons */}
        <div className="flex shrink-0 items-center gap-[8px]">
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