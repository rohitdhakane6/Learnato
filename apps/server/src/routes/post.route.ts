import { Router } from "express";
import {
  addReply,
  createPost,
  getPost,
  listPosts,
  upvotePost,
} from "../controllers/post.controller";
import { authMiddleware } from "@/middleware/auth.middleware";

const router: Router = Router();

router.use(authMiddleware);

router.post("/posts", createPost);
router.get("/posts", listPosts);
router.get("/posts/:id", getPost);
router.post("/posts/:id/reply", addReply);
router.post("/posts/:id/upvote", upvotePost);

export default router;
