import React from "react";
import Link from "next/link";
import Navbar from "../../../../components/client/Navbar";
import { connectDB } from "../../../../lib/mongodb";
import CmsSection from "../../../../models/CmsSection";
import { Project } from "../../../../models/Project";

async function getProject(id: string): Promise<Project | null> {
  try {
    await connectDB();
    const doc = (await CmsSection.findOne({ section: "projects" }).lean()) as {
      data?: { items?: Project[] };
    } | null;
    const items: Project[] = doc?.data?.items ?? [];
    return items.find((p) => p.id === id) ?? null;
  } catch {
    return null;
  }
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <p className="text-gray-500 text-lg">Project not found.</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white px-6 sm:px-8 lg:px-12 pt-28 pb-16">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8 transition-colors"
          >
            ← Back to Projects
          </Link>

          {/* Thumbnail */}
          {project.thumbnail && (
            <div
              className="relative w-full rounded-2xl overflow-hidden mb-8"
              style={{ paddingBottom: "56.25%" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.thumbnail}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          )}

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            {project.title}
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Tech Stack */}
          {project.techStack && project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-lime-100 text-sm font-semibold text-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Links */}
          <div className="flex gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-2.5 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-gray-700 transition-colors"
              >
                Live Site ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-2.5 rounded-full border-2 border-gray-900 text-gray-900 text-sm font-semibold hover:bg-gray-900 hover:text-white transition-colors"
              >
                GitHub
              </a>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
