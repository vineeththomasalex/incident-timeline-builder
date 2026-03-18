import { useState } from 'react';
import type { TimelineEvent, Severity, Category } from '../types/incident';

interface EventFormProps {
  onAdd: (event: Omit<TimelineEvent, 'id'>) => void;
  editingEvent?: TimelineEvent | null;
  onUpdate?: (event: TimelineEvent) => void;
  onCancelEdit?: () => void;
}

const severities: Severity[] = ['info', 'warning', 'critical', 'resolved'];
const categories: Category[] = [
  'detection',
  'investigation',
  'mitigation',
  'resolution',
  'communication',
];

function toLocalDatetimeString(iso: string): string {
  const d = new Date(iso);
  const offset = d.getTimezoneOffset();
  const local = new Date(d.getTime() - offset * 60000);
  return local.toISOString().slice(0, 16);
}

export default function EventForm({
  onAdd,
  editingEvent,
  onUpdate,
  onCancelEdit,
}: EventFormProps) {
  const [title, setTitle] = useState(editingEvent?.title ?? '');
  const [description, setDescription] = useState(
    editingEvent?.description ?? ''
  );
  const [severity, setSeverity] = useState<Severity>(
    editingEvent?.severity ?? 'info'
  );
  const [category, setCategory] = useState<Category>(
    editingEvent?.category ?? 'detection'
  );
  const [timestamp, setTimestamp] = useState(
    editingEvent
      ? toLocalDatetimeString(editingEvent.timestamp)
      : toLocalDatetimeString(new Date().toISOString())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const eventData = {
      timestamp: new Date(timestamp).toISOString(),
      title: title.trim(),
      description: description.trim(),
      severity,
      category,
    };

    if (editingEvent && onUpdate) {
      onUpdate({ ...eventData, id: editingEvent.id });
    } else {
      onAdd(eventData);
    }

    if (!editingEvent) {
      setTitle('');
      setDescription('');
      setSeverity('info');
      setCategory('detection');
      setTimestamp(toLocalDatetimeString(new Date().toISOString()));
    }
  };

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <h3>{editingEvent ? '✏️ Edit Event' : '➕ Add Event'}</h3>

      <div className="form-row">
        <label>
          Timestamp
          <input
            type="datetime-local"
            value={timestamp}
            onChange={(e) => setTimestamp(e.target.value)}
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Alert triggered"
            required
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What happened?"
            rows={3}
          />
        </label>
      </div>

      <div className="form-row form-row-inline">
        <label>
          Severity
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value as Severity)}
          >
            {severities.map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </select>
        </label>

        <label>
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingEvent ? 'Update Event' : 'Add Event'}
        </button>
        {editingEvent && onCancelEdit && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancelEdit}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
