import React, { useState } from "react";
import Button from "./shared/Button";
import Heading from "./shared/Heading";

type Todo = {
  checked: boolean;
  todo: string;
};

export default function TodoList() {
  const [input, setInput] = useState<string>("");
  const [todo, setTodo] = useState<Todo[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const handleAddTodo = () => {
    if (editIndex !== null) {
      setTodo((prev) =>
        prev.map((item, i) =>
          i === editIndex ? { ...item, todo: input } : item,
        ),
      );
      setInput("");
      setEditIndex(null);
      return;
    }
    setTodo([...todo, { checked: false, todo: input }]);
    setInput("");
  };
  const handleDeleteTodo = (i: number) => {
    setTodo((todo) => todo.filter((_, index) => i !== index));
  };
  const handleEditTodo = (i: number) => {
    setEditIndex(i);
    setInput(todo[i].todo);
  };
  const handleChecked = (i: number) => {
    setTodo((todo) =>
      todo.map((item, ind) =>
        i === ind ? { ...item, checked: !item.checked } : item,
      ),
    );
  };
  return (
    <div className="flex flex-col items-center gap-y-3">
      <Heading title="Todo List" />
      <div className="flex flex-row justify-center gap-2">
        <input
          type="text"
          value={input}
          placeholder="Enter Todo"
          className="border border-gray-300 px-4 py-1 rounded"
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setInput(e.target.value)
          }
        />
        <Button title="Add" onClick={handleAddTodo} className="px-4 rounded" />
      </div>
      {todo.map((item, i: number) => (
        <ol key={i} className="flex flex-row justify-center items-center gap-2">
          <input
            type="checkbox"
            checked={item.checked}
            onChange={() => handleChecked(i)}
          />
          <li className={`${item.checked && "line-through"}`}>{item.todo}</li>
          <Button
            title="Delete"
            onClick={() => handleDeleteTodo(i)}
            className="px-2 py-0.5 bg-red-600 rounded"
          />
          <Button
            title="Edit"
            onClick={() => handleEditTodo(i)}
            className="px-2 py-0.5 bg-fuchsia-400 rounded"
          />
        </ol>
      ))}
    </div>
  );
}
