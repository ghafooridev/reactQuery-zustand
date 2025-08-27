"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getPosts } from "../services";
import { useEffect, useState } from "react";
import PostDetailView from "./PostDetailView";

export type Comment = {
  id: number;
  email: string;
  name: string;
};
export type Post = {
  id: number;
  title: string;
  body: string;
};

export default function PostView() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const queryClient = useQueryClient();

  useEffect(() => {
    if (currentPage < 10) {
      const nextPage = currentPage + 1;
      queryClient.prefetchQuery({
        queryKey: ["posts", nextPage],
        queryFn: () => getPosts(nextPage),
        staleTime: 2000,
      });
    }
  }, [currentPage, queryClient]);

  const { data, isError, isLoading, error } = useQuery({
    queryKey: ["posts", currentPage],
    queryFn: () => getPosts(currentPage),
    staleTime: 2000,
  });

  if (isLoading) return <div> loading ...</div>;
  if (isError)
    return (
      <>
        <div>something wrong </div>
        {error.message}
      </>
    );
  return (
    <div>
      {data?.map((item: Post) => {
        return (
          <div key={item.id}>
            {item.id} - {item.title}
            <button className="border px-1 mx-1" onClick={() => setSelectedPost(item)}>
              show
            </button>
          </div>
        );
      })}
      <div>
        <button
          disabled={currentPage <= 1}
          className="border px-1 mx-1"
          onClick={() => {
            setCurrentPage((prev) => prev - 1);
          }}
        >
          pre
        </button>
        {currentPage}
        <button
          className="border px-1 mx-1"
          disabled={currentPage >= 10}
          onClick={() => {
            setCurrentPage((prev) => prev + 1);
          }}
        >
          next
        </button>
      </div>
      {selectedPost && <PostDetailView post={selectedPost} />}
    </div>
  );
}
