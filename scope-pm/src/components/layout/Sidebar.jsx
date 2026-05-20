import { useState } from 'react';
import useStore from '../../store/useStore';
import Avatar from '../ui/Avatar';

export default function Sidebar() {
  const {
    goals, projects, tasks, transcripts, slackMessages,
    page, selectedGoalId, selectedProjectId,
    setPage, setSelectedGoal, setSelectedProject,
    openModal,
  } = useStore();

  const [openGoals, setOpenGoals] = useState({ g1: true, g2: true });

  const toggleGoal = (gid) => setOpenGoals(prev => ({ ...prev, [gid]: !prev[gid] }));

  const pendingSlack = slackMessages.filter(m => !m.converted).length;

  const navItem = (id, icon, label, count, pageKey) => (
    <button
      key={id}
      className={`sb-item ${page === pageKey ? 'active' : ''}`}
      onClick={() => setPage(pageKey)}
    >
      <span className="ico">{icon}</span>
      {label}
      {count != null && <span className="cnt">{count}</span>}
    </button>
  );

  return (
    <div className="sidebar">
      <div className="sb-logo">
        <div className="sb-mark">S</div>
        <div>
          <div className="sb-name">Scope</div>
          <div className="sb-workspace">SafetyCulture · LC Team</div>
        </div>
      </div>

      <div className="sb-section">
        <span className="sb-label">Navigate</span>
        {navItem('home', '🏠', 'Home', projects.length, 'home')}
        {navItem('all-tasks', '✅', 'All Tasks', tasks.length, 'all-tasks')}
        {navItem('transcripts', '🎙', 'Transcripts', transcripts.length, 'transcripts')}
        {navItem('dashboard', '📊', 'Dashboard', null, 'dashboard')}
      </div>

      <div className="sb-section">
        <span className="sb-label">Integrations</span>
        {navItem('slack', '💬', 'Slack Inbox', pendingSlack || null, 'slack')}
        {navItem('calendar', '📅', 'Calendar', null, 'calendar')}
        {navItem('voicememo', '🎤', 'Voice Memos', null, 'voicememo')}
      </div>

      <div className="sb-divider" />
      <div className="sb-section">
        <span className="sb-label">Team</span>
        {navItem('team', '👥', 'Members', 12, 'team')}
        {navItem('activity', '⚡', 'Activity', null, 'activity')}
        {navItem('architecture', '🏗', 'Architecture', null, 'architecture')}
      </div>

      {/* Current user chip */}
      <div style={{ marginTop: 'auto', padding: '14px 12px', borderTop: '1px solid #1f2937', display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <Avatar name="Ivy Ng" size={28} />
        </div>
        <div>
          <div style={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>Ivy Ng</div>
          <div style={{ fontSize: 10, color: '#4b5563' }}>Admin · Online</div>
        </div>
        <div className="presence presence-online" style={{ position: 'relative', bottom: 'auto', right: 'auto', marginLeft: 'auto', borderColor: '#111827' }} />
      </div>

      <div className="sb-divider" />
      <div className="sb-section">
        <span className="sb-label">Goals &amp; Projects</span>
        {goals.map(g => {
          const gProjs = projects.filter(p => p.goalId === g.id);
          const isOpen = openGoals[g.id] !== false;
          return (
            <div className="goal-group" key={g.id}>
              <button
                className={`goal-row ${selectedGoalId === g.id ? 'active' : ''} ${isOpen ? 'open' : ''}`}
                onClick={() => { toggleGoal(g.id); setSelectedGoal(g.id); }}
              >
                <span className="goal-chevron">›</span>
                <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{g.title}</span>
                <span style={{ fontSize: 10, color: '#4b5563', flexShrink: 0 }}>{gProjs.length}</span>
              </button>
              {isOpen && (
                <div className="proj-sub">
                  {gProjs.map(p => {
                    const dot = p.status === 'In progress' ? 'sd-ip' : p.status === 'Done' ? 'sd-done' : 'sd-ns';
                    return (
                      <button
                        key={p.id}
                        className={`proj-sub-item ${selectedProjectId === p.id ? 'active' : ''}`}
                        onClick={() => setSelectedProject(p.id)}
                      >
                        <span className={`sdot ${dot}`} />
                        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.title}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="sb-divider" />
      <div className="sb-section">
        <button className="sb-item" onClick={() => openModal('modalProject')}>
          <span className="ico">＋</span>New Project
        </button>
        <button className="sb-item" onClick={() => openModal('modalGoal')}>
          <span className="ico">🎯</span>New Goal
        </button>
      </div>
    </div>
  );
}
