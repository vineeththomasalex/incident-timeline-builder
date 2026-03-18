export type Severity = 'info' | 'warning' | 'critical' | 'resolved';

export type Category =
  | 'detection'
  | 'investigation'
  | 'mitigation'
  | 'resolution'
  | 'communication';

export interface TimelineEvent {
  id: string;
  timestamp: string; // ISO string
  title: string;
  description: string;
  severity: Severity;
  category: Category;
}

export interface IncidentSummary {
  totalDuration: number | null; // ms
  timeToDetect: number | null;
  timeToMitigate: number | null;
  timeToResolve: number | null;
  eventCount: number;
  criticalCount: number;
}

export interface IncidentTemplate {
  name: string;
  description: string;
  events: Omit<TimelineEvent, 'id'>[];
}
