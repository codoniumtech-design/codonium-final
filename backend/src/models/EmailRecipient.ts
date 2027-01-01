import { Schema, model, type InferSchemaType } from "mongoose";

const emailRecipientSchema = new Schema(
  {
    businessName: { type: String, required: true, trim: true, maxlength: 200 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 200 },
    phone: { type: String, trim: true, maxlength: 40 },
    campaign: { type: String, trim: true, maxlength: 100 },
    sentAt: { type: Date, default: () => new Date() },
    opened: { type: Boolean, default: false },
    openCount: { type: Number, default: 0 },
    firstOpenedAt: { type: Date },
    lastOpenedAt: { type: Date },
  },
  { timestamps: true }
);

export type EmailRecipient = InferSchemaType<typeof emailRecipientSchema>;
export const EmailRecipientModel = model("EmailRecipient", emailRecipientSchema);
