import mongoose, { Schema, Document, Types } from "mongoose";

export interface IStory extends Document {
    author: Types.ObjectId;
    mediaUrl: string;
    privacy: "public" | "friends";
    expiresAt: Date;
    createdAt: Date;
}

const StorySchema: Schema = new Schema(
    {
        author: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        mediaUrl: { type: String, required: true },
        privacy: { type: String, enum: ["public", "friends"], default: "public" },
        expiresAt: { type: Date, required: true, index: { expires: 0 } }, // Auto-delete document when expiresAt is reached
    },
    { timestamps: true }
);

export default mongoose.model<IStory>("Story", StorySchema);
