import { Post } from "../view";

const server = "http://localhost:3001";

export const getPosts = async (page: number) => {
  const response = await fetch(`${server}/posts?_per_page=10&_page=${page}`);
  // throw new Error("fetch error")
  const result = await response.json();
  return result?.data;
};

export const getComments = async (postId: number) => {
  const response = await fetch(`${server}/comments?postId=${postId}`);
  const result = await response.json();
  return result?.data;
};

export const deletePost = async (postId: number) => {
  const response = await fetch(`${server}/posts/${postId}`, {
    method: "Delete",
  });
  return response.json();
};

export const updatePost = async (post: Post) => {
  const postId = post?.id;
  const response = await fetch(`${server}/posts/${postId}`, {
    method: "put",
  });
  return response.json();
};
