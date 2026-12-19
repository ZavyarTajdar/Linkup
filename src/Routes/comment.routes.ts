import { createComment, deleteComment, editComment, getComments } from "../Controllers/comment.controller";
import { Router } from "express";
import { verifyJWT } from "../Middleware/auth.middleware";

const router = Router();

router.post("/:contentId", verifyJWT, createComment);
router.put("/:commentId", verifyJWT, editComment);
router.delete("/:commentId", verifyJWT, deleteComment);
router.get("/:reelId", getComments);

export { router as commentRoutes };
