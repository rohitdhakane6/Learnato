import type { Request, Response } from "express";
import { db, eq, desc, count, and, sql } from "@Learnato/db";
import { post, reply, postVote } from "@Learnato/db/schema/forum";
import { z } from "zod";

/**
 * ✅ Create a new post
 */
export async function createPost(req: Request, res: Response) {
  try {
    const authorId = req.user?.id;
    if (!authorId) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    const schema = z.object({
      title: z.string().min(1),
      content: z.string().min(1),
      tags: z.array(z.string()).default([]),
    });

    const { title, content, tags } = schema.parse(req.body);

    const [newPost] = await db
      .insert(post)
      .values({ title, content, tags, authorId })
      .returning();

    return res.status(201).json({ data: newPost });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid request data" });
    }
    console.error("Error creating post:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

/**
 * ✅ Get all posts (with pagination)
 */
export async function getAllPosts(req: Request, res: Response) {
  try {
    const page = Number(req.query.page) || 1;
    const pageSize = Number(req.query.pageSize) || 10;

    if (page < 1 || pageSize < 1 || pageSize > 20) {
      return res.status(400).json({ message: "Invalid pagination parameters" });
    }

    const [totalPosts] = await db.select({ count: count() }).from(post);

    if (!totalPosts) {
      return res.status(404).json({ message: "No posts found" });
    }
    const total = totalPosts.count;

    const posts = await db
      .select()
      .from(post)
      .orderBy(desc(post.createdAt))
      .limit(pageSize)
      .offset((page - 1) * pageSize);

    return res.status(200).json({ data: posts || [], total: total });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid request body" });
    }
    console.error("Error fetching posts:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

/**
 * ✅ Get a single post by id
 */
export async function getPostById(req: Request, res: Response) {
  try {
    const id = z.uuid().parse(req.params.id);
    const [postData] = await db
      .select()
      .from(post)
      .where(eq(post.id, id))
      .orderBy(desc(post.createdAt));
    if (!postData) {
      return res.status(404).json({ message: "Post not found" });
    }
    const replies = await db.select().from(reply).where(eq(reply.postId, id));
    return res.status(200).json({ data: postData, replies: replies || [] });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid request body" });
    }
    console.error("Error fetching post:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

/**
 * ✅ Upvote or remove upvote for a post
 */
export async function upvotePost(req: Request, res: Response) {
  try {
    const id = z.uuid().parse(req.params.id);
    const userId =
      (req as any).user?.id ?? z.string().min(1).parse(req.body.userId);

    // Check if the user already upvoted
    const existingVote = await db
      .select()
      .from(postVote)
      .where(and(eq(postVote.postId, id), eq(postVote.userId, userId)));

    if (existingVote.length > 0) {
      // Remove upvote
      await db
        .delete(postVote)
        .where(and(eq(postVote.postId, id), eq(postVote.userId, userId)));

      await db
        .update(post)
        .set({ votes: sql`${post.votes} - 1` })
        .where(eq(post.id, id));

      return res.status(200).json({ message: "Upvote removed" });
    } else {
      // Add upvote
      await db.insert(postVote).values({ postId: id, userId });

      await db
        .update(post)
        .set({ votes: sql`${post.votes} + 1` })
        .where(eq(post.id, id));

      return res.status(200).json({ message: "Upvoted" });
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid request data" });
    }
    console.error("Error handling upvote:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

/**
 * ✅ Add a reply to a post
 */
export async function addReply(req: Request, res: Response) {
  try {
    const id = z.uuid().parse(req.params.id);
    const schema = z.object({
      content: z.string().min(1),
      authorId: z.string().min(1),
    });
    const { content, authorId } = schema.parse(req.body);

    // Ensure the post exists
    const [existingPost] = await db.select().from(post).where(eq(post.id, id));
    if (!existingPost) {
      return res.status(404).json({ message: "Post not found" });
    }

    const [newReply] = await db
      .insert(reply)
      .values({ postId: id, content, authorId })
      .returning();

    return res.status(201).json({ data: newReply });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: "Invalid request data" });
    }
    console.error("Error adding reply:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// Route export aliases for router compatibility
export { getAllPosts as listPosts, getPostById as getPost };
