import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/mongodb";
import CmsSection from "../../../models/CmsSection";

interface RouteParams {
  params: Promise<{ section: string }>;
}

export async function GET(_req: Request, { params }: RouteParams) {
  try {
    const { section } = await params;
    await connectDB();
    const doc = await CmsSection.findOne({ section }).lean();
    return NextResponse.json(doc ? doc : { data: {} });
  } catch {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(req: Request, { params }: RouteParams) {
  try {
    const { section } = await params;
    const body = await req.json();
    await connectDB();
    await CmsSection.findOneAndUpdate(
      { section },
      { data: body, updatedAt: new Date() },
      { upsert: true, new: true },
    );
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to save" }, { status: 500 });
  }
}
