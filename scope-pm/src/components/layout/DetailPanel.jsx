import useStore from '../../store/useStore';
import Avatar from '../ui/Avatar';
import { priorityTag, effortTag, statusPill, formatDate, memberWorkload } from '../../utils/helpers';
import { RoleBadge } from '../ui/Badge';

function TaskDetail({ task }) {
  const { projects, updateTaskStatus, deleteTask, setSelectedProject, showToast } = useStore();
  const proj = projects.find(p => p.id === task.projectId);

  const handleStatus = (s) => {
    updateTaskStatus(task.id, s);
    showToast(`Status updated to "${s}"`, '✅');
  };

  const handleDelete = () => {
    if (!window.confirm('Delete this task?')) return;
    deleteTask(task.id);
    showToast('Task deleted', '🗑');
  };

  return (
    <>
      <div className="agent-suggest">
        <strong>🤖 Agent: Priority Score</strong>
        Based on deadline proximity + assignee load, this task scores <strong>8.2/10</strong> urgency. Recommended: action this week.
      </div>

      <div className="dp-field">
        <div className="dp-field-label">Status</div>
        <div>{statusPill(task.status)}</div>
        <div className="flex gap-2 mt-2">
          {['Not started', 'In progress', 'Done'].map(s => (
            <button key={s} className="btn btn-ghost btn-sm" onClick={() => handleStatus(s)}>{s}</button>
          ))}
        </div>
      </div>

      <div className="divider" />

      <div className="dp-field">
        <div className="dp-field-label">Project</div>
        <div
          className="dp-field-val"
          style={{ cursor: 'pointer', color: 'var(--primary)' }}
          onClick={() => setSelectedProject(task.projectId)}
        >
          {proj ? proj.title : '—'}
        </div>
      </div>

      <div className="dp-field">
        <div className="dp-field-label">Assignee</div>
        <div className="dp-field-val flex items-center gap-2">
          <Avatar name={task.assignee} size={26} /> {task.assignee}
        </div>
      </div>

      <div className="dp-field">
        <div className="dp-field-label">Due Date</div>
        <div className="dp-field-val">{formatDate(task.due)}</div>
      </div>

      <div className="dp-field">
        <div className="dp-field-label">Priority</div>
        <div className="dp-field-val">{priorityTag(task.priority)}</div>
      </div>

      <div className="dp-field">
        <div className="dp-field-label">Effort</div>
        <div className="dp-field-val">{effortTag(task.effort)}</div>
      </div>

      {task.notes && (
        <div className="dp-field">
          <div className="dp-field-label">Notes</div>
          <div className="dp-field-val text-sm">{task.notes}</div>
        </div>
      )}

      <div className="divider" />
      <button className="btn btn-danger btn-sm" onClick={handleDelete}>🗑 Delete task</button>
    </>
  );
}

