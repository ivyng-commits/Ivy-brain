import { useState, useRef } from 'react';
import useStore from '../../store/useStore';
import Avatar from '../ui/Avatar';
import PersonPicker from '../ui/PersonPicker';

export default function TaskModal() {
  const { modalTask, closeModal, projects, selectedProjectId, addTask, showToast } = useStore();
  const [title, setTitle] = useState('');
  const [projectId, setProjectId] = useState('');
  const [assignee, setAssignee] = useState('Ivy Ng');
  const [due, setDue] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [effort, setEffort] = useState('Average');
  const [notes, setNotes] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const assigneeBtnRef = useRef(null);

  const handleSubmit = () => {
    if (!title.trim()) { alert('Please enter a task title'); return; }
    addTask({
      projectId: projectId || selectedProjectId || projects[0]?.id,
      title: title.trim(),
      assignee,
      due,
      priority,
      effort,
      notes,
    });
    showToast(`Task created and assigned to ${assignee}!`, '✅');
    closeModal('modalTask');
    setTitle(''); setDue(''); setNotes('');
  };

  return (
    <div className={`modal-overlay ${modalTask ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && closeModal('modalTask')}>
      <div className="modal">
        <div className="modal-title">
          ✅ New Task
          <button className="modal-close" onClick={() => closeModal('modalTask')}>✕</button>
        </div>

        <div className="fg">
          <label>Task title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" autoFocus />
        </div>

        <div className="fg">
          <label>Project</label>
          <select value={projectId} onChange={e => setProjectId(e.target.value)}>
            <option value="">— Select project —</option>
            {projects.map(p => (
              <option key={p.id} value={p.id} selected={p.id === selectedProjectId}>{p.title}</option>
            ))}
          </select>
        </div>

        <div className="fg-row">
          <div className="fg">
            <label>Assignee</label>
            <button
              ref={assigneeBtnRef}
              type="button"
              className="btn btn-ghost"
              style={{ width: '100%', justifyContent: 'flex-start', fontWeight: 400, borderColor: 'var(--border)' }}
              onClick={() => setPickerOpen(true)}
            >
              <Avatar name={assignee} size={18} /> {assignee}
            </button>
          </div>
          <div className="fg">
            <label>Due date</label>
            <input type="date" value={due} onChange={e => setDue(e.target.value)} />
          </div>
        </div>

        <div className="fg-row">
          <div className="fg">
            <label>Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)}>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div className="fg">
            <label>Effort</label>
            <select value={effort} onChange={e => setEffort(e.target.value)}>
              <option>Easy</option>
              <option>Average</option>
              <option>Hard</option>
            </select>
          </div>
        </div>

        <div className="fg">
          <label>Notes</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any context..." />
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => closeModal('modalTask')}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Create Task</button>
        </div>
      </div>

      {pickerOpen && (
        <PersonPicker
          anchorRef={assigneeBtnRef}
          mode="single"
          selected={[assignee]}
          onConfirm={names => setAssignee(names[0] || 'Ivy Ng')}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  );
}
