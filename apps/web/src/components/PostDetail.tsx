"use client";

import { useState } from "react";
import { useParams } from "react-router-dom";
import { authClient } from "../lib/auth-client";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { usePostDetail, useUpvotePost, useAddReply } from "@/hooks/usePost";

export default function PostDetail() {
  const { id } = useParams();
  const { data: session } = authClient.useSession();
  const userId = session?.user?.id || null;

  const { data, isLoading, isError } = usePostDetail(id);
  const upvote = useUpvotePost(id, userId);
  const addReply = useAddReply(id, userId);

  const [replyOpen, setReplyOpen] = useState(false);
  const [replyContent, setReplyContent] = useState("");

  if (isLoading) return <p>Loading...</p>;
  if (isError || !data) return <p>Failed to load post.</p>;

  const { data: post, replies } = data;

  const handleReply = () => {
    if (!replyContent.trim()) return;
    addReply.mutate(replyContent, {
      onSuccess: () => {
        setReplyContent("");
        setReplyOpen(false);
      },
    });
  };

  return (
    <div className=" py-6 px-4">
      {/* Post Card */}
      <Card>
        <CardHeader className="flex justify-between items-center">
          <CardTitle>{post.title}</CardTitle>
          <Button onClick={() => upvote.mutate()} disabled={!userId}>
            Upvote ({post.votes})
          </Button>
        </CardHeader>
        <CardContent>
          <div className="text-gray-500 text-sm mb-2">
            {new Date(post.createdAt).toLocaleString()}
          </div>
          <p className="text-gray-800">{post.content}</p>
        </CardContent>
      </Card>

      {/* Add Reply */}
      <div className="mt-4 flex gap-2">
        <Dialog open={replyOpen} onOpenChange={setReplyOpen}>
          <DialogTrigger asChild>
            <Button disabled={!userId}>Add Reply</Button>
          </DialogTrigger>

          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle>Add a Reply</DialogTitle>
            </DialogHeader>

            <div className="grid gap-4 py-4">
              <Textarea
                placeholder="Your reply..."
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                rows={4}
              />
              <Button onClick={handleReply}>Submit Reply</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <hr className="my-6" />

      {/* Replies List */}
      <h4 className="text-lg font-semibold mb-2">Replies</h4>
      {replies.length === 0 && <p className="text-gray-500">No replies yet.</p>}
      <div className="flex flex-col gap-3 mt-2">
        {replies.map((r) => (
          <Card key={r.id}>
            <CardContent>
              <div className="text-gray-400 text-xs mb-1">
                {new Date(r.createdAt).toLocaleString()}
              </div>
              <div className="text-gray-800">{r.content}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
