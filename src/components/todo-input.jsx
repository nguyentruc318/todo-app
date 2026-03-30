import { useState } from "react";
import Button from "./button";

export default function TodoInput({ createTodoItem }) {
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const handleCreateTodoItem = () => {
    createTodoItem(newTodoTitle);
    setNewTodoTitle("");
  };
  return (
    <div className="flex gap-4 mb-4">
      <input
        className="min-h-12 p-2 flex-1 rounded-sm "
        type="text"
        placeholder="Enter todo title"
        value={newTodoTitle}
        onChange={(e) => setNewTodoTitle(e.target.value)}
      />
      <Button variant="success" onClick={handleCreateTodoItem}>
        Add
      </Button>
    </div>
  );
}
