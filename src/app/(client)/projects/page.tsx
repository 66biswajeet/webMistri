import React from "react";
import Navbar from "../../../components/client/Navbar";
import ProjectCard from "../../../components/client/ProjectCard";
import { connectDB } from "../../../lib/mongodb";
import CmsSection from "../../../models/CmsSection";
import { Project } from "../../../models/Project";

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

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white px-6 sm:px-8 lg:px-12 pt-28 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* ── "Social Presence" pill badge ─────────────── */}
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center px-5 py-1.5 rounded-full border border-gray-300 text-sm font-medium text-gray-500 bg-white">
              Social Presence
            </span>
          </div>

          {/* ── Headline ─────────────────────────────────── */}
          <h1 className="text-center text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-12 md:mb-16">
            Turning Visions Into Digital Reality
          </h1>

          {/* ── All projects grid ────────────────────────── */}
          {projects.length === 0 ? (
            <p className="text-center text-gray-400 py-16">
              No projects found.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
              {projects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
