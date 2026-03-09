"use client";

import React from "react";
import Image from "next/image";

// ─── Avatar images for trust indicator ─────────────────────────────────────
const AVATAR_IMAGES = [
  "https://i.pravatar.cc/150?img=33",
  "https://i.pravatar.cc/150?img=47",
  "https://i.pravatar.cc/150?img=26",
];

// ─── Main Hero Component ───────────────────────────────────────────────────
export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* ══════════ NAVBAR ══════════════════════════════════════ */}

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8 md:py-12 lg:py-20 pt-14 md:pt-8">
        {/* ══════════ HERO IMAGE (MOBILE) ════════════════════════ */}
        <div className="flex justify-center mb-8 md:mb-12 lg:mb-14 md:hidden">
          <div className="relative w-full max-w-md h-[70vh]">
            <div className="relative w-full h-full rounded-xl overflow-hidden">
              <Image
                src="/assets/phoneMistri3.jpg"
                alt="WebMistri on mobile"
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>

        {/* ══════════ HERO IMAGE (DESKTOP/TABLET) ════════════════ */}
        <div className="hidden md:flex justify-center mb-8 md:mb-12 lg:mb-14">
          <div className="relative w-full max-w-4xl lg:max-w-4xl xl:max-w-5xl">
            <div
              className="relative w-full rounded-xl overflow-hidden"
              style={{ paddingBottom: "66.6667%" }}
            >
              <Image
                src="/assets/mistriWeb.jpg"
                alt="Build your Startup with WebMistri"
                fill
                sizes="(max-width: 1024px) 90vw, 1200px"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>

        {/* ══════════ HEADLINE ════════════════════════════════════
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-gray-900 leading-tight tracking-tight">
            Take your Business online
            <br />
            <span className="block mt-1 md:mt-2">with WebMistri</span>
          </h1>
        </div> */}

        {/* ══════════ CTA BUTTONS ═════════════════════════════════ */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5 mb-10 md:mb-14 lg:mb-16">
          {/* Primary Button - Let's Explore */}
          <button className="w-full sm:w-auto px-8 md:px-10 py-3.5 md:py-4 bg-black text-white text-base md:text-lg font-semibold rounded-full hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl">
            Let's Explore
          </button>

          {/* Secondary Button - Contact Us */}
          <button className="w-full sm:w-auto px-8 md:px-10 py-3.5 md:py-4 bg-white text-gray-900 text-base md:text-lg font-semibold rounded-full border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50 transition-all">
            Contact Us
          </button>
        </div>

        {/* ══════════ TRUST INDICATOR ═════════════════════════════ */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Avatar Group */}
          <div className="flex -space-x-3">
            {AVATAR_IMAGES.map((src, idx) => (
              <div
                key={idx}
                className="relative w-12 h-12 md:w-14 md:h-14 rounded-full border-4 border-white overflow-hidden shadow-md"
              >
                <Image
                  src={src}
                  alt={`User ${idx + 1}`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Trust Text */}
          <p className="text-base md:text-lg text-gray-700 font-medium">
            Trusted by <span className="text-blue-600 font-bold">1.3L+</span>{" "}
            Audience
          </p>
        </div>
      </div>
    </section>
  );
}
