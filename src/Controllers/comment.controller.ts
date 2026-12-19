import { asyncHandler } from "../Utils/asyncHandler";
import { ApiResponse } from "../Utils/apiResponse";
import { ApiError } from "../Utils/apiError";
import {
    commentCreateService,
} from "../Services/comment.service";


export const createComment = asyncHandler(async (req, res) => {
    const { contentId } = req.params;
    const { message } = req.body;
    const author = req.user?._id;

    if (!contentId) {
        throw new ApiError(400, "Content ID is required");
    }

    if (!message?.trim()) {
        throw new ApiError(400, "Message is required!");
    }

    if (!author) {
        throw new ApiError(401, "Unauthorized request");
    }

    const comment = await commentCreateService(
        contentId as string,
        message.trim(),
        author.toString()
    );

    return res.status(201).json(
        new ApiResponse(
            201,
            comment,
            "Comment created successfully"
        )
    );
});

