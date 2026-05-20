import useStore from '../store/useStore';

export default function TranscriptsPage() {
  const { transcripts, projects, openTranscriptDetail, openModal } = useStore();

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">🎙 Transcripts</div>
          <div className="sec-sub">Meeting recordings &amp; agent-extracted insights</div>
        </div>
        <button className="btn btn-agent" onClick={() => openModal('modalTranscript')}>🤖 Process New Transcript</button>
      </div>

      <div className="agent-suggest mb-3">
        <strong>🤖 How the Transcript Agent works</strong>
        Upload or paste a meeting transcript → the agent reads it → extracts decisions, action items &amp; owners → auto-creates tasks in the linked project → notifies stakeholders via Slack.
      </div>

      <div className="transcript-list">
        {transcripts.length === 0 && (
          <div className="empty">
            <div className="empty-icon">🎙</div>
            <h3>No transcripts yet</h3>
            <p>Upload your first meeting transcript to let the agent extract tasks</p>
            <br />
            <button className="btn btn-agent" onClick={() => openModal('modalTranscript')}>🤖 Process Transcript</button>
          </div>
        )}

        {transcripts.map(tr => {
          const proj = projects.find(p => p.id === tr.projectId);
          return (
            <div className="tr-card" key={tr.id} onClick={() => openTranscriptDetail(tr.id)}>
              <div className="tr-card-head">
                <div className="tr-icon">🎙</div>
                <div>
                  <div className="tr-title">{tr.title}</div>
                  <div className="tr-meta">{tr.date} · {tr.duration} · {tr.participants.join(', ')}</div>
                  {proj && <div className="tr-meta mt-1" style={{ color: 'var(--primary)' }}>📁 {proj.title}</div>}
                </div>
              </div>
              <div className="tr-badges">
                {tr.processed
                  ? <span className="agent-badge">🤖 Agent processed</span>
                  : <span style={{ fontSize: 10, color: 'var(--muted)' }}>⏳ Processing...</span>
                }
                {tr.decisions && (
                  <span className="agent-badge decision-badge">📌 {tr.decisions.length} decision{tr.decisions.length !== 1 ? 's' : ''}</span>
                )}
                {tr.actionItems && (
                  <span className="agent-badge task-badge">✅ {tr.actionItems.length} task{tr.actionItems.length !== 1 ? 's' : ''} created</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
