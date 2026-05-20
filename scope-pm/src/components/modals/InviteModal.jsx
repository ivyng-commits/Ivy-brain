import { useState } from 'react';
import useStore from '../../store/useStore';

export default function InviteModal() {
  const { modalInvite, closeModal, addTeamMember, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [title, setTitle] = useState('');
  const [dept, setDept] = useState('Marketing');
  const [role, setRole] = useState('member');

  const handleSubmit = () => {
    if (!name.trim() || !email.trim()) { alert('Name and email required'); return; }
    addTeamMember({ name: name.trim(), email: email.trim(), role, title: title || 'Team Member', dept });
    showToast(`Invite sent to ${name}!`, '📧');
    closeModal('modalInvite');
    setEmail(''); setName(''); setTitle('');
  };

  return (
    <div className={`modal-overlay ${modalInvite ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && closeModal('modalInvite')}>
      <div className="modal" style={{ width: 420 }}>
        <div className="modal-title">
          👥 Invite Team Member
          <button className="modal-close" onClick={() => closeModal('modalInvite')}>✕</button>
        </div>

        <div className="fg">
          <label>Email address</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="colleague@safetyculture.io" autoFocus />
        </div>
        <div className="fg">
          <label>Display name</label>
          <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="First Last" />
        </div>
        <div className="fg">
          <label>Job title</label>
          <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Marketing Manager" />
        </div>

        <div className="fg-row">
          <div className="fg">
            <label>Department</label>
            <select value={dept} onChange={e => setDept(e.target.value)}>
              <option>Marketing</option>
              <option>Engineering</option>
              <option>Design</option>
              <option>Customer Success</option>
              <option>Product</option>
              <option>Sales</option>
            </select>
          </div>
          <div className="fg">
            <label>Role</label>
            <select value={role} onChange={e => setRole(e.target.value)}>
              <option value="member">Member — can edit assigned projects</option>
              <option value="admin">Admin — full access</option>
              <option value="viewer">Viewer — read only</option>
            </select>
          </div>
        </div>

        <div style={{ background: '#f9fafb', borderRadius: 8, padding: 12, fontSize: 12, color: 'var(--muted)' }}>
          An invite email will be sent. They'll join the SafetyCulture workspace with the selected role.
        </div>

        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={() => closeModal('modalInvite')}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSubmit}>Send Invite</button>
        </div>
      </div>
    </div>
  );
}
