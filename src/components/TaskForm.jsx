import { useState } from "react";
import Button from "./Button";

function TaskForm({ onAddTask }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!text.trim()) return;

    onAddTask(text);

    setText("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <Button label="Add" onClick={handleSubmit} variant="primary" />
    </form>
  );
}

export default TaskForm;