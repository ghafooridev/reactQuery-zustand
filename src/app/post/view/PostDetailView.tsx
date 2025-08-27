"use client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Post } from ".";
import { deletePost, getComments, updatePost } from "../services";
import { Comment } from ".";

export default function PostDetailView({ post }: { post: Post }) {
  const { data: comments } = useQuery({
    queryKey: ["comments", post.id],
    queryFn: () => getComments(post.id),
  });

  const deleteMutation = useMutation({
    mutationFn: (postId: number) => deletePost(postId),
  });

  const updateMutation = useMutation({
    mutationFn: (postId: number) => updatePost(postId),
  });

  return (
    <div>
      <hr />
      {deleteMutation.isPending && <>deleting the post</>}
      {deleteMutation.isSuccess && <>delete successfully</>}
      {deleteMutation.isError && <>delete failed</>}

      {updateMutation.isPending && <>updating the post</>}
      {updateMutation.isSuccess && <>update successfully</>}
      {updateMutation.isError && <>update failed</>}
      <h3 className="text-2xl text-blue-500">{post.title}</h3>
      <p>{post.body}</p>

      <div>
        <button
          className="border px-1 mx-1"
          onClick={() => {
            deleteMutation.mutate(post.id);
          }}
        >
          delete
        </button>
        <button
          className="border px-1 mx-1"
          onClick={() => {
            updateMu.mutate(post.id);
          }}
        >
          update
        </button>
      </div>
      <ul>
        {comments?.map((item: Comment) => {
          return (
            <li key={item.id}>
              - {item.email} : {item.name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
