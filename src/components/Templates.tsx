import type { IncidentTemplate } from '../types/incident';

interface TemplatesProps {
  onLoad: (events: IncidentTemplate['events']) => void;
}

function makeTimestamp(baseDate: Date, offsetMinutes: number): string {
  return new Date(baseDate.getTime() + offsetMinutes * 60000).toISOString();
}

function getTemplates(): IncidentTemplate[] {
  const now = new Date();
  // Start 3 hours ago for realism
  const base = new Date(now.getTime() - 3 * 3600000);

  return [
    {
      name: '🔥 Service Outage',
      description: 'Complete service outage with detection → resolution',
      events: [
        {
          timestamp: makeTimestamp(base, 0),
          title: 'Monitoring alert triggered',
          description:
            'Automated alerts fired for elevated 5xx error rates on the API gateway. Error rate exceeded 15% threshold.',
          severity: 'critical',
          category: 'detection',
        },
        {
          timestamp: makeTimestamp(base, 8),
          title: 'On-call engineer acknowledged',
          description:
            'On-call engineer received page and began investigation. Initial triage started.',
          severity: 'info',
          category: 'communication',
        },
        {
          timestamp: makeTimestamp(base, 22),
          title: 'Root cause identified',
          description:
            'Database connection pool exhaustion caused by a misconfigured query timeout. Connections were not being released properly.',
          severity: 'warning',
          category: 'investigation',
        },
        {
          timestamp: makeTimestamp(base, 45),
          title: 'Temporary fix applied',
          description:
            'Increased connection pool size and restarted affected service instances. Error rates began to decrease.',
          severity: 'warning',
          category: 'mitigation',
        },
        {
          timestamp: makeTimestamp(base, 90),
          title: 'Permanent fix deployed',
          description:
            'Deployed query timeout configuration fix and connection pool monitoring. All services restored to normal operation.',
          severity: 'resolved',
          category: 'resolution',
        },
        {
          timestamp: makeTimestamp(base, 100),
          title: 'Postmortem scheduled',
          description:
            'Incident postmortem meeting scheduled for next business day. Action items documented.',
          severity: 'info',
          category: 'communication',
        },
      ],
    },
    {
      name: '📊 Data Integrity Issue',
      description: 'Data corruption or inconsistency incident',
      events: [
        {
          timestamp: makeTimestamp(base, 0),
          title: 'Data inconsistency reported',
          description:
            'Support team reported customer complaints about incorrect account balances displayed in the dashboard.',
          severity: 'warning',
          category: 'detection',
        },
        {
          timestamp: makeTimestamp(base, 15),
          title: 'Data audit initiated',
          description:
            'Engineering team began auditing recent data migration scripts. Comparison queries running against backup.',
          severity: 'info',
          category: 'investigation',
        },
        {
          timestamp: makeTimestamp(base, 60),
          title: 'Faulty migration script identified',
          description:
            'A batch update script had an off-by-one error affecting records processed after midnight UTC.',
          severity: 'critical',
          category: 'investigation',
        },
        {
          timestamp: makeTimestamp(base, 75),
          title: 'Affected records quarantined',
          description:
            'Flagged 2,340 affected records and disabled the faulty migration job. Dashboard shows corrected values from backup.',
          severity: 'warning',
          category: 'mitigation',
        },
        {
          timestamp: makeTimestamp(base, 150),
          title: 'Data restored from backup',
          description:
            'All affected records restored to correct values. Integrity checks passing. Migration script fixed and tested.',
          severity: 'resolved',
          category: 'resolution',
        },
      ],
    },
    {
      name: '🔒 Security Incident',
      description: 'Security breach or vulnerability response',
      events: [
        {
          timestamp: makeTimestamp(base, 0),
          title: 'Suspicious activity detected',
          description:
            'SIEM flagged unusual login patterns from multiple geographic locations for a single service account.',
          severity: 'critical',
          category: 'detection',
        },
        {
          timestamp: makeTimestamp(base, 5),
          title: 'Security team engaged',
          description:
            'Security operations center (SOC) activated incident response protocol. Affected service account disabled.',
          severity: 'warning',
          category: 'communication',
        },
        {
          timestamp: makeTimestamp(base, 30),
          title: 'Blast radius assessed',
          description:
            'Investigation confirmed the compromised account had read-only access. No data exfiltration evidence found in logs.',
          severity: 'warning',
          category: 'investigation',
        },
        {
          timestamp: makeTimestamp(base, 45),
          title: 'Credentials rotated',
          description:
            'All service account credentials rotated. MFA enforced on all service accounts. Access logs under continuous monitoring.',
          severity: 'info',
          category: 'mitigation',
        },
        {
          timestamp: makeTimestamp(base, 120),
          title: 'Incident contained and closed',
          description:
            'Full forensic analysis complete. Root cause: leaked credentials in a deprecated config file. File removed, repo history cleaned.',
          severity: 'resolved',
          category: 'resolution',
        },
      ],
    },
  ];
}

export default function Templates({ onLoad }: TemplatesProps) {
  const templates = getTemplates();

  return (
    <div className="templates-panel">
      <h3>📋 Templates</h3>
      <div className="templates-grid">
        {templates.map((t) => (
          <button
            key={t.name}
            className="template-card"
            onClick={() => onLoad(t.events)}
          >
            <span className="template-name">{t.name}</span>
            <span className="template-desc">{t.description}</span>
            <span className="template-count">{t.events.length} events</span>
          </button>
        ))}
      </div>
    </div>
  );
}
