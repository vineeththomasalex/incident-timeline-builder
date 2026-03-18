import { useState } from 'react';
import type { TimelineEvent } from '../types/incident';
import { sortEventsByTime, getDurationBetween } from '../utils/timeCalculations';
import TimelineEventCard from './TimelineEvent';
import DurationBar from './DurationBar';

interface TimelineProps {
  events: TimelineEvent[];
  onEdit: (event: TimelineEvent) => void;
  onDelete: (id: string) => void;
  onReorder: (events: TimelineEvent[]) => void;
}

export default function Timeline({
  events,
  onEdit,
  onDelete,
  onReorder,
}: TimelineProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const sorted = sortEventsByTime(events);

  const handleDragStart = (index: number) => {
    setDragIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    setDragOverIndex(index);
  };

  const handleDrop = (dropIndex: number) => {
    if (dragIndex === null || dragIndex === dropIndex) {
      setDragIndex(null);
      setDragOverIndex(null);
      return;
    }

    const reordered = [...sorted];
    const [moved] = reordered.splice(dragIndex, 1);
    reordered.splice(dropIndex, 0, moved);
    onReorder(reordered);
    setDragIndex(null);
    setDragOverIndex(null);
  };

  if (events.length === 0) {
    return (
      <div className="timeline-empty">
        <p>No events yet. Add your first event or load a template to get started.</p>
      </div>
    );
  }

  return (
    <div className="timeline">
      <div className="timeline-line" />
      {sorted.map((event, i) => (
        <div key={event.id} className="timeline-segment">
          <TimelineEventCard
            event={event}
            onEdit={onEdit}
            onDelete={onDelete}
            index={i}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            isDragOver={dragOverIndex === i}
          />
          {i < sorted.length - 1 && (
            <DurationBar
              durationMs={getDurationBetween(
                event.timestamp,
                sorted[i + 1].timestamp
              )}
              label={`→ ${sorted[i + 1].category}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
