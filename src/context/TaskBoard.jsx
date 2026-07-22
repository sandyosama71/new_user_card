import { useReducer, useContext } from "react";
import taskReducer from "../context/TaskReducer";
import { ThemeContext } from "../context/ThemeContext";

import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import ThemeToggleButton from "../components/ThemeToggleButton";

function TaskBoard() {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  const { theme } = useContext(ThemeContext);

  return (
    <div className={theme}>
      <div className="header">
        <h1 style={{ color: "red" }}>Task Board</h1>
        <ThemeToggleButton />
      </div>

      <TaskForm
        onAddTask={(text) =>
          dispatch({
            type: "ADD_TASK",
            text: text,
          })
        }
      />

      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          text={task.text}
          completed={task.completed}
          onToggle={() =>
            dispatch({
              type: "TOGGLE_TASK",
              id: task.id,
            })
          }
          onDelete={() =>
            dispatch({
              type: "DELETE_TASK",
              id: task.id,
            })
          }
        />
      ))}
    </div>
  );
}

export default TaskBoard;