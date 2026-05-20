import useStore from '../store/useStore';
import Avatar from '../components/ui/Avatar';
import ProgressBar from '../components/ui/ProgressBar';
import { priorityTag } from '../utils/helpers';

export default function GoalPage() {
  const { goals, projects, tasks, selectedGoalId, setSelectedProject, openModal } = useStore();
  const goal = goals.find(g => g.id === selectedGoalId);
  if (!goal) return null;

  const gProjs = projects.filter(p => p.goalId === goal.id);
  const ip   = gProjs.filter(p => p.status === 'In progress').length;
  const done = gProjs.filter(p => p.status === 'Done').length;

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">🎯 {goal.title}</div>
          <div className="sec-sub">{gProjs.length} projects · {ip} in progress · owner: {goal.owner}</div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => openModal('modalProject')}>＋ Add Project</button>
      </div>

      <div className="dash-stats" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 20 }}>
        <div className="stat-card"><div className="stat-label">Projects</div><div className="stat-value">{gProjs.length}</div></div>
        <div className="stat-card"><div className="stat-label">In Progress</div><div className="stat-value" style={{ color: 'var(--primary)' }}>{ip}</div></div>
        <div className="stat-card"><div className="stat-label">Done</div><div className="stat-value" style={{ color: 'var(--green)' }}>{done}</div></div>
      </div>

      <div className="proj-grid">
        {gProjs.map(p => {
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
              <div className="flex items-center gap-2 text-xs text-muted mt-1">
                <span className={`sdot ${statusCls}`} />{p.status}
              </div>
              <ProgressBar pct={pct} />
              <div className="proj-card-footer">
                <div className="avatar-stack">
                  {p.stakeholders.slice(0, 4).map(s => <Avatar key={s} name={s} size={22} />)}
                </div>
                <div style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--muted)' }}>{ptasks.length} tasks</div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
