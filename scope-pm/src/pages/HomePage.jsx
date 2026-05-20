import useStore from '../store/useStore';
import Avatar from '../components/ui/Avatar';
import ProgressBar from '../components/ui/ProgressBar';
import { priorityTag } from '../utils/helpers';

export default function HomePage() {
  const { goals, projects, tasks, setSelectedGoal, setSelectedProject, setPage, openModal } = useStore();

  const ip   = projects.filter(p => p.status === 'In progress').length;
  const ns   = projects.filter(p => p.status === 'Not started').length;
  const done = projects.filter(p => p.status === 'Done').length;
  const highTasks = tasks.filter(t => t.priority === 'High' && t.status !== 'Done').length;

  const today = new Date().toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' });

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">👋 Good work, Ivy</div>
          <div className="sec-sub">Here's what's on your plate — {today}</div>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-ghost btn-sm" onClick={() => setPage('dashboard')}>📊 Dashboard</button>
          <button className="btn btn-primary btn-sm" onClick={() => openModal('modalTask')}>＋ New Task</button>
        </div>
      </div>

      <div className="dash-stats">
        <div className="stat-card">
          <div className="stat-label">Total Projects</div>
          <div className="stat-value">{projects.length}</div>
          <div className="stat-sub">{ip} in progress · {ns} not started</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">In Progress</div>
          <div className="stat-value" style={{ color: 'var(--primary)' }}>{ip}</div>
          <div className="stat-sub">across {goals.length} goals</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Open Tasks</div>
          <div className="stat-value">{tasks.length}</div>
          <div className="stat-sub">{highTasks} high priority</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Completed</div>
          <div className="stat-value" style={{ color: 'var(--green)' }}>{done}</div>
          <div className="stat-sub">project{done !== 1 ? 's' : ''} done</div>
        </div>
      </div>

      <div className="agent-suggest mb-3">
        <strong>🤖 Agent Suggestion</strong>
        {highTasks} high-priority tasks are open. Consider running the{' '}
        <a href="#" onClick={e => { e.preventDefault(); setPage('transcripts'); }} style={{ color: 'var(--purple)', textDecoration: 'underline' }}>
          Transcript Agent
        </a>{' '}
        on your recent meetings to auto-create follow-up tasks.
      </div>

      {goals.map(g => {
        const gProjs = projects.filter(p => p.goalId === g.id);
        return (
          <div className="mb-3" key={g.id}>
            <div className="sec-head" style={{ marginBottom: 12 }}>
              <div
                className="sec-title"
                style={{ fontSize: 15, cursor: 'pointer' }}
                onClick={() => setSelectedGoal(g.id)}
              >
                {g.title}
              </div>
              <button className="btn btn-ghost btn-sm" onClick={() => setSelectedGoal(g.id)}>View all →</button>
            </div>
            <div className="proj-grid">
              {gProjs.slice(0, 4).map(p => {
                const ptasks = tasks.filter(t => t.projectId === p.id);
                const doneT = ptasks.filter(t => t.status === 'Done').length;
                const pct = ptasks.length ? Math.round(doneT / ptasks.length * 100) : 0;
                const statusCls = p.status === 'In progress' ? 'sd-ip' : p.status === 'Done' ? 'sd-done' : 'sd-ns';
                return (
                  <div className="proj-card" key={p.id} onClick={() => setSelectedProject(p.id)}>
                    <div className="proj-card-head">
                      <div className="proj-card-title">{p.title}</div>
                      {priorityTag(p.priority)}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted">
                      <span className={`sdot ${statusCls}`} />{p.status}
                    </div>
                    <ProgressBar pct={pct} />
                    <div className="proj-card-footer">
                      <div className="avatar-stack">
                        {p.stakeholders.slice(0, 4).map(s => <Avatar key={s} name={s} size={22} />)}
                      </div>
                      <div style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--muted)' }}>
                        {ptasks.length} task{ptasks.length !== 1 ? 's' : ''}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </>
  );
}
