import { useState, type ChangeEvent } from "react";

interface Task {
  text: string;
  completed: boolean;
}

const Todo = () => {
  const [task, setTask] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setTask(event.target.value);
  };

  const handleAddTask = () => {
    const trimmedTask = task.trim();

    if (!trimmedTask) {
      alert("Please enter a task!");
      return;
    }

    const newTask: Task = {
      text: trimmedTask,
      completed: false,
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
    setTask("");
  };

  const handleDeleteTask = (index: number) => {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
  };

  const handleToggleComplete = (index: number) => {
    setTasks((prevTasks) =>
      prevTasks.map((task, i) =>
        i === index ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-md rounded-xl bg-slate-800 border border-slate-700 shadow-lg p-4">
        <h1 className="text-xl font-semibold text-white text-center mb-4">
          To Do List
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter your task"
            value={task}
            onChange={handleInputChange}
            className="flex-1 rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
          <button
            onClick={handleAddTask}
            className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-600"
          >
            Add
          </button>
        </div>

        {tasks.length === 0 ? (
          <p className="text-center text-sm text-slate-400">No tasks yet.</p>
        ) : (
          <ul className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {tasks.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between gap-3 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2"
              >
                <p
                  className={
                    item.completed
                      ? "text-sm text-slate-400 line-through break-words"
                      : "text-sm text-slate-100 break-words"
                  }
                >
                  {item.text}
                </p>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleComplete(index)}
                    className={
                      item.completed
                        ? "text-[11px] px-2 py-1 rounded-lg border border-emerald-500 text-emerald-400"
                        : "text-[11px] px-2 py-1 rounded-lg border border-sky-500 text-sky-400"
                    }
                  >
                    {item.completed ? "Undo" : "Done"}
                  </button>
                  <button
                    onClick={() => handleDeleteTask(index)}
                    className="text-[11px] px-2 py-1 rounded-lg border border-red-500 text-red-400"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Todo;
