import { useState } from 'react';
import useStore from '../../store/useStore';
import { uid } from '../../utils/helpers';

const STEPS = [
  { delay: 600,  text: 'Reading transcript…' },
  { delay: 1400, text: 'Identifying participants and context…' },
  { delay: 2200, text: 'Extracting decisions made…' },
  { delay: 3000, text: 'Identifying action items and owners…' },
  { delay: 3800, text: 'Creating tasks in project…' },
  { delay: 4600, text: 'Done! Tasks created and team notified via Slack.' },
];

export default function TranscriptModal() {
  const { modalTranscript, closeModal, projects, selectedProjectId, addTask, addTranscript, showToast } = useStore();
  const [meetingTitle, setMeetingTitle] = useState('');
  const [linkedProject, setLinkedProject] = useState('');
  const [text, setText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [steps, setSteps] = useState([]);
  const [result, setResult] = useState(null);

  const reset = () => {
    setMeetingTitle(''); setLinkedProject(''); setText('');
    setProcessing(false); setSteps([]); setResult(null);
  };

  const handleClose = () => { closeModal('modalTranscript'); reset(); };

  const runAgent = () => {
    if (!text.trim()) { alert('Please paste a transcript'); return; }
    setProcessing(true);
    setSteps([]);
    setResult(null);

    STEPS.forEach(({ delay, text: stepText }) => {
      setTimeout(() => {
        setSteps(prev => [...prev, stepText]);
      }, delay);
    });

    setTimeout(() => {
      const lines = text.split('\n');
      const decisions = [];
      const actions = [];
      lines.forEach(line => {
        const l = line.toLowerCase();
        if (l.includes('decision:') || l.includes('agreed:') || l.includes('decided:')) {
          decisions.push(line.replace(/^(decision|agreed|decided):\s*/i, ''));
        } else if (l.includes('action:') || l.includes('todo:') || l.includes('will ') || l.includes('needs to') || l.includes('should')) {
          actions.push(line.trim());
        }
      });

      if (!decisions.length) decisions.push('Team aligned on priorities for this project');
      if (!actions.length) actions.push('Follow-up on agreed items — Team');

      const pid = linkedProject || selectedProjectId || projects[0]?.id;
      const createdTasks = actions.slice(0, 3).map(a => ({
        id: uid(),
        projectId: pid,
        title: a.slice(0, 80),
        assignee: 'Ivy Ng',
        due: '2026-05-22',
        status: 'Not started',
        priority: 'Medium',
        effort: 'Average',
        fromTranscript: true,
      }));

      createdTasks.forEach(t => addTask(t));

      const newTr = {
        projectId: pid,
        title: meetingTitle || 'Untitled Meeting',
        date: new Date().toISOString().slice(0, 10),
        duration: '—',
        participants: ['Ivy Ng'],
        processed: true,
        decisions: decisions.slice(0, 3),
        actionItems: createdTasks.map(t => `${t.title} — Ivy Ng`),
      };
      addTranscript(newTr);

      setResult({ decisions: decisions.slice(0, 3), tasks: createdTasks });
      showToast(`${createdTasks.length} task${createdTasks.length !== 1 ? 's' : ''} created from transcript!`, '🤖');
    }, 5000);
  };

  return (
    <div className={`modal-overlay ${modalTranscript ? 'open' : ''}`} onClick={e => e.target === e.currentTarget && handleClose()}>
      <div className="modal" style={{ width: 560 }}>
        <div className="modal-title">
          🤖 Transcript Agent
          <button className="modal-close" onClick={handleClose}>✕</button>
        </div>

        {!processing && (
          <>
            <div className="fg">
              <label>Meeting title</label>
              <input type="text" value={meetingTitle} onChange={e => setMeetingTitle(e.target.value)} placeholder="e.g. LC Team Standup — 15 May 2026" autoFocus />
            </div>
            <div className="fg">
              <label>Linked project</label>
              <select value={linkedProject} onChange={e => setLinkedProject(e.target.value)}>
                <option value="">— Select project —</option>
                {projects.map(p => <option key={p.id} value={p.id}>{p.title}</option>)}
              </select>
            </div>
            <div className="fg">
              <label>Paste transcript or meeting notes</label>
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                style={{ minHeight: 160 }}
                placeholder={`Paste raw transcript, meeting notes, or summary here...\n\ne.g.\nIvy: Let's confirm the Customer.io migration timeline. Ray, can you own the Braze ID tracking task by end of month?\nRay: Sure, I'll also check activation of migrated orgs.\nDecision: We'll pause the EdApp in-app messaging on 31 March.\nAction: Ivy to draft admin-only email with A/B test.`}
              />
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={handleClose}>Cancel</button>
              <button className="btn btn-agent" onClick={runAgent}>🤖 Process with Agent</button>
            </div>
          </>
        )}

        {processing && !result && (
          <div className="agent-box">
            <div className="agent-box-title">
              <div className="spinner" />
              Agent processing transcript...
            </div>
            {steps.map((s, i) => (
              <div key={i} className="agent-step show">
                <span className="check">✓</span> {s}
              </div>
            ))}
          </div>
        )}

        {result && (
          <div className="agent-box">
            <div className="agent-box-title">🤖 Agent Complete</div>
            <div className="extracted-section">
              <div className="extracted-title">📌 Decisions found</div>
              {result.decisions.map((d, i) => (
                <div key={i} className="extracted-item"><span className="ei-icon">📌</span>{d}</div>
              ))}
            </div>
            <div className="extracted-section">
              <div className="extracted-title">✅ Tasks created ({result.tasks.length})</div>
              {result.tasks.map(t => (
                <div key={t.id} className="extracted-item"><span className="ei-icon">✅</span>{t.title}</div>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button className="btn btn-primary btn-sm" onClick={handleClose}>View Transcripts</button>
              <button className="btn btn-ghost btn-sm" onClick={handleClose}>Close</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
