import { useState } from 'react';
import type { TimelineEvent } from '../types/incident';
import { exportToMarkdown } from '../utils/markdownExport';

interface ExportPanelProps {
  events: TimelineEvent[];
}

export default function ExportPanel({ events }: ExportPanelProps) {
  const [copied, setCopied] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  if (events.length === 0) return null;

  const markdown = exportToMarkdown(events);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = markdown;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'incident-timeline.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="export-panel">
      <h3>📤 Export</h3>
      <div className="export-actions">
        <button className="btn btn-primary" onClick={handleCopy}>
          {copied ? '✅ Copied!' : '📋 Copy Markdown'}
        </button>
        <button className="btn btn-secondary" onClick={handleDownload}>
          💾 Download .md
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setShowPreview(!showPreview)}
        >
          {showPreview ? '🔽 Hide Preview' : '👁️ Preview Markdown'}
        </button>
      </div>
      {showPreview && (
        <pre className="markdown-preview">{markdown}</pre>
      )}
    </div>
  );
}
