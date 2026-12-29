import { useState } from "react";

import TaskStatsCard from "./components/TaskStatsCard";
import TaskCard from "./components/TaskCard";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Learn React",
      status: "todo",
    },
    {
      id: 2,
      title: "Build Task Manager",
      status: "todo",
    },
    {
      id: 3,
      title: "Study JSX",
      status: "completed",
    },
    {
      id: 4,
      title: "Never Give up",
      status: "in-progress",
    },
  ]);

  // Derived statistics
  const totalTasks = tasks.length;

  const todoTasks = tasks.filter(
    task => task.status === "todo"
  ).length;

  const inProgressTasks = tasks.filter(
    task => task.status === "in-progress"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "completed"
  ).length;

  // Add a new task
  function handleAddTask() {
    const newTask = {
      id: crypto.randomUUID(),
      title: "New Task",
      status: "todo",
    };

    setTasks(currentTasks => [
      ...currentTasks,
      newTask,
    ]);
  }

  // Toggle task completion
  function handleToggleTask(taskId) {
    setTasks(currentTasks =>
      currentTasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              status: task.status === "completed"
                ? "todo"
                : "completed",
            }
          : task
      )
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-widest text-sky-400">
            Productivity Workspace
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Task Manager
          </h1>

          <button
            type="button"
            onClick={handleAddTask}
            className="
              mt-4
              rounded-xl
              bg-purple-600
              px-5 py-3
              font-medium text-white
              transition-colors duration-200
              hover:bg-purple-500
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-purple-400
              focus-visible:ring-offset-2
              focus-visible:ring-offset-slate-950
            "
          >
            + New Task
          </button>

          <p className="mt-2 text-slate-400">
            Organize your tasks and track your progress
          </p>
        </header>

        {/* Task statistics */}
        <section
          aria-label="Task statistics"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <TaskStatsCard label="Total Tasks" value={totalTasks} />
          <TaskStatsCard label="To Do" value={todoTasks} />
          <TaskStatsCard label="In Progress" value={inProgressTasks} />
          <TaskStatsCard label="Completed" value={completedTasks} />
        </section>

        {/* Task list */}
        <section aria-label="Task list" className="mt-8">
          <h2 className="mb-4 text-2xl font-semibold">
            Your Tasks
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleToggleTask}
              />
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}

export default App;