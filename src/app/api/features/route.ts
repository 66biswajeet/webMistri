import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import { promises as fs } from "fs";
import path from "path";

export async function GET() {
  try {
    const { db } = await connectDB();
    const col = db.collection("features");
    let features = await col.find({}).toArray();

    // If DB empty, try seeding from local JSON file for first-time setup
    if (
      (!features || features.length === 0) &&
      process.env.NODE_ENV !== "production"
    ) {
      try {
        const dataPath = path.join(
          process.cwd(),
          "src",
          "data",
          "features.json",
        );
        const raw = await fs.readFile(dataPath, "utf8");
        const arr = JSON.parse(raw);
        if (Array.isArray(arr) && arr.length > 0) {
          await col.insertMany(arr as any[]);
          features = await col.find({}).toArray();
        }
      } catch (e) {
        // ignore seed errors
      }
    }

    return NextResponse.json(features);
  } catch (err) {
    console.error("GET /api/features error", err);
    return NextResponse.json(
      { error: "Failed to read features" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const json = await request.json();
    if (!Array.isArray(json)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }
    const { db } = await connectDB();
    const col = db.collection("features");
    // Replace all documents with provided array
    await col.deleteMany({});
    if (json.length > 0) {
      // ensure objects are plain and insert
      await col.insertMany(json as any[]);
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: "Failed to save features" },
      { status: 500 },
    );
  }
}
