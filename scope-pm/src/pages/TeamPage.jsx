import useStore from '../store/useStore';
import Avatar from '../components/ui/Avatar';
import { RoleBadge } from '../components/ui/Badge';
import { memberWorkload } from '../utils/helpers';

export default function TeamPage() {
  const { teamMembers, tasks, projects, openMemberDetail, openModal } = useStore();

  const online = teamMembers.filter(m => m.presence === 'online').length;

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">👥 Team Members</div>
          <div className="sec-sub">{teamMembers.length} members · {online} online right now</div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => openModal('modalInvite')}>+ Invite Member</button>
      </div>

      <div className="dash-stats" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginBottom: 20 }}>
        <div className="stat-card"><div className="stat-label">Total Members</div><div className="stat-value">{teamMembers.length}</div></div>
        <div className="stat-card"><div className="stat-label">Online Now</div><div className="stat-value" style={{ color: 'var(--green)' }}>{online}</div></div>
        <div className="stat-card"><div className="stat-label">Admins</div><div className="stat-value">{teamMembers.filter(m => m.role === 'admin').length}</div></div>
        <div className="stat-card"><div className="stat-label">Viewers</div><div className="stat-value" style={{ color: 'var(--muted)' }}>{teamMembers.filter(m => m.role === 'viewer').length}</div></div>
      </div>

      <div className="agent-suggest mb-3">
        <strong>🤖 Workload Agent — Live</strong>
        Ray Tran has <strong>6 high-priority tasks</strong> due this week. Jonathan Teo's workload dropped — consider redistributing 2 tasks from Ray.{' '}
        <a href="#" onClick={e => e.preventDefault()} style={{ color: 'var(--purple)', textDecoration: 'underline' }}>View suggestion →</a>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 14 }}>
        {teamMembers.map(m => {
          const wl = memberWorkload(m.name, tasks);
          const projs = projects.filter(p => p.stakeholders.includes(m.name));
          const wlCls = wl.pct > 75 ? 'wl-high' : wl.pct > 40 ? 'wl-med' : 'wl-low';
          const presColor = m.presence === 'online' ? 'var(--green)' : m.presence === 'away' ? 'var(--amber)' : '#d1d5db';
          return (
            <div className="proj-card" key={m.id} onClick={() => openMemberDetail(m.id)}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, marginBottom: 12 }}>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <Avatar name={m.name} size={42} />
                  <div className={`presence presence-${m.presence}`} style={{ width: 10, height: 10, bottom: 0, right: 0, border: '2px solid #fff' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.name}</div>
                  <div className="text-xs text-muted" style={{ marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.title}</div>
                  <div style={{ marginTop: 5, display: 'flex', alignItems: 'center', gap: 5 }}>
                    <RoleBadge role={m.role} />
                    <span className="text-xs text-muted">{m.dept}</span>
                  </div>
                </div>
              </div>
              <div className="divider" style={{ margin: '8px 0' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 10 }}>
                <div style={{ background: '#f9fafb', borderRadius: 7, padding: '7px 10px', textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800 }}>{wl.count}</div>
                  <div className="text-xs text-muted">open tasks</div>
                </div>
                <div style={{ background: '#f9fafb', borderRadius: 7, padding: '7px 10px', textAlign: 'center' }}>
                  <div style={{ fontSize: 18, fontWeight: 800 }}>{projs.length}</div>
                  <div className="text-xs text-muted">projects</div>
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span className="text-xs text-muted">Workload</span>
                  <span className="text-xs" style={{ color: presColor, fontWeight: 600 }}>
                    {wl.pct > 75 ? 'High load' : wl.pct > 40 ? 'Medium' : 'Light'}
                  </span>
                </div>
                <div className="workload-bar">
                  <div className={`${wlCls} workload-fill`} style={{ width: `${wl.pct}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="divider" />
      <div className="panel" style={{ background: 'var(--bg)' }}>
        <div className="panel-title">⚙ Roles &amp; Permissions</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            ['admin', '🔑', 'Full access — create/delete goals, projects, tasks; manage team members; access all integrations.', 'var(--amber-l)'],
            ['member', '✏', 'Can create and edit tasks/projects they are stakeholders on. Cannot manage team or delete goals.', 'var(--primary-l)'],
            ['viewer', '👁', 'Read-only access to assigned projects. Can comment but not create or edit.', '#f3f4f6'],
          ].map(([role, icon, desc, bg]) => (
            <div key={role} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px', background: bg, borderRadius: 8 }}>
              <span style={{ fontSize: 16 }}>{icon}</span>
              <div>
                <RoleBadge role={role} />
                <div className="text-xs text-muted" style={{ marginTop: 4 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
