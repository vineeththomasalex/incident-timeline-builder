import type { TimelineEvent } from '../types/incident';
import {
  sortEventsByTime,
  calculateSummary,
  formatDuration,
  formatTimestamp,
} from './timeCalculations';

const severityEmoji: Record<string, string> = {
  info: 'ℹ️',
  warning: '⚠️',
  critical: '🔴',
  resolved: '✅',
};

export function exportToMarkdown(events: TimelineEvent[]): string {
  const sorted = sortEventsByTime(events);
  const summary = calculateSummary(events);

  const lines: string[] = [
    '# Incident Timeline',
    '',
    '## Summary',
    '',
    `| Metric | Value |`,
    `|--------|-------|`,
    `| Total Duration | ${summary.totalDuration !== null ? formatDuration(summary.totalDuration) : 'N/A'} |`,
    `| Time to Detect | ${summary.timeToDetect !== null ? formatDuration(summary.timeToDetect) : 'N/A'} |`,
    `| Time to Mitigate | ${summary.timeToMitigate !== null ? formatDuration(summary.timeToMitigate) : 'N/A'} |`,
    `| Time to Resolve | ${summary.timeToResolve !== null ? formatDuration(summary.timeToResolve) : 'N/A'} |`,
    `| Total Events | ${summary.eventCount} |`,
    `| Critical Events | ${summary.criticalCount} |`,
    '',
    '## Timeline',
    '',
  ];

  for (const event of sorted) {
    const emoji = severityEmoji[event.severity] || '';
    lines.push(
      `### ${emoji} ${formatTimestamp(event.timestamp)} — ${event.title}`,
      '',
      `**Severity:** ${event.severity} | **Category:** ${event.category}`,
      '',
      event.description,
      '',
      '---',
      ''
    );
  }

  return lines.join('\n');
}
