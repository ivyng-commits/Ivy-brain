import useStore from '../store/useStore';
import Avatar from '../components/ui/Avatar';

export default function SlackInboxPage() {
  const { slackMessages, projects, convertSlackMessage, dismissSlackMessage, showToast, openModal } = useStore();

  const pending = slackMessages.filter(m => !m.converted).length;

  const editFirst = (msg) => {
    // Pre-fill task modal with the suggested task
    openModal('modalTask');
  };

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">💬 Slack Inbox</div>
          <div className="sec-sub">Messages flagged for task creation — via Slack Workflow</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => showToast('Opening Slack Workflow Builder…', '💬')}>⚙ Configure Workflow</button>
      </div>

      <div className="agent-suggest mb-3">
        <strong>💬 How it works</strong>
        In Slack, hover any message → click the ⚡ shortcut → "Create Scope Task". A modal appears pre-filled with the message text. Once submitted, the task lands here for you to review, assign &amp; confirm before it goes into the project.
        <br /><br />
        <span style={{ fontSize: 11, opacity: 0.8 }}>
          Backend: Slack Bolt app (Node.js) · OAuth scopes: <code>commands</code>, <code>chat:write</code>, <code>channels:read</code>, <code>messages.channels:read</code>
        </span>
      </div>

      <div className="panel mb-3" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px' }}>
        <div style={{ fontSize: 22 }}>💬</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>SafetyCulture Workspace</div>
          <div className="text-xs text-muted">Connected · safetyculture.slack.com · 3 channels monitored</div>
        </div>
        <span style={{ marginLeft: 'auto' }} className="tag tag-done">● Connected</span>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Pending — {pending} messages awaiting review</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {slackMessages.map(m => {
          const proj = m.suggestedProject ? projects.find(p => p.id === m.suggestedProject) : null;
          return (
            <div className="panel" key={m.id} style={{ padding: '14px 16px', opacity: m.converted ? 0.5 : 1 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <Avatar name={m.from} size={32} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{m.from}</span>
                    <span className="text-xs text-muted">{m.channel}</span>
                    <span className="text-xs text-muted" style={{ marginLeft: 'auto' }}>{m.time}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text)', lineHeight: 1.5, marginBottom: 10 }}>"{m.text}"</div>

                  {m.converted ? (
                    <span className="tag tag-done">✓ Task created</span>
                  ) : (
                    <>
                      <div style={{ background: '#f9fafb', border: '1.5px solid var(--border)', borderRadius: 8, padding: '10px 12px', marginBottom: 10 }}>
                        <div className="text-xs text-muted mb-1">🤖 Suggested task</div>
                        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 4 }}>{m.suggestedTask}</div>
                        <div className="text-xs text-muted">Project: {proj ? proj.title : '—'}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-primary btn-sm" onClick={() => { convertSlackMessage(m.id); showToast('Task created from Slack message!', '✅'); }}>
                          ✅ Create Task
                        </button>
                        <button className="btn btn-ghost btn-sm" onClick={() => editFirst(m)}>✏ Edit first</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => { dismissSlackMessage(m.id); showToast('Message dismissed', '✕'); }}>✕ Dismiss</button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="divider" />
      <div className="panel" style={{ background: 'var(--bg)' }}>
        <div className="panel-title">⚙ Slack Workflow Setup Guide</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            ['1', 'Install Scope Slack App', 'Add to your Slack workspace via /install. Requires admin approval.', 'var(--primary-l)'],
            ['2', 'Enable Message Shortcut', 'In Slack App settings → Interactivity → add shortcut "Create Scope Task" on messages.', 'var(--amber-l)'],
            ['3', 'Configure webhook', 'Point the shortcut payload to POST /api/slack/actions on your backend.', 'var(--green-l)'],
            ['4', 'Map channels to projects', 'In Scope Settings → Slack → assign #channels to default projects for auto-routing.', 'var(--purple-l)'],
          ].map(([n, title, desc, bg]) => (
            <div key={n} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px', background: bg, borderRadius: 8 }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--text)', color: '#fff', fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{n}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{title}</div>
                <div className="text-xs text-muted mt-1">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
