import React from "react";
import EditorClient from "./EditorClient";
import { connectDB } from "../../../../../lib/db";

type Props = { params: Promise<{ id: string }> };

export default async function Page({ params }: Props) {
  const { id } = await params;

  const { db } = await connectDB();
  const features = await db.collection("features").find({}).toArray();
  const normalize = (v: any) => String(v ?? "").trim();
  const feature = features.find((f) => normalize(f.id) === normalize(id));

  if (!feature) {
    const ids = features.map((f) => f.id).join(", ");
    return (
      <div className="max-w-3xl mx-auto py-12 px-4 text-left">
        <h1 className="text-2xl font-semibold mb-4">Feature not found</h1>
        <p className="text-gray-600 mb-4">We couldn't find that feature.</p>
        <div className="bg-white p-4 rounded border text-sm text-gray-700">
          <div className="mb-2">
            <strong>Requested id:</strong> {id}
          </div>
          <div>
            <strong>Available ids:</strong> {ids || <em>none</em>}
          </div>
        </div>
      </div>
    );
  }

  return <EditorClient id={id} serverFeature={feature} />;
}
