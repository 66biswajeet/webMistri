import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICmsSection extends Document {
  section: string;
  data: unknown;
  updatedAt: Date;
}

const CmsSectionSchema = new Schema<ICmsSection>(
  {
    section: { type: String, required: true, unique: true, index: true },
    data: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

const CmsSection: Model<ICmsSection> =
  mongoose.models.CmsSection ||
  mongoose.model<ICmsSection>("CmsSection", CmsSectionSchema);

export default CmsSection;
