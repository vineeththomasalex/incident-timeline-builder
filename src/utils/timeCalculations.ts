import type { TimelineEvent, IncidentSummary } from '../types/incident';

export function sortEventsByTime(events: TimelineEvent[]): TimelineEvent[] {
  return [...events].sort(
    (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
  );
}

export function formatDuration(ms: number): string {
  if (ms < 0) return '—';
  const totalSeconds = Math.floor(ms / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (parts.length === 0) parts.push(`${seconds}s`);
  return parts.join(' ');
}

export function getDurationBetween(a: string, b: string): number {
  return new Date(b).getTime() - new Date(a).getTime();
}

export function calculateSummary(events: TimelineEvent[]): IncidentSummary {
  const sorted = sortEventsByTime(events);
  const summary: IncidentSummary = {
    totalDuration: null,
    timeToDetect: null,
    timeToMitigate: null,
    timeToResolve: null,
    eventCount: events.length,
    criticalCount: events.filter((e) => e.severity === 'critical').length,
  };

  if (sorted.length < 2) return summary;

  const firstTime = new Date(sorted[0].timestamp).getTime();
  const lastTime = new Date(sorted[sorted.length - 1].timestamp).getTime();
  summary.totalDuration = lastTime - firstTime;

  const detection = sorted.find((e) => e.category === 'detection');
  const mitigation = sorted.find((e) => e.category === 'mitigation');
  const resolution = sorted.find((e) => e.category === 'resolution');

  if (detection) {
    summary.timeToDetect =
      new Date(detection.timestamp).getTime() - firstTime;
  }
  if (mitigation) {
    summary.timeToMitigate =
      new Date(mitigation.timestamp).getTime() - firstTime;
  }
  if (resolution) {
    summary.timeToResolve =
      new Date(resolution.timestamp).getTime() - firstTime;
  }

  return summary;
}

export function formatTimestamp(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
