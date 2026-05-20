import useStore from '../../store/useStore';
import Avatar from '../ui/Avatar';
import { priorityTag, effortTag, formatDate } from '../../utils/helpers';

const COLS = ['Not started', 'In progress', 'Done'];

export default function KanbanView() {
  const { tasks, selectedProjectId, openTaskDetail, openModal } = useStore();
  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId);

  return (
    <div className="kanban">
      {COLS.map(col => {
        const colTasks = projectTasks.filter(t => t.status === col);
        const dotCls = col === 'In progress' ? 'sd-ip' : col === 'Done' ? 'sd-done' : 'sd-ns';
        return (
          <div className="k-col" key={col}>
            <div className="k-col-head">
              <span className={`sdot ${dotCls}`} />
              <span className="k-col-title">{col}</span>
              <span className="k-count">{colTasks.length}</span>
              <button className="k-add-col" onClick={() => openModal('modalTask')}>＋</button>
            </div>
            <div className="k-cards">
              {colTasks.map(t => (
                <div className="task-card" key={t.id} onClick={() => openTaskDetail(t.id)}>
                  <div className="tc-title">{t.title}</div>
                  <div className="tc-meta">
                    {priorityTag(t.priority)}
                    {effortTag(t.effort)}
                    <Avatar name={t.assignee} size={22} />
                    <span className="tc-date">{formatDate(t.due)}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="k-ghost" onClick={() => openModal('modalTask')}>＋ Add task</button>
          </div>
        );
      })}

      {/* Agent tip */}
      <div style={{ width: 220, minWidth: 220 }}>
        <div className="agent-suggest" style={{ margin: 0 }}>
          <strong>🤖 Agent tip</strong>
          Have a meeting transcript? Let the agent extract tasks automatically.
          <br /><br />
          <button className="btn btn-agent btn-sm" style={{ width: '100%', justifyContent: 'center' }} onClick={() => openModal('modalTranscript')}>
            Upload Transcript
          </button>
        </div>
      </div>
    </div>
  );
}
