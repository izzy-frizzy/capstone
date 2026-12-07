import { useState } from "react";
import TaskForm, { STATUSES } from "./TaskForm.jsx";

export default function TaskCard({ TaskCard, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  if (editing) {
    return (
      <TaskForm
        initial={task}
        submitLabel="save task"
        onSubmit={async (data) => {
          await onUpdate(task._id, data);
          setEditing(false);
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <article className="card task">
      <h4>{task.title}</h4>
      {task.description && <p className="muted"> {task.description}</p>}
      <div className="row task-action">
        <select
          aria-label={`Status for ${task.title}`}
          value={task.status}
          onchange={(e) => onUpdate(task._id, { status: e.target.value })}
        >
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <button className="btn btn-ghost" onClick={() => setEditing(true)}>
          Edit
        </button>
        <button
          className="btn btn-danger"
          onClick={() =>
            window.confirm(`Delete "${task.title}"?`) && onDelete(task._id)
          }
        >
          Delete
        </button>
      </div>
    </article>
  );
}
