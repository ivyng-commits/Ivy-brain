import { useState, useRef } from 'react';
import useStore from '../../store/useStore';
import Avatar from '../ui/Avatar';
import PersonPicker from '../ui/PersonPicker';

export default function ProjectModal() {
  const { modalProject, closeModal, goals, selectedGoalId, addProject, showToast } = useStore();
  const [name, setName] = useState('');
  const [goalId, setGoalId] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [status, setStatus] = useState('Not started');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');
  const [stakeholders, setStakeholders] = useState([]);
  const [pickerOpen, setPickerOpen] = useState(false);
  const stakeholderRef = useRef(null);

  const handleSubmit = () => {
    if (!name.trim()) { alert('Please enter a project name'); return; }
    addProject({
      goalId: goalId || selectedGoalId || goals[0]?.id,
      title: name.trim(),
      priority,
      status,
      stakeholders,
      start: start || '2026-05-15',
      end: end || '2026-06-30',
    });
    showToast('Project created!', '📁');
    closeModal('modalProject');
    setName(''); setStakeholders([]);
  };

  return (
    <div className={`modal-overlay ${modalProject ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && closeModal('modalProject')}>
      <div className="modal">
        <div className="modal-title">
          📁 New Project
          <button className="modal-close" onClick={() => closeModal('modalProject')}>✕</button>
        </div>

        <div className="fg">
          <label>Project name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Project name" autoFocus />
        </div>

        <div className="fg">
          <label>Goal</label>
          <select value={goalId} onChange={e => setGoalId(e.target.value)}>
            <option value="">— Select goal —</option>
            {goals.map(g => <option key={g.id} value={g.id}>{g.title}</option>)}
          </select>
        </div>

        <div className="fg-row">
          <div className="fg">
            <label>Priority</label>
            <select value={priority} onChange={e => setPriority(e.target.value)}>
              <option>High</option><option>Medium</option><option>Low</option>
            </select>
          </div>
          <div className="fg">
            <label>Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)}>
              <option>Not started</option><option>In progress</option><option>Done</option>
            </select>
          </div>
        </div>

        <div className="fg-row">
          <div className="fg"><label>Start date</label><input type="date" value={start} onChange={e => setStart(e.target.value)} /></div>
          <div className="fg"><label>End date</label><input type="date" value={end} onChange={e => setEnd(e.target.value)} /></div>
        </div>

        <div className="fg">
          <label>Stakeholders</label>
          <div
            ref={stakeholderRef}
            style={{ display: 'flex', flexWrap: 'wrap', gap: 5, minHeight: 36, padding: '6px 8px', border: '1.5px solid var(--border)', borderRadius: 7, cursor: 'pointer', background: '#fff' }}
            onClick={() => setPickerOpen(true)}
          >
            {stakeholders.length === 0
              ? <span className="text-xs text-muted">Click to add stakeholders…</span>
              : stakeholders.map(n => (
                <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#eff6ff', borderRadius: 20, padding: '3px 8px 3px 4px', fontSize: 11, fontWeight: 500, color: 'var(--primary)' }}>
                  <Avatar name={n} size={18} /> {n}
                </div>
              ))
            }
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => closeModal('modalProject')}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Create Project</button>
        </div>
      </div>

      {pickerOpen && (
        <PersonPicker
          anchorRef={stakeholderRef}
          mode="multi"
          selected={stakeholders}
          onConfirm={names => setStakeholders(names)}
          onClose={() => setPickerOpen(false)}
        />
      )}
    </div>
  );
}
