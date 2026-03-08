"use client";

import React from "react";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-center h-20">
          {/* ══════════ LOGO ════════════════════════════════════ */}

          {/* ══════════ NAVIGATION LINKS ═══════════════════════ */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            <li>
              <Link
                href="/prebuilt"
                className="px-4 lg:px-5 py-2 text-[15px] lg:text-base font-medium text-gray-700 hover:text-black transition-colors"
              >
                Prebuilt
              </Link>
            </li>
            <li>
              <Link
                href="/customized"
                className="px-4 lg:px-5 py-2 text-[15px] lg:text-base font-medium text-gray-700 hover:text-black transition-colors"
              >
                Customized
              </Link>
            </li>
            <li>
              <Link href="/" className="flex items-center gap-2">
                <div className="flex items-center">
                  {/* Logo Icon */}
                  <svg
                    viewBox="0 0 40 40"
                    className="w-8 h-8 md:w-9 md:h-9"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M35 5L20 35L5 25L20 5L35 15V5Z"
                      fill="black"
                      stroke="black"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {/* Logo Text */}
                  <span className="ml-2 text-xl md:text-2xl font-bold text-black tracking-tight">
                    webMistri
                  </span>
                </div>
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="px-4 lg:px-5 py-2 text-[15px] lg:text-base font-medium text-gray-700 hover:text-black transition-colors"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="px-4 lg:px-5 py-2 text-[15px] lg:text-base font-medium text-gray-700 hover:text-black transition-colors"
              >
                Contact Us
              </Link>
            </li>
          </ul>

          {/* ══════════ MOBILE MENU BUTTON ═════════════════════ */}
          <button className="md:hidden p-2 text-gray-700 hover:text-black">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