function TranscriptDetail({ transcript }) {
  const { projects, setSelectedProject } = useStore();
  const proj = projects.find(p => p.id === transcript.projectId);

  return (
    <>
      <div className="dp-field">
        <div className="dp-field-label">Date</div>
        <div className="dp-field-val">{transcript.date}</div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Duration</div>
        <div className="dp-field-val">{transcript.duration}</div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Participants</div>
        <div className="dp-field-val flex gap-2 flex-wrap mt-1">
          {transcript.participants.map(p => <Avatar key={p} name={p} size={24} />)}
        </div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Project</div>
        <div
          className="dp-field-val"
          style={{ color: 'var(--primary)', cursor: 'pointer' }}
          onClick={() => proj && setSelectedProject(transcript.projectId)}
        >
          {proj ? proj.title : '—'}
        </div>
      </div>
      <div className="divider" />
      <div className="agent-box" style={{ margin: 0 }}>
        <div className="agent-box-title">🤖 Agent Output</div>
        {transcript.decisions?.length > 0 && (
          <div className="extracted-section">
            <div className="extracted-title">📌 Decisions</div>
            {transcript.decisions.map((d, i) => (
              <div key={i} className="extracted-item"><span className="ei-icon">📌</span>{d}</div>
            ))}
          </div>
        )}
        {transcript.actionItems?.length > 0 && (
          <div className="extracted-section">
            <div className="extracted-title">✅ Tasks Created</div>
            {transcript.actionItems.map((a, i) => (
              <div key={i} className="extracted-item"><span className="ei-icon">✅</span>{a}</div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

function MemberDetail({ member }) {
  const { tasks, projects, setSelectedProject, updateMemberRole, showToast } = useStore();
  const wl = memberWorkload(member.name, tasks);
  const projs = projects.filter(p => p.stakeholders.includes(member.name));
  const memberTasks = tasks.filter(t => t.assignee === member.name);
  const wlCls = wl.pct > 75 ? 'wl-high' : wl.pct > 40 ? 'wl-med' : 'wl-low';

  const changeRole = () => {
    const newRole = window.prompt(`Change role for ${member.name}:\nType: admin, member, or viewer`);
    if (['admin', 'member', 'viewer'].includes(newRole)) {
      updateMemberRole(member.id, newRole);
      showToast(`${member.name} is now ${newRole}`, '✅');
    }
  };

  return (
    <>
      <div className="dp-field">
        <div className="dp-field-label">Role</div>
        <div><RoleBadge role={member.role} /></div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Title</div>
        <div className="dp-field-val">{member.title}</div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Department</div>
        <div className="dp-field-val">{member.dept}</div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Email</div>
        <div className="dp-field-val text-sm" style={{ color: 'var(--primary)' }}>{member.email}</div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Presence</div>
        <div className="dp-field-val flex items-center gap-2">
          <div className={`presence presence-${member.presence}`} style={{ position: 'relative', width: 8, height: 8, border: 'none' }} />
          {member.presence}
        </div>
      </div>
      <div className="divider" />
      <div className="dp-field">
        <div className="dp-field-label">Workload</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <span className="text-xs text-muted">{wl.count} open tasks · effort score {wl.effort}/9</span>
          <span className="text-xs" style={{ fontWeight: 700 }}>{wl.pct}%</span>
        </div>
        <div className="workload-bar" style={{ height: 7 }}>
          <div className={`${wlCls} workload-fill`} style={{ width: `${wl.pct}%` }} />
        </div>
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Assigned Tasks ({memberTasks.length})</div>
        {memberTasks.slice(0, 5).map(t => (
          <div key={t.id} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: '1px solid #f9fafb', fontSize: 12 }}>
            <span className={`sdot ${t.status === 'In progress' ? 'sd-ip' : t.status === 'Done' ? 'sd-done' : 'sd-ns'}`} />
            <span style={{ flex: 1 }}>{t.title}</span>
            {priorityTag(t.priority)}
          </div>
        ))}
        {memberTasks.length === 0 && <div className="text-xs text-muted">No tasks assigned</div>}
      </div>
      <div className="dp-field">
        <div className="dp-field-label">Stakeholder on Projects ({projs.length})</div>
        {projs.slice(0, 5).map(p => (
          <div
            key={p.id}
            style={{ fontSize: 12, padding: '4px 0', borderBottom: '1px solid #f9fafb', cursor: 'pointer', color: 'var(--primary)' }}
            onClick={() => setSelectedProject(p.id)}
          >
            {p.title}
          </div>
        ))}
        {projs.length === 0 && <div className="text-xs text-muted">No projects</div>}
      </div>
      <div className="divider" />
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button className="btn btn-ghost btn-sm" onClick={() => showToast(`Message sent to ${member.name} via Slack`, '💬')}>💬 Slack</button>
        <button className="btn btn-ghost btn-sm" onClick={changeRole}>✏ Change Role</button>
      </div>
    </>
  );
}

export default function DetailPanel() {
  const { detailTask, detailTranscript, detailMember, tasks, transcripts, teamMembers, closeDetail } = useStore();

  const isOpen = detailTask || detailTranscript || detailMember;

  const task = detailTask ? tasks.find(t => t.id === detailTask) : null;
  const transcript = detailTranscript ? transcripts.find(t => t.id === detailTranscript) : null;
  const member = detailMember ? teamMembers.find(m => m.id === detailMember) : null;

  const getTitle = () => {
    if (task) return task.title;
    if (transcript) return `🎙 ${transcript.title}`;
    if (member) return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <Avatar name={member.name} size={32} /> {member.name}
      </div>
    );
    return '';
  };

  return (
    <div className={`detail-panel ${isOpen ? 'open' : ''}`}>
      <div className="dp-head">
        <div style={{ fontSize: 14, fontWeight: 700, flex: 1, lineHeight: 1.3 }}>{getTitle()}</div>
        <button className="dp-close" onClick={closeDetail}>✕</button>
      </div>
      <div className="dp-body">
        {task && <TaskDetail task={task} />}
        {transcript && <TranscriptDetail transcript={transcript} />}
        {member && <MemberDetail member={member} />}
      </div>
    </div>
  );
}
