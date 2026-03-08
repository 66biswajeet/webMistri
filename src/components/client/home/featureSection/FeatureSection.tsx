"use client";

import React, { useEffect, useState } from "react";
import FeatureCard from "./FeatureCard";

type Feature = {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
};

export default function FeatureSection() {
  const [features, setFeatures] = useState<Feature[]>([]);

  useEffect(() => {
    let mounted = true;
    fetch("/api/features")
      .then((r) => r.json())
      .then((data) => {
        if (mounted && Array.isArray(data)) setFeatures(data);
      })
      .catch(() => {
        // ignore errors
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <section className="bg-white py-16 md:py-24 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* ── "Features" pill badge ──────────────────────── */}
        <div className="flex justify-center mb-5">
          <span className="inline-flex items-center px-5 py-1.5 rounded-full border border-gray-300 text-sm font-medium text-gray-500 bg-white">
            Features
          </span>
        </div>

        {/* ── Headline ──────────────────────────────────── */}
        <h2 className="text-center text-3xl sm:text-5xl md:text-[3.25rem] font-bold text-gray-900 leading-tight mb-12 md:mb-16 max-w-3xl mx-auto">
          Know What We Offer with our
          <span className="block">Flexible Options</span>
        </h2>

        {/* ── Cards grid ────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 justify-center">
          {features.map((feature) => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
