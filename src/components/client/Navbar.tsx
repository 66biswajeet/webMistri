"use client";

import React from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Mobile header: centered logo, hamburger on right */}
        <div className="flex items-center justify-between h-16 md:hidden relative">
          <div className="w-8" />

          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 flex items-center"
          >
            <svg
              viewBox="0 0 40 40"
              className="w-7 h-7"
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
            <span className="ml-2 text-lg font-bold text-black tracking-tight">
              webMistri
            </span>
          </Link>

          <button
            className="ml-auto p-2 text-gray-700 hover:text-black"
            aria-label="Toggle navigation menu"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center justify-center h-20">
          <ul className="flex items-center gap-1 lg:gap-2">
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
        </div>

        {/* Mobile dropdown menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <ul className="flex flex-col gap-1 pt-2">
              <li>
                <Link
                  href="/prebuilt"
                  className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-black"
                  onClick={closeMenu}
                >
                  Prebuilt
                </Link>
              </li>
              <li>
                <Link
                  href="/customized"
                  className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-black"
                  onClick={closeMenu}
                >
                  Customized
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-black"
                  onClick={closeMenu}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="block px-2 py-2 text-sm font-medium text-gray-700 hover:text-black"
                  onClick={closeMenu}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}
