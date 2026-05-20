import useStore from '../../store/useStore';
import { uid } from '../../utils/helpers';

const SOURCE_CLASS = {
  'Google Drive': 'src-drive',
  'Jira': 'src-jira',
  'Confluence': 'src-confluence',
  'Slack': 'src-slack',
  'Notion': 'src-notion',
};

export default function DocsView() {
  const { docs, selectedProjectId, addDoc, showToast } = useStore();
  const projectDocs = docs.filter(d => d.projectId === selectedProjectId);

  const addDocPrompt = () => {
    const url = window.prompt('Paste a URL to add (Google Drive, Jira, Confluence, Slack...):');
    if (!url) return;
    let source = 'URL', icon = '🔗';
    if (url.includes('drive.google'))          { source = 'Google Drive'; icon = '📄'; }
    else if (url.includes('atlassian.net') || url.includes('jira')) { source = 'Jira'; icon = '🐛'; }
    else if (url.includes('confluence'))       { source = 'Confluence'; icon = '📝'; }
    else if (url.includes('slack.com'))        { source = 'Slack'; icon = '💬'; }
    else if (url.includes('notion.so'))        { source = 'Notion'; icon = '📓'; }
    addDoc({
      id: uid(),
      projectId: selectedProjectId,
      title: url.split('/').filter(Boolean).pop() || 'Link',
      type: 'url',
      source,
      icon,
      meta: `Added just now · ${source}`,
    });
    showToast('Link added!', '🔗');
  };

  return (
    <>
      <div className="sec-head" style={{ marginBottom: 14 }}>
        <div>
          <div className="sec-title" style={{ fontSize: 15 }}>Docs &amp; Links</div>
          <div className="sec-sub text-sm">Connected resources for this project</div>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={addDocPrompt}>＋ Add Link</button>
      </div>

      <div className="int-bar">
        <div className="int-pill connected">✓ Google Drive</div>
        <div className="int-pill connected">✓ Jira</div>
        <div className="int-pill connected">✓ Confluence</div>
        <div className="int-pill connected">✓ Slack</div>
        <div className="int-pill" onClick={() => showToast('Google Calendar connected!', '📅')}>+ Google Calendar</div>
        <div className="int-pill" onClick={() => showToast('Notion connected!', '📝')}>+ Notion</div>
      </div>

      <div className="docs-grid">
        {projectDocs.length === 0 && (
          <div style={{ gridColumn: '1 / -1' }} className="empty">
            <div className="empty-icon">🔗</div>
            <h3>No docs yet</h3>
            <p>Add links to Google Drive, Jira, Confluence, or Slack</p>
          </div>
        )}

        {projectDocs.map(d => (
          <div key={d.id} className="doc-card" onClick={() => showToast(`Opening ${d.title}...`, '🔗')}>
            <div className="doc-icon">{d.icon}</div>
            <div className="doc-title">{d.title}</div>
            <div className="doc-meta">{d.meta}</div>
            <div className={`doc-source ${SOURCE_CLASS[d.source] || 'src-notion'}`}>{d.source}</div>
          </div>
        ))}

        <div
          className="doc-card"
          style={{ borderStyle: 'dashed', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', minHeight: 120 }}
          onClick={addDocPrompt}
        >
          <div style={{ fontSize: 24, marginBottom: 6 }}>＋</div>
          <div className="doc-title" style={{ textAlign: 'center' }}>Add link</div>
          <div className="doc-meta" style={{ textAlign: 'center' }}>Paste any URL</div>
        </div>
      </div>
    </>
  );
}
