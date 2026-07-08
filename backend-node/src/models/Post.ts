import mongoose, { Schema, Document, Types } from "mongoose";

export interface IPost extends Document {
    author: Types.ObjectId;
    type: "photo" | "blog";
    mediaUrl?: string;
    content?: string;
    likes: Types.ObjectId[];
    shares: number;
    createdAt: Date;
    updatedAt: Date;
}

const PostSchema: Schema = new Schema(
    {
        author: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        type: { type: String, enum: ["photo", "blog"], required: true },
        mediaUrl: { type: String },
        content: { type: String },
        likes: [{ type: Schema.Types.ObjectId, ref: "User" }],
        shares: { type: Number, default: 0 },
    },
    { timestamps: true }
);

export default mongoose.model<IPost>("Post", PostSchema);
