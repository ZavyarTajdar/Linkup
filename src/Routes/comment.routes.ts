import { createComment } from "../Controllers/comment.controller";
import { Router } from "express";
import { verifyJWT } from "../Middleware/auth.middleware";

const router = Router();

router.post("/createComment/:contentId", verifyJWT, createComment);

export { router as commentRoutes };