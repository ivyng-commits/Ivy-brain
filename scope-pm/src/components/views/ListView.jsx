import useStore from '../../store/useStore';
import Avatar from '../ui/Avatar';
import { priorityTag, effortTag, statusPill, formatDate } from '../../utils/helpers';

export default function ListView() {
  const { tasks, selectedProjectId, openTaskDetail, openModal } = useStore();
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId);

  return (
    <>
      <div className="list-wrap">
        <table>
          <thead>
            <tr>
              <th>Task</th>
              <th>Assignee</th>
              <th>Due</th>
              <th>Priority</th>
              <th>Effort</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {projectTasks.length === 0 && (
              <tr>
                <td colSpan={6}>
                  <div className="empty">
                    <div className="empty-icon">📋</div>
                    <h3>No tasks yet</h3>
                    <p>Add tasks to this project</p>
                  </div>
                </td>
              </tr>
            )}
            {projectTasks.map(t => (
              <tr key={t.id} onClick={() => openTaskDetail(t.id)}>
                <td style={{ fontWeight: 500 }}>{t.title}</td>
                <td>
                  <div className="flex items-center gap-2">
                    <Avatar name={t.assignee} size={22} /> {t.assignee}
                  </div>
                </td>
                <td style={{ color: 'var(--muted)' }}>{formatDate(t.due)}</td>
                <td>{priorityTag(t.priority)}</td>
                <td>{effortTag(t.effort)}</td>
                <td>{statusPill(t.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 14 }}>
        <button className="btn btn-ghost btn-sm" onClick={() => openModal('modalTask')}>＋ Add Task</button>
      </div>
    </>
  );
}
