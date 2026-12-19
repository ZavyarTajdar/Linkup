import { asyncHandler } from "../Utils/asyncHandler";
import { ApiResponse } from "../Utils/apiResponse";
import { ApiError } from "../Utils/apiError";
import {
    commentCreateService,
} from "../Services/comment.service";

export const createComment = asyncHandler(async (req, res) => {
    const { contentId } = req.params;
    const { contentType, message } = req.body;
    const author = req.user?._id;

    if (!contentId) {
        throw new ApiError(404, "Content Id is required");
    }

    if (!message) {
        throw new ApiError(404, " Message is required! ");
    }

    const comment = await commentCreateService(
        contentId as string,
        message,
        author as string
    );

    res.status(201).json(new ApiResponse(201, comment, "Comment created successfully"));
});
