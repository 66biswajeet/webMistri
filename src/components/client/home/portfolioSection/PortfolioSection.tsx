import React from "react";
import Link from "next/link";
import ProjectCard from "../../ProjectCard";
import { connectDB } from "../../../../lib/mongodb";
import CmsSection from "../../../../models/CmsSection";
import { Project } from "../../../../models/Project";

async function getProjects(): Promise<Project[]> {
  try {
    await connectDB();
    const doc = (await CmsSection.findOne({ section: "projects" }).lean()) as {
      data?: { items?: Project[] };
    } | null;
    return doc?.data?.items ?? [];
  } catch {
    return [];
  }
}

export default async function PortfolioSection() {
  const projects = await getProjects();
  const preview = projects.slice(0, 6);

  return (
    <section className="bg-white py-16 md:py-24 px-6 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        {/* ── "Social Presence" pill badge ───────────────── */}
        <div className="flex justify-center mb-5">
          <span className="inline-flex items-center px-5 py-1.5 rounded-full border border-gray-300 text-sm font-medium text-gray-500 bg-white">
            Social Presence
          </span>
        </div>

        {/* ── Headline ──────────────────────────────────── */}
        <h2 className="text-center text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-12 md:mb-16">
          Turning Visions Into Digital Reality
        </h2>

        {/* ── 3-column card grid ────────────────────────── */}
        {preview.length === 0 ? (
          <p className="text-center text-gray-400 py-12">No projects yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 mb-12 md:mb-16">
            {preview.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        )}

        {/* ── "View All" button ─────────────────────────── */}
        <div className="flex justify-center">
          <Link
            href="/projects"
            className="inline-flex items-center px-8 py-3 rounded-full border-2 border-gray-900 text-gray-900 text-base font-semibold hover:bg-gray-900 hover:text-white transition-colors"
          >
            View All
          </Link>
        </div>
      </div>
    </section>
  );
}
