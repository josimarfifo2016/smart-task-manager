import { ChevronRightIcon, TrashIcon } from "lucide-react";

function Tasks({ tasks, onTaskClick, onDeleteClick }) {
  return (
    <ul className="space-y-4 p-6 rounded-md shadow bg-slate-200">
      {tasks.map((task) => (
        <li key={task.id} className="flex gap-2">
          <button
            onClick={() => onTaskClick(task.id)}
            className={`rounded-md text-left w-full p-2 text-white ${
              task.isCompleted ? "bg-green-500 line-through" : "bg-slate-400"
            }`}
          >
            {task.title}
          </button>

          <button
            onClick={() => onDeleteClick(task.id)}
            className="rounded-md bg-red-500 text-white p-2"
          >
            <TrashIcon />
          </button>

          <button className="rounded-md bg-slate-400 p-2 text-white">
            <ChevronRightIcon />
          </button>
        </li>
      ))}
    </ul>
  );
}

export default Tasks;





