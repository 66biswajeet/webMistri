import React from "react";
import Link from "next/link";
import { Project } from "../../models/Project";

export default function ProjectCard({
  id,
  thumbnail,
  title,
  description,
  techStack,
  liveUrl,
}: Project) {
  return (
    <article className="flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      {/* Thumbnail */}
      <div
        className="relative w-full bg-gray-100"
        style={{ paddingBottom: "66%" }}
      >
        {thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnail}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-sm">
            No image
          </div>
        )}
      </div>

      {/* Text */}
      <div className="px-5 py-5 flex flex-col flex-1">
        <h3 className="text-lg font-bold text-gray-900 mb-1.5">{title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-3">
          {description}
        </p>

        {/* Tech Stack */}
        {techStack && techStack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-full bg-lime-100 text-xs font-semibold text-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3 mt-auto pt-2">
          {/* <Link
            href={`/projects/${id}`}
            className="text-xs font-semibold text-gray-900 hover:underline"
          >
            View Details →
          </Link> */}
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-lime-600 hover:underline"
            >
              Checkout website ↗
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
