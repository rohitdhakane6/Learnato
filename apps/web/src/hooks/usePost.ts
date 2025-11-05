import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../lib/api";
import { toast } from "sonner";

export type Post = {
  id: string;
  title: string;
  content: string;
  votes: number;
  tags: string[];
  createdAt: string;
  authorId: string | null;
};

interface PostResponse {
  data: Post[];
  total: number;
}
interface CreatePostInput {
  title: string;
  content: string;
  tags?: string[];
  authorId?: string | null;
}
export type Reply = {
  id: string;
  content: string;
  authorId: string | null;
  createdAt: string;
};

export interface PostDetailResponse {
  data: Post;
  replies: Reply[];
}

export function usePosts(page: number, pageSize: number = 10) {
  return useQuery<PostResponse>({
    queryKey: ["posts", page, pageSize],
    queryFn: async () => {
      const res = await api.get<PostResponse>("/posts", {
        params: { page, pageSize },
      });
      return res.data;
    },
    staleTime: 60_000,
  });
}

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation<Post, unknown, CreatePostInput>({
    mutationFn: async (input: CreatePostInput) => {
      const { data } = await api.post<Post>("/posts", input);
      return data;
    },
    onSuccess: () => {
      toast.success("Post created successfully");
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: (err) => {
      console.error(err);
      toast.error("Failed to create post");
    },
  });
}
export function usePostDetail(id?: string) {
  return useQuery<PostDetailResponse>({
    queryKey: ["post", id],
    queryFn: async () => {
      if (!id) throw new Error("Post ID is required");
      const { data } = await api.get<PostDetailResponse>(`/posts/${id}`);
      return data;
    },
    enabled: !!id, // only fetch if id exists
    staleTime: 60_000,
  });
}
export function useUpvotePost(postId?: string, userId?: string | null) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!postId || !userId) throw new Error("Missing postId or userId");
      await api.post(`/posts/${postId}/upvote`, { userId });
    },
    onSuccess: () => {
      toast.success("Upvoted!");
      qc.invalidateQueries({ queryKey: ["post", postId] });
      qc.invalidateQueries({ queryKey: ["posts"] });
    },
    onError: () => toast.error("Failed to upvote"),
  });
}
export function useAddReply(postId?: string, userId?: string | null) {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (content: string) => {
      if (!postId || !userId) throw new Error("Missing postId or userId");
      if (!content.trim()) throw new Error("Reply content required");
      await api.post(`/posts/${postId}/reply`, { content, authorId: userId });
    },
    onSuccess: () => {
      toast.success("Reply added!");
      qc.invalidateQueries({ queryKey: ["post", postId] });
    },
    onError: () => toast.error("Failed to add reply"),
  });
}
