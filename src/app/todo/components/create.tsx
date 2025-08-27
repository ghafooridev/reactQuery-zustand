"use client";
import { useState } from "react";
import { addTodo } from "../service/todo";
import { useRouter } from "next/navigation";

export default function CreateTodo() {
  const [title, setTitle] = useState("");
  const router = useRouter();

  const onChangeTitle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setTitle(value);
  };

  const onSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
    await addTodo(title);
    setTitle("");
    router.refresh();
  };

  return (
    <div>
      <label htmlFor="create_input">title:</label>
      <input
        id="create_input"
        type="text"
        onChange={onChangeTitle}
        className="border mx-2"
        value={title}
      />
      <button onClick={onSubmit} className="border px-2 mx-2">
        submit
      </button>
    </div>
  );
}
