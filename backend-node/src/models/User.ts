import mongoose, { Schema, Document, Types } from "mongoose";

export interface IUser extends Document {
    username: string;
    email: string;
    passwordHash: string;
    avatarUrl?: string;
    bio?: string;
    followers: Types.ObjectId[];
    following: Types.ObjectId[];
    blockedUsers: Types.ObjectId[];
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema = new Schema(
    {
        username: { type: String, required: true, unique: true, index: true },
        email: { type: String, required: true, unique: true },
        passwordHash: { type: String, required: true },
        avatarUrl: { type: String, default: "" },
        bio: { type: String, default: "" },
        followers: [{ type: Schema.Types.ObjectId, ref: "User" }],
        following: [{ type: Schema.Types.ObjectId, ref: "User" }],
        blockedUsers: [{ type: Schema.Types.ObjectId, ref: "User" }],
    },
    { timestamps: true }
);

export default mongoose.model<IUser>("User", UserSchema);
