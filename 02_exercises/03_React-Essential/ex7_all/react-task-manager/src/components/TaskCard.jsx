function TaskCard({ task, onToggle }) {
  // Convert internal status values into readable labels.
  const statusLabels = {
    todo: "To Do",
    "in-progress": "In Progress",
    completed: "Completed",
  };

  // Give each status its own Tailwind styling.
  const statusStyles = {
    todo: "border-purple-500/30 bg-purple-500/10 text-purple-300",
    "in-progress": "border-sky-500/30 bg-sky-500/10 text-sky-300",
    completed: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  };

  const isCompleted = task.status === "completed";

  return (
    <article
      className="
        rounded-2xl
        border border-white/10
        bg-white/5
        p-5
        backdrop-blur-xl
        transition-colors duration-200
        hover:bg-white/10
      "
    >
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-white">
          {task.title}
        </h3>

        <span
          className={`
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            px-3 py-1
            text-xs
            font-medium
            ${statusStyles[task.status] ?? "border-slate-500/30 bg-slate-500/10 text-slate-300"}
          `}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-current" />

          {statusLabels[task.status] ?? "Unknown Status"}
        </span>
      </div>

      <div className="mt-5 flex justify-end">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          className={`
            rounded-lg
            px-4 py-2
            text-sm font-medium
            transition-colors duration-200
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-sky-400
            ${
              isCompleted
                ? "bg-slate-700 text-slate-200 hover:bg-slate-600"
                : "bg-emerald-600 text-white hover:bg-emerald-500"
            }
          `}
        >
          {isCompleted ? "Reopen Task" : "Mark as Completed"}
        </button>
      </div>
    </article>
  );
}

export default TaskCard;