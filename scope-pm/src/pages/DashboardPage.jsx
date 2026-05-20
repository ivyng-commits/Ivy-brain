import useStore from '../store/useStore';
import { priorityTag, statusPill } from '../utils/helpers';

export default function DashboardPage() {
  const { goals, projects, tasks, setSelectedGoal, openTaskDetail } = useStore();

  const ip   = projects.filter(p => p.status === 'In progress').length;
  const ns   = projects.filter(p => p.status === 'Not started').length;
  const done = projects.filter(p => p.status === 'Done').length;
  const highT = tasks.filter(t => t.priority === 'High').length;

  const byP = { High: 0, Medium: 0, Low: 0 };
  tasks.forEach(t => { byP[t.priority] = (byP[t.priority] || 0) + 1; });

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">📊 Dashboard</div>
          <div className="sec-sub">Overview of all goals, projects &amp; tasks</div>
        </div>
      </div>

      <div className="dash-stats">
        <div className="stat-card">
          <div className="stat-label">Total Projects</div>
          <div className="stat-value">{projects.length}</div>
          <div className="stat-sub">across {goals.length} goals</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">In Progress</div>
          <div className="stat-value" style={{ color: 'var(--primary)' }}>{ip}</div>
          <div className="stat-sub">{projects.length ? Math.round(ip / projects.length * 100) : 0}% of projects</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Total Tasks</div>
          <div className="stat-value">{tasks.length}</div>
          <div className="stat-sub">{highT} high priority</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Done</div>
          <div className="stat-value" style={{ color: 'var(--green)' }}>{done}</div>
          <div className="stat-sub">project{done !== 1 ? 's' : ''} completed</div>
        </div>
      </div>

      <div className="dash-row dash-row-2">
        <div className="panel">
          <div className="panel-title">Projects by Status</div>
          {[['In progress', ip, 'pfill'], ['Not started', ns, 'pfill-a'], ['Done', done, 'pfill-g']].map(([label, val, cls]) => {
            const pct = projects.length ? Math.round(val / projects.length * 100) : 0;
            return (
              <div className="mb-2" key={label}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{label}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 700 }}>{val}</span>
                </div>
                <div className="pbar"><div className={cls} style={{ width: `${pct}%` }} /></div>
              </div>
            );
          })}
        </div>

        <div className="panel">
          <div className="panel-title">Tasks by Priority</div>
          {[['High', 'var(--red)'], ['Medium', 'var(--amber)'], ['Low', 'var(--green)']].map(([p, col]) => {
            const pct = tasks.length ? Math.round(byP[p] / tasks.length * 100) : 0;
            return (
              <div className="mb-2" key={p}>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm">{p}</span>
                  <span style={{ marginLeft: 'auto', fontSize: 12, fontWeight: 700 }}>{byP[p]}</span>
                </div>
                <div className="pbar"><div className="pfill" style={{ width: `${pct}%`, background: col }} /></div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="panel" style={{ marginBottom: 14 }}>
        <div className="panel-title">Goal Health</div>
        {goals.map(g => {
          const gProjs = projects.filter(p => p.goalId === g.id);
          const gDone = gProjs.filter(p => p.status === 'Done').length;
          const pct = gProjs.length ? Math.round(gDone / gProjs.length * 100) : 0;
          return (
            <div className="mb-3" style={{ cursor: 'pointer' }} key={g.id} onClick={() => setSelectedGoal(g.id)}>
              <div className="flex items-center gap-2 mb-1">
                <span style={{ fontSize: 13, fontWeight: 600 }}>{g.title}</span>
                <span className="text-xs text-muted" style={{ marginLeft: 'auto' }}>{gDone}/{gProjs.length} done</span>
              </div>
              <div className="pbar" style={{ height: 8 }}><div className="pfill" style={{ width: `${pct}%` }} /></div>
            </div>
          );
        })}
      </div>

      <div className="panel">
        <div className="panel-title">Recent Tasks <span>({Math.min(tasks.length, 8)} shown)</span></div>
        <div className="list-wrap" style={{ boxShadow: 'none' }}>
          <table>
            <thead>
              <tr><th>Task</th><th>Project</th><th>Priority</th><th>Status</th></tr>
            </thead>
            <tbody>
              {tasks.slice(0, 8).map(t => {
                const proj = projects.find(p => p.id === t.projectId);
                return (
                  <tr key={t.id} onClick={() => openTaskDetail(t.id)}>
                    <td style={{ fontWeight: 500 }}>{t.title}</td>
                    <td style={{ color: 'var(--muted)', fontSize: 12 }}>{proj ? proj.title : '—'}</td>
                    <td>{priorityTag(t.priority)}</td>
                    <td>{statusPill(t.status)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
