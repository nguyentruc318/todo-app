import { useState } from "react";
import Button from "./button";

export default function SearchTodo({ onSearch, onClear }) {
  const [searchText, setSearchText] = useState("");
  return (
    <div className="flex gap-2 rounded-sm border-gray-200">
      <input
        className=" rounded-sm min-h-12 w-100"
        placeholder="Search todos..."
        type="text"
        onChange={(e) => setSearchText(e.target.value)}
        value={searchText}
      />
      <Button onClick={() => onSearch(searchText)} variant="primary">
        Search
      </Button>
      <Button
        onClick={() => {
          setSearchText("");
          onClear();
        }}
        variant="secondary"
      >
        Clear
      </Button>
    </div>
  );
}
