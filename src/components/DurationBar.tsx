import type { Severity } from '../types/incident';
import { formatDuration } from '../utils/timeCalculations';

interface DurationBarProps {
  durationMs: number;
  label: string;
}

const severityForDuration = (ms: number): Severity => {
  const minutes = ms / 60000;
  if (minutes < 15) return 'resolved';
  if (minutes < 60) return 'info';
  if (minutes < 180) return 'warning';
  return 'critical';
};

export default function DurationBar({ durationMs, label }: DurationBarProps) {
  if (durationMs <= 0) return null;
  const severity = severityForDuration(durationMs);

  return (
    <div className={`duration-bar severity-${severity}`}>
      <span className="duration-label">{label}</span>
      <span className="duration-value">{formatDuration(durationMs)}</span>
    </div>
  );
}
