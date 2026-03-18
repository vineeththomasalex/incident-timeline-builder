import type { TimelineEvent } from '../types/incident';
import { formatTimestamp } from '../utils/timeCalculations';

interface TimelineEventCardProps {
  event: TimelineEvent;
  onEdit: (event: TimelineEvent) => void;
  onDelete: (id: string) => void;
  index: number;
  onDragStart: (index: number) => void;
  onDragOver: (e: React.DragEvent, index: number) => void;
  onDrop: (index: number) => void;
  isDragOver: boolean;
}

const severityIcons: Record<string, string> = {
  info: 'ℹ️',
  warning: '⚠️',
  critical: '🔴',
  resolved: '✅',
};

export default function TimelineEventCard({
  event,
  onEdit,
  onDelete,
  index,
  onDragStart,
  onDragOver,
  onDrop,
  isDragOver,
}: TimelineEventCardProps) {
  return (
    <div
      className={`timeline-event-card severity-${event.severity} ${isDragOver ? 'drag-over' : ''}`}
      draggable
      onDragStart={() => onDragStart(index)}
      onDragOver={(e) => onDragOver(e, index)}
      onDrop={() => onDrop(index)}
    >
      <div className="event-dot-container">
        <div className={`event-dot severity-bg-${event.severity}`} />
      </div>

      <div className="event-content">
        <div className="event-header">
          <span className="event-time">{formatTimestamp(event.timestamp)}</span>
          <span className={`event-severity-badge severity-bg-${event.severity}`}>
            {severityIcons[event.severity]} {event.severity}
          </span>
          <span className="event-category-badge">{event.category}</span>
        </div>

        <h4 className="event-title">{event.title}</h4>

        {event.description && (
          <p className="event-description">{event.description}</p>
        )}

        <div className="event-actions">
          <button
            className="btn-icon"
            onClick={() => onEdit(event)}
            title="Edit"
          >
            ✏️
          </button>
          <button
            className="btn-icon"
            onClick={() => onDelete(event.id)}
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
