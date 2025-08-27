import { getTodo } from "@/app/todo/service/todo";
import CreateTodo from "./components/create";
import DeleteTodo from "./components/delete";

export default async function Todo() {
  const data = await getTodo();

  return (
    <div className="flex justify-center items-center">
      <div className="flex flex-col gap-4  w-[300px] mt-10">
        <CreateTodo />
        <div className="flex flex-col gap-2">
          {data.map((item: Todo) => {
            return (
              <span key={item.id} className="flex justify-between mr-4">
                <p>{item.title}</p>
                <DeleteTodo id={item.id} />
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
