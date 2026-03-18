import { useState, useEffect, useCallback } from 'react';
import type { TimelineEvent, IncidentTemplate } from './types/incident';
import EventForm from './components/EventForm';
import Timeline from './components/Timeline';
import SummaryPanel from './components/SummaryPanel';
import ExportPanel from './components/ExportPanel';
import Templates from './components/Templates';
import './App.css';

const STORAGE_KEY = 'incident-timeline-events';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function getDefaultEvents(): TimelineEvent[] {
  const base = new Date(Date.now() - 4 * 3600000);
  const ts = (mins: number) =>
    new Date(base.getTime() + mins * 60000).toISOString();

  return [
    {
      id: generateId(),
      timestamp: ts(0),
      title: 'API error rate spike detected',
      description:
        'Monitoring dashboard shows 5xx error rate jumped from 0.1% to 23% on the payments API. Automated alert fired to on-call channel.',
      severity: 'critical',
      category: 'detection',
    },
    {
      id: generateId(),
      timestamp: ts(12),
      title: 'On-call engineer begins investigation',
      description:
        'Checked application logs and found connection timeout errors to the primary database. No recent deployments in the last 6 hours.',
      severity: 'info',
      category: 'investigation',
    },
    {
      id: generateId(),
      timestamp: ts(35),
      title: 'Database failover triggered',
      description:
        'Primary database node became unresponsive due to disk I/O saturation. Automatic failover to replica initiated but took longer than expected.',
      severity: 'critical',
      category: 'investigation',
    },
    {
      id: generateId(),
      timestamp: ts(50),
      title: 'Traffic rerouted to healthy instances',
      description:
        'Load balancer configuration updated to route traffic away from affected zone. Error rate dropped to 5%.',
      severity: 'warning',
      category: 'mitigation',
    },
    {
      id: generateId(),
      timestamp: ts(120),
      title: 'Database recovered and verified',
      description:
        'Primary database node recovered after disk cleanup. Data integrity check passed. All services returning normal response times.',
      severity: 'resolved',
      category: 'resolution',
    },
    {
      id: generateId(),
      timestamp: ts(135),
      title: 'All-clear communicated to stakeholders',
      description:
        'Status page updated. Internal and external stakeholders notified that the incident is resolved. Postmortem review scheduled.',
      severity: 'info',
      category: 'communication',
    },
  ];
}

function loadEvents(): TimelineEvent[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore
  }
  return getDefaultEvents();
}

function saveEvents(events: TimelineEvent[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
}

export default function App() {
  const [events, setEvents] = useState<TimelineEvent[]>(loadEvents);
  const [editingEvent, setEditingEvent] = useState<TimelineEvent | null>(null);

  useEffect(() => {
    saveEvents(events);
  }, [events]);

  const addEvent = useCallback((data: Omit<TimelineEvent, 'id'>) => {
    setEvents((prev) => [...prev, { ...data, id: generateId() }]);
  }, []);

  const updateEvent = useCallback((updated: TimelineEvent) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === updated.id ? updated : e))
    );
    setEditingEvent(null);
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
    setEditingEvent((prev) => (prev?.id === id ? null : prev));
  }, []);

  const reorderEvents = useCallback((reordered: TimelineEvent[]) => {
    setEvents(reordered);
  }, []);

  const loadTemplate = useCallback(
    (templateEvents: IncidentTemplate['events']) => {
      const withIds = templateEvents.map((e) => ({
        ...e,
        id: generateId(),
      }));
      setEvents(withIds);
      setEditingEvent(null);
    },
    []
  );

  const clearAll = useCallback(() => {
    setEvents([]);
    setEditingEvent(null);
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Incident Timeline Builder 🚨</h1>
        <p className="app-subtitle">
          Create beautiful incident timelines for postmortem documentation
        </p>
      </header>

      <div className="app-layout">
        <aside className="sidebar">
          <EventForm
            key={editingEvent?.id ?? 'new'}
            onAdd={addEvent}
            editingEvent={editingEvent}
            onUpdate={updateEvent}
            onCancelEdit={() => setEditingEvent(null)}
          />

          <Templates onLoad={loadTemplate} />

          <div className="sidebar-actions">
            <button className="btn btn-danger" onClick={clearAll}>
              🗑️ Clear All Events
            </button>
          </div>
        </aside>

        <main className="main-content">
          <SummaryPanel events={events} />
          <Timeline
            events={events}
            onEdit={setEditingEvent}
            onDelete={deleteEvent}
            onReorder={reorderEvents}
          />
          <ExportPanel events={events} />
        </main>
      </div>

      <footer className="app-footer">
        <p>
          Drag events to reorder • Data saved to localStorage • Export to
          Markdown for postmortem docs
        </p>
      </footer>
    </div>
  );
}
