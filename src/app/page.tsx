"use client";
import { useState } from "react";

function Home() {
  const [todos, setTodos] = useState<string[]>([]);
  const [text, setText] = useState("");

  const addTodo = () => {
    setTodos([...todos, text]);
    setText("");
  };
  return (
    <div>
      <input
        value={text}
        type="text"
        placeholder="タスクを入力"
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={addTodo}>追加</button>
      <button onClick={() => setTodos([])}>削除</button>

      <ul>
        {todos.map((todo, i) => (
          <li key={i}>{todo}</li>
        ))}
        <li></li>
      </ul>
    </div>
  );
}

export default Home;
