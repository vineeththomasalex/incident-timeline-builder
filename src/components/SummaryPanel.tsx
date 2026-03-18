import type { TimelineEvent } from '../types/incident';
import { calculateSummary, formatDuration } from '../utils/timeCalculations';

interface SummaryPanelProps {
  events: TimelineEvent[];
}

export default function SummaryPanel({ events }: SummaryPanelProps) {
  const summary = calculateSummary(events);

  if (events.length === 0) return null;

  const stats = [
    {
      label: 'Total Duration',
      value: summary.totalDuration !== null ? formatDuration(summary.totalDuration) : '—',
      icon: '⏱️',
    },
    {
      label: 'Time to Detect',
      value: summary.timeToDetect !== null ? formatDuration(summary.timeToDetect) : '—',
      icon: '🔍',
    },
    {
      label: 'Time to Mitigate',
      value: summary.timeToMitigate !== null ? formatDuration(summary.timeToMitigate) : '—',
      icon: '🛡️',
    },
    {
      label: 'Time to Resolve',
      value: summary.timeToResolve !== null ? formatDuration(summary.timeToResolve) : '—',
      icon: '✅',
    },
    {
      label: 'Total Events',
      value: String(summary.eventCount),
      icon: '📋',
    },
    {
      label: 'Critical Events',
      value: String(summary.criticalCount),
      icon: '🔴',
    },
  ];

  return (
    <div className="summary-panel">
      <h3>📊 Incident Summary</h3>
      <div className="summary-grid">
        {stats.map((stat) => (
          <div key={stat.label} className="summary-card">
            <span className="summary-icon">{stat.icon}</span>
            <span className="summary-value">{stat.value}</span>
            <span className="summary-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
