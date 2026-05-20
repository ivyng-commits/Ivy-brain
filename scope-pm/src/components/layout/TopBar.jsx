import useStore from '../../store/useStore';

const PAGE_BREADCRUMBS = {
  home:         { icon: '🏠', label: 'Home' },
  'all-tasks':  { icon: '✅', label: 'All Tasks' },
  transcripts:  { icon: '🎙', label: 'Transcripts' },
  dashboard:    { icon: '📊', label: 'Dashboard' },
  slack:        { icon: '💬', label: 'Slack Inbox' },
  calendar:     { icon: '📅', label: 'Google Calendar' },
  voicememo:    { icon: '🎤', label: 'Voice Memos' },
  team:         { icon: '👥', label: 'Team Members' },
  activity:     { icon: '⚡', label: 'Activity Feed' },
  architecture: { icon: '🏗', label: 'Architecture' },
};

const VIEWS = [
  { id: 'kanban',   icon: '⬛', label: 'Kanban' },
  { id: 'list',     icon: '☰',  label: 'List' },
  { id: 'gantt',    icon: '📉', label: 'Timeline' },
  { id: 'calendar', icon: '📅', label: 'Calendar' },
  { id: 'docs',     icon: '🔗', label: 'Docs' },
];

export default function TopBar() {
  const { page, goals, projects, selectedGoalId, selectedProjectId, currentView, setView, openModal } = useStore();

  const isProjectPage = page === 'project' && selectedProjectId;

  const renderBreadcrumb = () => {
    if (page === 'project' && selectedProjectId) {
      const proj = projects.find(p => p.id === selectedProjectId);
      const goal = goals.find(g => g.id === proj?.goalId);
      return (
        <>
          <span>🎯</span>
          <span className="sep">›</span>
          <span>{goal?.title}</span>
          <span className="sep">›</span>
          <span className="cur">{proj?.title}</span>
        </>
      );
    }
    if (page === 'goal' && selectedGoalId) {
      const goal = goals.find(g => g.id === selectedGoalId);
      return (
        <>
          <span>🎯</span>
          <span className="sep">›</span>
          <span className="cur">{goal?.title}</span>
        </>
      );
    }
    const bc = PAGE_BREADCRUMBS[page] || { icon: '🏠', label: 'Home' };
    return (
      <>
        <span>{bc.icon}</span>
        <span className="sep">›</span>
        <span className="cur">{bc.label}</span>
      </>
    );
  };

  return (
    <>
      <div className="topbar">
        <div className="breadcrumb">{renderBreadcrumb()}</div>
        <div className="tb-actions">
          <button className="btn btn-ghost btn-sm" onClick={() => openModal('modalProject')}>＋ Project</button>
          <button className="btn btn-primary btn-sm" onClick={() => openModal('modalTask')}>＋ Task</button>
        </div>
      </div>

      {isProjectPage && (
        <div className="view-tabs">
          {VIEWS.map(v => (
            <button
              key={v.id}
              className={`vtab ${currentView === v.id ? 'active' : ''}`}
              onClick={() => setView(v.id)}
            >
              {v.icon} {v.label}
            </button>
          ))}
          <div className="vtab-right">
            <button className="btn btn-agent btn-sm" onClick={() => openModal('modalTranscript')}>
              🤖 Process Transcript
            </button>
          </div>
        </div>
      )}
    </>
  );
}
