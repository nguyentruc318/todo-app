import { useState } from "react";
import Button from "./button";

export default function TodoItem({ todo, updateTodoItem, deleteTodoItem }) {
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isEditing, setIsEditing] = useState(false);
  const handleSave = () => {
    updateTodoItem(todo.id, editTitle);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  return (
    <li className="flex items-center justify-between gap-3 p-3 my-2 bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition-shadow">
      <div className="flex gap-2 items-center">
        <input type="checkbox" className="h-5 w-5" />
        <input
          className="p-2 w-100 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          disabled={!isEditing}
        />
      </div>
      <div className="flex gap-2">
        {isEditing ? (
          <div className="flex gap-2">
            <Button onClick={handleCancel} variant="secondary">
              Cancel
            </Button>
            <Button onClick={handleSave} variant="primary">
              Save
            </Button>
          </div>
        ) : (
          <Button onClick={() => setIsEditing(true)} variant="secondary">
            Edit
          </Button>
        )}
        <Button onClick={() => deleteTodoItem(todo.id)} variant="danger">
          Delete
        </Button>
      </div>
    </li>
  );
}
