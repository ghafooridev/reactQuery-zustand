"use client";

import React from "react";
import { deleteTodo } from "../service/todo";

function DeleteTodo({ id }: { id: string }) {
  const onDelete = async (id: string) => {
    await deleteTodo(id);
  };

  return (
    <button className="text-red-500" onClick={() => onDelete(id)}>
      X
    </button>
  );
}

export default DeleteTodo;
