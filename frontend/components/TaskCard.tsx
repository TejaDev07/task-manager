"use client";
import { Pencil, Trash2, Calendar, Flag } from "lucide-react";

interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate?: string;
}

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: string) => void;
}

const priorityColors: Record<string, string> = {
  low: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  medium: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
  high: "text-red-400 bg-red-400/10 border-red-400/20",
};

const statusColors: Record<string, string> = {
  todo: "text-slate-400 bg-slate-400/10 border-slate-400/20",
  "in-progress": "text-blue-400 bg-blue-400/10 border-blue-400/20",
  done: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
};

const statusLabels: Record<string, string> = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }: Props) {
  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 hover:border-violet-500/50 transition group">
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-semibold text-white text-base leading-snug flex-1">
          {task.title}
        </h3>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
         <button
            aria-label="Edit task"
            onClick={() => onEdit(task)}
            className="p-1.5 text-slate-400 hover:text-violet-400 hover:bg-violet-400/10 rounded-lg transition"
            >
            <Pencil className="w-4 h-4" />
            </button>
            <button
            aria-label="Delete task"
            onClick={() => onDelete(task._id)}
            className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition"
            >
            <Trash2 className="w-4 h-4" />
            </button>
        </div>
      </div>

      {/* Description */}
      {task.description && (
        <p className="text-slate-400 text-sm mb-4 line-clamp-2">{task.description}</p>
      )}

      {/* Badges */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${priorityColors[task.priority]}`}>
          <Flag className="w-3 h-3 inline mr-1" />
          {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
        </span>
        {task.dueDate && (
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>

      {/* Status selector */}
        <select
            aria-label="Change task status"
            value={task.status}
            onChange={(e) => onStatusChange(task._id, e.target.value)}
            className={`w-full text-xs font-medium px-3 py-2 rounded-lg border bg-transparent cursor-pointer focus:outline-none ${statusColors[task.status]}`}
            >
        <option value="todo" className="bg-slate-800 text-slate-300">To Do</option>
        <option value="in-progress" className="bg-slate-800 text-slate-300">In Progress</option>
        <option value="done" className="bg-slate-800 text-slate-300">Done</option>
      </select>
    </div>
  );
}