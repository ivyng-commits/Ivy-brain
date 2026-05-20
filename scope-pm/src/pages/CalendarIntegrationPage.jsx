import useStore from '../store/useStore';
import Avatar from '../components/ui/Avatar';

export default function CalendarIntegrationPage() {
  const { calEvents, projects, assignCalEvent, unassignCalEvent, dismissCalEvent, openModal, showToast } = useStore();

  const openTranscriptForEvent = (ev) => {
    openModal('modalTranscript');
  };

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">📅 Google Calendar</div>
          <div className="sec-sub">Meetings auto-matched to projects — powered by AI</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={() => showToast('Opening Google OAuth…', '📅')}>+ Connect Calendar</button>
      </div>

      <div className="agent-suggest mb-3">
        <strong>🤖 How it works</strong>
        Google Calendar sends a push notification to the backend when events are created or updated. An agent reads the event title, description &amp; attendees, then matches it to the most relevant project using keyword + attendee matching. You can confirm, override, or dismiss each suggestion.
        <br /><br />
        <span style={{ fontSize: 11, opacity: 0.8 }}>
          API: Google Calendar API v3 · Push notifications via <code>events.watch</code> · OAuth2 scopes: <code>calendar.readonly</code>
        </span>
      </div>

      <div className="panel mb-3" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '12px 16px' }}>
        <div style={{ fontSize: 22 }}>📅</div>
        <div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>ivy.ng@safetyculture.io</div>
          <div className="text-xs text-muted">Google Calendar · syncing every 5 min · {calEvents.length} events this week</div>
        </div>
        <span style={{ marginLeft: 'auto' }} className="tag tag-done">● Connected</span>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Today — 15 May 2026</div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
        {calEvents.map(ev => {
          const proj = ev.assignedProject ? projects.find(p => p.id === ev.assignedProject) : null;
          const suggested = ev.suggestedProject ? projects.find(p => p.id === ev.suggestedProject) : null;
          const isToday = ev.date === '2026-05-15';
          const borderCol = ev.assignedProject ? 'var(--green)' : isToday ? 'var(--primary)' : 'var(--border)';

          const override = () => {
            const input = window.prompt('Enter project name to assign:\n' + projects.map((p, i) => `${i + 1}. ${p.title}`).join('\n'));
            if (!input) return;
            const matched = projects.find(p => p.title.toLowerCase().includes(input.toLowerCase()));
            if (matched) { assignCalEvent(ev.id, matched.id); showToast('Meeting assigned to project!', '📅'); }
            else showToast('No matching project found', '⚠');
          };

          return (
            <div className="panel" key={ev.id} style={{ padding: '14px 16px', borderLeft: `3px solid ${borderCol}` }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                <div style={{ textAlign: 'center', minWidth: 44 }}>
                  <div style={{ fontSize: 18 }}>📅</div>
                  <div className="text-xs text-muted" style={{ marginTop: 2 }}>{ev.time.split('–')[0]}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
                    <span style={{ fontSize: 13, fontWeight: 700 }}>{ev.title}</span>
                    <span className="text-xs text-muted">{ev.time}</span>
                    {!isToday && <span className="text-xs text-muted">{ev.date}</span>}
                  </div>

                  <div className="flex gap-2 mb-2" style={{ flexWrap: 'wrap' }}>
                    {ev.attendees.map(a => (
                      <div key={a} className="flex items-center gap-1 text-xs text-muted">
                        <Avatar name={a} size={18} /> {a.split(' ')[0]}
                      </div>
                    ))}
                  </div>

                  {ev.assignedProject ? (
                    <>
                      <div className="flex items-center gap-2 text-sm" style={{ color: 'var(--green)' }}>
                        <span>✓</span>
                        <span style={{ fontWeight: 600 }}>Assigned: {proj?.title}</span>
                        <button className="btn btn-ghost btn-sm" style={{ marginLeft: 'auto', fontSize: 10 }} onClick={() => { unassignCalEvent(ev.id); }}>
                          Change
                        </button>
                      </div>
                      <button className="btn btn-agent btn-sm mt-2" onClick={() => openTranscriptForEvent(ev)}>
                        🤖 Upload transcript for this meeting
                      </button>
                    </>
                  ) : ev.suggestedProject ? (
                    <>
                      <div style={{ background: '#f9fafb', border: '1.5px solid var(--border)', borderRadius: 8, padding: '10px 12px', marginBottom: 10 }}>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs text-muted">🤖 AI-matched project</span>
                          <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--green)', fontWeight: 700 }}>{ev.matchScore}% confidence</span>
                        </div>
                        <div style={{ fontSize: 13, fontWeight: 600 }}>{suggested?.title}</div>
                      </div>
                      <div className="flex gap-2" style={{ flexWrap: 'wrap' }}>
                        <button className="btn btn-primary btn-sm" onClick={() => { assignCalEvent(ev.id, ev.suggestedProject); showToast('Meeting assigned to project!', '📅'); }}>
                          ✓ Confirm
                        </button>
                        <button className="btn btn-ghost btn-sm" onClick={override}>📁 Choose project</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => dismissCalEvent(ev.id)}>✕ Not related</button>
                      </div>
                    </>
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span>No project match found</span>
                      <button className="btn btn-ghost btn-sm" onClick={override}>Assign manually</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="panel" style={{ background: 'var(--bg)' }}>
        <div className="panel-title">⚙ Calendar Integration Setup</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            ['1', 'Google OAuth2', 'User authorises via Google OAuth. Backend stores refresh token securely. Scopes: calendar.readonly.', 'var(--primary-l)'],
            ['2', 'Push notifications', 'Call events.watch with a webhook URL. Google sends a POST when any event changes (new meeting, update, cancellation).', 'var(--amber-l)'],
            ['3', 'AI project matching', 'On each new/updated event: extract title + description + attendee emails → run against project names + stakeholder lists → score matches → surface top result above 80% confidence.', 'var(--purple-l)'],
            ['4', 'Post-meeting trigger', 'When meeting end time passes: auto-prompt to upload transcript. If Google Meet was used and recording exists in Drive, fetch it automatically.', 'var(--green-l)'],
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
