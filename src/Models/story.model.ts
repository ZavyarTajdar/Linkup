import mongoose , { Schema, model } from "mongoose";
import { IStory } from "../Interfaces/story.interface";

const storySchema: Schema = new Schema<IStory>({
    owner: {
        type: mongoose.Types.ObjectId,
        ref: "User",
        required: true,
    },
    mediaUrl: {
        type: String,
        required: true,
    },
    mediaType: {
        type: String,
        enum: ["image", "video"],
        required: true,
    },
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment",
    }],
    commentsCount: {
        type: Number,
        default: 0,
    },
    viewers: {
        type: [mongoose.Types.ObjectId],
        ref: "User",
        default: [],
    },
}, { timestamps: true });

export const Story = model<IStory>("Story", storySchema);