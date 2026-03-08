import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import CmsSection from "../../../models/CmsSection";

export async function GET() {
  try {
    await connectDB();
    const doc = await CmsSection.findOne({ section: "projects" }).lean();
    return NextResponse.json(doc ? doc : { data: { items: [] } });
  } catch {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await connectDB();
    await CmsSection.findOneAndUpdate(
      { section: "projects" },
      { data: body, updatedAt: new Date() },
      { upsert: true, new: true },
    );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
