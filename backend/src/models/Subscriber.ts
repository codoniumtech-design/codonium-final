import { Schema, model, type InferSchemaType } from "mongoose";

const subscriberSchema = new Schema(
  {
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 200,
      unique: true,
    },
  },
  { timestamps: true }
);

export type Subscriber = InferSchemaType<typeof subscriberSchema>;
export const SubscriberModel = model("Subscriber", subscriberSchema);
