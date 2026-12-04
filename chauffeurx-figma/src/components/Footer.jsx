import React from "react";
import { ArrowUpRight } from "lucide-react";

import logo from "../assets/logo.svg";
import footerImage from "../assets/footer.png";

const footerColumns = [
  {
    title: "PLATFORM",
    links: [
      { label: "Platform", href: "#platform" },
      { label: "Features", href: "#features" },
      { label: "How It Works", href: "#how-it-works" },
      {
        label: "Driver App",
        href: "#driver-app",
        badge: "IOS / ANDROID",
      },
      { label: "Solutions", href: "#solutions" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
      {
        label: "Request a Demo",
        href: "#demo",
        icon: true,
      },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { label: "Blog", href: "#blog" },
      { label: "FAQs", href: "#faqs" },
      { label: "Guides", href: "#guides" },
    ],
  },
  {
    title: "LEGAL",
    links: [
      { label: "Privacy Policy", href: "#privacy-policy" },
      { label: "Terms & Conditions", href: "#terms" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative min-h-[430px] w-full overflow-hidden bg-white">
      {/* Bottom map background */}
      <div className="absolute bottom-0 left-0 z-0 h-[55%] w-full">
        <img
          src={footerImage}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Footer content */}
      <div className="relative z-10 mx-auto grid max-w-[1166px] grid-cols-1 gap-10 px-6 pb-[220px] pt-7 sm:grid-cols-2 lg:grid-cols-[2.2fr_1fr_1fr_1fr_1.3fr] lg:gap-8 lg:px-0">
        {/* Logo */}
        <div className="flex items-start">
          <a href="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="ChauffeurX"
              className="h-[30px] w-[30px] shrink-0 object-contain"
            />

            <span className="text-[17px] font-extrabold tracking-[-0.8px] text-[#17451D]">
              CHAUFFEUR
              <span className="text-[#A2B92C]">X</span>
            </span>
          </a>
        </div>

        {/* Footer link columns */}
        {footerColumns.map((column) => (
          <div key={column.title}>
            <h3 className="mb-7 text-[10px] font-bold tracking-[1px] text-[#14291A]">
              {column.title}
            </h3>

            <ul className="space-y-5">
              {column.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex items-center gap-1 text-[11px] font-normal text-[#747B72] transition-colors duration-200 hover:text-[#79951F]"
                  >
                    <span>{link.label}</span>

                    {link.icon && (
                      <ArrowUpRight
                        size={11}
                        strokeWidth={1.5}
                        className="text-[#747B72]"
                      />
                    )}

                    {link.badge && (
                      <span className="ml-1 rounded-[2px] bg-[#E4EF91] px-1 py-[3px] text-[6px] font-bold leading-none text-[#243A16]">
                        {link.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
};

export default Footer;