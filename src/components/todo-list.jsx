import { useState } from "react";
import { TODO_LIST } from "../constants/data";
import TodoItem from "./todo-item";
import TodoInput from "./todo-input";
import SearchTodo from "./search-todo";

export default function TodoList() {
  const [todolist, setTodolist] = useState(TODO_LIST);
  const [searchTerm, setSearchTerm] = useState("");
  const createTodoItem = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
    };
    setTodolist([...todolist, newTodo]);
  };
  const updateTodoItem = (id, newTitle) => {
    const index = todolist.findIndex((todo) => todo.id === id);
    if (index === -1) return;
    const newTodoList = [...todolist];
    newTodoList[index] = { ...newTodoList[index], title: newTitle };
    setTodolist(newTodoList);
  };
  const deleteTodoItem = (id) => {
    const newTodolist = todolist.filter((todo) => todo.id !== id);
    setTodolist(newTodolist);
  };
  const onClearSearch = () => {
    setSearchTerm("");
  };
  const filteredTodoList = todolist.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase()),
  );
  return (
    <div className="p-4 bg-white w-3xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md ">
      <div className=" flex  items-center justify-between  mb-4 ">
        <h1 className="text-2xl font-bold mb-4">Todo App</h1>
        <SearchTodo onSearch={setSearchTerm} onClear={onClearSearch} />
      </div>
      <TodoInput createTodoItem={createTodoItem} />
      <ul className="max-h-100 overflow-y-auto">
        {filteredTodoList.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            updateTodoItem={updateTodoItem}
            deleteTodoItem={deleteTodoItem}
          />
        ))}
      </ul>
    </div>
  );
}
