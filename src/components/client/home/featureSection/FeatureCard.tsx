import React from "react";
import Image from "next/image";
import Link from "next/link";

export interface FeatureCardProps {
  id: string;
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
}

export default function FeatureCard({
  id,
  imageSrc,
  imageAlt,
  title,
  description,
}: FeatureCardProps) {
  return (
    <Link href={`/features/${id}`} className="group">
      <div className="flex flex-col bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-transform transform hover:scale-[1.01]">
        <div
          className="relative w-full bg-gray-50"
          style={{ paddingBottom: "56%" }}
        >
          <Image
            src={imageSrc || "/assets/placeholder.jpg"}
            alt={imageAlt || "feature image"}
            fill
            sizes="(max-width: 768px) 100vw, 40vw"
            className="object-cover"
          />
        </div>

        <div className="px-4 py-3">
          <h3 className="text-base font-semibold text-gray-900 mb-1">
            {title}
          </h3>
          <p className="text-sm text-gray-500 leading-snug">{description}</p>
        </div>
      </div>
    </Link>
  );
}
