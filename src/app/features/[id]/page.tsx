import { connectDB } from "../../../lib/db";
import React from "react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function FeatureDetailPage({ params }: Props) {
  const { id } = await params;

  const { db } = await connectDB();
  const feature = await db.collection("features").findOne({ id: id });

  if (!feature) {
    return (
      <div className="max-w-3xl mx-auto py-20 px-4 text-center">
        <h1 className="text-2xl font-semibold mb-4">Feature not found</h1>
        <p className="text-gray-600 mb-6">We couldn't find that feature.</p>
        <Link href="/" className="text-blue-600 underline">
          Back home
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full h-full overflow-auto">
        <div className="max-w-6xl mx-auto w-full">
          <div className="py-6 px-6">
            <Link href="/" className="text-sm text-gray-500 underline">
              ← Back
            </Link>
          </div>

          <header className="px-6 mb-6 text-center">
            <h1 className="text-4xl font-bold text-gray-900">
              {feature.title}
            </h1>
            <p className="text-gray-600 mt-2">{feature.description}</p>
          </header>

          {feature.imageSrc && (
            <div
              className="w-full mb-6 overflow-hidden relative"
              style={{ height: 360 }}
            >
              <Image
                src={feature.imageSrc}
                alt={feature.imageAlt || feature.title}
                fill
                className="object-cover"
              />
            </div>
          )}

          <article className="prose max-w-none text-gray-700 w-full min-h-screen p-8">
            <div
              dangerouslySetInnerHTML={{ __html: feature.detailHtml || "" }}
            />
          </article>
        </div>
      </div>
    </main>
  );
}
