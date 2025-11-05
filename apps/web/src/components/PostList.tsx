"use client";

import { useState } from "react";
import { Link } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { usePosts } from "@/hooks/usePost";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import PostCreateDialog from "@/components/PostCreateDilog";

import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function PostList() {
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const { data, isLoading, isError, isFetching } = usePosts(page, pageSize);

  const totalPages = data?.total
    ? Math.max(1, Math.ceil(data.total / pageSize))
    : 1;

  if (isLoading) {
    return (
      <div className="flex justify-center py-10">
        <Loader2 className="animate-spin h-6 w-6 text-gray-500" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center text-red-500 py-10">
        Failed to load posts.
      </div>
    );
  }

  return (
    <div className="py-8 px-4 space-y-6 ">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-semibold">Latest Questions</h3>
        <PostCreateDialog />
      </div>

      {/* Empty State */}
      {data?.data?.length === 0 ? (
        <div className="text-center text-gray-500 py-10">
          No posts yet. Be the first to create one!
        </div>
      ) : (
        <>
          {/* Posts List */}
          <div className="space-y-4">
            {data?.data.map((p) => (
              <Card
                key={p.id}
                className="hover:shadow-md transition-all border-gray-200"
              >
                <CardHeader className="flex justify-between items-center">
                  <Link
                    to={`/post/${p.id}`}
                    className="text-lg font-semibold hover:text-blue-600 transition-colors"
                  >
                    {p.title}
                  </Link>
                  <span className="text-sm text-gray-500">
                    Votes: {p.votes}
                  </span>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-gray-400">
                    {new Date(p.createdAt).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => {
                      if (page === 1 || isFetching) return;
                      setPage((p) => Math.max(1, p - 1));
                    }}
                    aria-disabled={page === 1 || isFetching}
                    className={
                      page === 1 || isFetching
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (pNum) => (
                    <PaginationItem key={pNum}>
                      <PaginationLink
                        onClick={() => {
                          if (isFetching) return;
                          setPage(pNum);
                        }}
                        aria-disabled={isFetching}
                        className={`${
                          pNum === page ? "bg-blue-500 text-white" : ""
                        } ${
                          isFetching ? "pointer-events-none opacity-50" : ""
                        }`}
                      >
                        {pNum}
                      </PaginationLink>
                    </PaginationItem>
                  )
                )}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => {
                      if (isFetching || page === totalPages) return;
                      setPage((p) => Math.min(totalPages, p + 1));
                    }}
                    aria-disabled={isFetching || page === totalPages}
                    className={
                      isFetching || page === totalPages
                        ? "pointer-events-none opacity-50"
                        : ""
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </>
      )}
    </div>
  );
}
