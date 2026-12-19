import { Post } from "../Models/post.model";
import { Reel } from "../Models/reel.model";
import { Story } from "../Models/story.model";
import { User } from "../Models/user.model"
import { ApiError } from "../Utils/apiError";
import Comment from "../Models/comment.model";

export const commentCreateService = async (
    contentId: string,
    message: string,
    author: string
) => {
    const commentator = await User.findById(author)
    .select("username nickname profileImg");
    
    if (!commentator) {
        throw new ApiError(404, "User not found");
    }

    let content = await Reel.findById(contentId);
    let contentType: "reel" | "post" | "story" = "reel";

    if (!content) {
        content = await Post.findById(contentId);
        contentType = "post";
        
    }

    if (!content) {
        content = await Story.findById(contentId);
        contentType = "story";
    }

    if (!content) {
        throw new ApiError(404, "Content not found");
    }

    switch (contentType) {
        case "reel": {
            const reelComment = await Comment.create({
                contentId: content._id,
                contentType: "reel",
                author: commentator._id,
                message,
            });
    
            await content.updateOne({
                $push: { comments: reelComment._id },
                $inc: { commentsCount: 1 },
            });
    
            return reelComment;
        }
    
        case "post": {
            const postComment = await Comment.create({
                contentId: content._id,
                contentType: "post",
                author: commentator._id,
                message,
            });
    
            await content.updateOne({
                $push: { comments: postComment._id },
                $inc: { commentsCount: 1 },
            });
    
            return postComment;
        }
    
        case "story": {
            const storyComment = await Comment.create({
                contentId: content._id,
                contentType: "story",
                author: commentator._id,
                message,
            });
    
            await content.updateOne({
                $push: { comments: storyComment._id },
                $inc: { commentsCount: 1 },
            });
    
            return storyComment;
        }
    }
    
    throw new ApiError(404, "Content type not found");
};
