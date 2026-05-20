import useStore from '../store/useStore';
import Avatar from '../components/ui/Avatar';

const TYPE_ICON = { task: '✅', project: '📁', transcript: '🎙', goal: '🎯', system: '⚡', assign: '👤' };

export default function ActivityPage() {
  const { activityFeed, teamMembers, projects, setSelectedProject } = useStore();

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">⚡ Team Activity</div>
          <div className="sec-sub">Real-time log of everything happening across Scope</div>
        </div>
      </div>

      <div className="panel mb-3" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', animation: 'pulse 1.5s infinite' }} />
        <span className="text-sm" style={{ fontWeight: 600 }}>Live — updates automatically via WebSocket</span>
        <span className="text-xs text-muted" style={{ marginLeft: 'auto' }}>Connected · SafetyCulture workspace</span>
      </div>

      <div className="panel">
        <div className="panel-title">Recent Activity <span>({activityFeed.length} events)</span></div>
        {activityFeed.map(a => {
          const member = teamMembers.find(m => m.id === a.userId) || { name: a.userId, presence: 'offline' };
          const proj = a.projectId ? projects.find(p => p.id === a.projectId) : null;
          const icon = TYPE_ICON[a.targetType] || '📌';
          return (
            <div className="activity-item" key={a.id}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <Avatar name={member.name} size={32} />
                <div className={`presence presence-${member.presence}`} style={{ width: 8, height: 8, bottom: 0, right: 0, border: '2px solid #fff' }} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div className="activity-text">
                  <span style={{ fontWeight: 700 }}>{member.name}</span>{' '}{a.action}{' '}
                  <button
                    className="activity-link"
                    onClick={() => proj && setSelectedProject(a.projectId)}
                  >
                    {icon} {a.target}
                  </button>
                  {proj && <span className="text-muted"> in {proj.title}</span>}
                </div>
                <div className="activity-time">{a.time}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="divider" />
      <div className="panel" style={{ background: 'var(--bg)' }}>
        <div className="panel-title">⚙ Real-time Architecture</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            ['WebSocket connection', "When a user opens Scope, the frontend connects to a Socket.io server. Each user joins rooms for their workspaces and projects.", 'var(--primary-l)'],
            ['Event broadcasting', 'Any mutation (task created, status changed, member added) triggers an event emitted to all connected users in that workspace room.', 'var(--amber-l)'],
            ['Optimistic updates', "The UI updates immediately on the actor's screen (optimistic). The server confirms and broadcasts to everyone else.", 'var(--green-l)'],
            ['Activity log', 'Every event is also written to the activity_log table for persistent history and audit trail.', 'var(--purple-l)'],
          ].map(([title, desc, bg]) => (
            <div key={title} style={{ padding: '10px 12px', background: bg, borderRadius: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 3 }}>{title}</div>
              <div className="text-xs text-muted">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
