import useStore from '../store/useStore';
import Avatar from '../components/ui/Avatar';
import { priorityTag, statusPill, formatDate } from '../utils/helpers';

const PRIORITY_ORDER = { High: 0, Medium: 1, Low: 2 };

export default function AllTasksPage() {
  const { tasks, projects, openTaskDetail, openModal } = useStore();
  const sorted = [...tasks].sort((a, b) => (PRIORITY_ORDER[a.priority] ?? 2) - (PRIORITY_ORDER[b.priority] ?? 2));

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">All Tasks</div>
          <div className="sec-sub">{tasks.length} tasks across all projects</div>
        </div>
        <button className="btn btn-primary btn-sm" onClick={() => openModal('modalTask')}>＋ New Task</button>
      </div>

      <div className="list-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Assignee</th>
              <th>Due</th>
              <th>Priority</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map(t => {
              const proj = projects.find(p => p.id === t.projectId);
              return (
                <tr key={t.id} onClick={() => openTaskDetail(t.id)}>
                  <td style={{ fontWeight: 500 }}>{t.title}</td>
                  <td style={{ color: 'var(--muted)', fontSize: 12 }}>{proj ? proj.title : '—'}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <Avatar name={t.assignee} size={22} /> {t.assignee.split(' ')[0]}
                    </div>
                  </td>
                  <td style={{ color: 'var(--muted)' }}>{formatDate(t.due)}</td>
                  <td>{priorityTag(t.priority)}</td>
                  <td>{statusPill(t.status)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
