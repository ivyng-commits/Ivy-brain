import { useState } from 'react';
import useStore from '../../store/useStore';

export default function GoalModal() {
  const { modalGoal, closeModal, addGoal, showToast } = useStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [owner, setOwner] = useState('Ivy Ng');
  const [targetDate, setTargetDate] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) { alert('Please enter a goal title'); return; }
    addGoal({ title: title.trim(), description, owner, targetDate });
    showToast('Goal created!', '🎯');
    closeModal('modalGoal');
    setTitle(''); setDescription('');
  };

  return (
    <div className={`modal-overlay ${modalGoal ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && closeModal('modalGoal')}>
      <div className="modal">
        <div className="modal-title">
          🎯 New Goal
          <button className="modal-close" onClick={() => closeModal('modalGoal')}>✕</button>
        </div>

        <div className="fg">
          <label>Goal title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Increase retention by 20%" autoFocus />
        </div>

        <div className="fg">
          <label>Description</label>
          <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="What does success look like?" />
        </div>

        <div className="fg-row">
          <div className="fg">
            <label>Owner</label>
            <select value={owner} onChange={e => setOwner(e.target.value)}>
              <option>Ivy Ng</option>
              <option>Sare Baker</option>
              <option>Jonathan Teo</option>
            </select>
          </div>
          <div className="fg">
            <label>Target date</label>
            <input type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} />
          </div>
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => closeModal('modalGoal')}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Create Goal</button>
        </div>
      </div>
    </div>
  );
}
