import { useState } from 'react';
import useStore from '../store/useStore';
import { uid } from '../utils/helpers';

const MEMO_NAMES = [
  'Team braindump — Customer.io blockers',
  'Weekly priorities walkthrough',
  'Stakeholder feedback on EdApp comms',
  'Quick note — SC Care Program action items',
];

function VMCard({ vm, proj, onOpen }) {
  if (vm.status === 'processing') {
    return (
      <div className="panel" style={{ padding: '14px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 8, background: 'var(--purple-l)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>🎤</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{vm.title}</div>
            <div className="text-xs text-muted">{vm.date} · {vm.duration} · {vm.size}</div>
            {proj && <div className="text-xs mt-1" style={{ color: 'var(--primary)' }}>📁 {proj.title}</div>}
          </div>
          <span className="agent-badge"><div className="spinner" style={{ width: 10, height: 10 }} /> Transcribing…</span>
        </div>
        <div style={{ background: '#f3f4f6', borderRadius: 8, padding: '10px 12px' }}>
          <div className="text-xs text-muted mb-1">Whisper API — in progress</div>
          <div className="pbar"><div className="pfill pfill-a" style={{ width: '60%', animation: 'progress 2s linear infinite alternate' }} /></div>
        </div>
      </div>
    );
  }
  return (
    <div className="tr-card" onClick={() => onOpen(vm.id)}>
      <div className="tr-card-head">
        <div className="tr-icon">🎤</div>
        <div style={{ flex: 1 }}>
          <div className="tr-title">{vm.title}</div>
          <div className="tr-meta">{vm.date} · {vm.duration} · {vm.size}</div>
          {proj && <div className="text-xs mt-1" style={{ color: 'var(--primary)' }}>📁 {proj.title}</div>}
        </div>
      </div>
      <div className="tr-badges">
        <span className="agent-badge">🤖 Transcribed</span>
        {vm.decisions && <span className="agent-badge decision-badge">📌 {vm.decisions.length} decisions</span>}
        {vm.actionItems && <span className="agent-badge task-badge">✅ {vm.actionItems.length} tasks</span>}
      </div>
    </div>
  );
}

export default function VoiceMemoPage() {
  const { voiceMemos, projects, addVoiceMemo, updateVoiceMemo, addTask, showToast, openTranscriptDetail } = useStore();
  const [dragActive, setDragActive] = useState(false);

  const simulate = () => {
    const randomProj = projects[Math.floor(Math.random() * projects.length)];
    const newMemo = {
      id: uid(),
      title: MEMO_NAMES[Math.floor(Math.random() * MEMO_NAMES.length)],
      date: '2026-05-15',
      duration: `${Math.floor(Math.random() * 8 + 1)}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
      size: `${(Math.random() * 6 + 2).toFixed(1)} MB`,
      status: 'processing',
      projectId: randomProj.id,
      transcript: null, decisions: null, actionItems: null,
    };
    addVoiceMemo(newMemo);
    showToast('Voice memo detected — transcribing…', '🎤');

    setTimeout(() => {
      updateVoiceMemo(newMemo.id, {
        status: 'done',
        transcript: 'Talked through the main blockers and what needs to happen next. Key thing is we need to make sure the stakeholder list is locked before we send comms. Also a reminder to check in with the team on timelines.',
        decisions: ['Lock stakeholder list before comms go out', 'Check timelines with team before end of week'],
        actionItems: ['Confirm stakeholder list — Ivy Ng', 'Check timelines with team — Ivy Ng'],
      });
      ['Confirm stakeholder list', 'Check timelines with team'].forEach(t => {
        addTask({ projectId: newMemo.projectId, title: t, assignee: 'Ivy Ng', due: '2026-05-22', priority: 'Medium', effort: 'Easy' });
      });
      showToast('Transcription complete — 2 tasks created!', '🤖');
    }, 6000);
  };

  const done = voiceMemos.filter(v => v.status === 'done').length;
  const processing = voiceMemos.filter(v => v.status === 'processing').length;

  return (
    <>
      <div className="sec-head">
        <div>
          <div className="sec-title">🎤 Voice Memos</div>
          <div className="sec-sub">Record on Mac → auto-transcribe → agent extracts tasks</div>
        </div>
        <button className="btn btn-agent" onClick={simulate}>🎤 Simulate new recording</button>
      </div>

      <div className="agent-suggest mb-3">
        <strong>🤖 How it works</strong>
        Record a voice memo on your Mac → the file is auto-watched from your Voice Memos iCloud folder → Scope picks it up → sends to Whisper API for transcription → runs through the Transcript Agent to extract tasks and decisions.
        <br /><br />
        <span style={{ fontSize: 11, opacity: 0.8 }}>
          Transcription: OpenAI Whisper API (<code>/v1/audio/transcriptions</code>) · Watch path: <code>~/Library/Group Containers/group.com.apple.VoiceMemos.shared/Recordings/</code>
        </span>
      </div>

      <div className="panel mb-3" style={{ padding: '12px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{ fontSize: 22 }}>🎤</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>Mac Voice Memos — iCloud Sync</div>
            <div className="text-xs text-muted">Watching: ~/Library/Group Containers/…/VoiceMemos/Recordings</div>
          </div>
          <span style={{ marginLeft: 'auto' }} className="tag tag-done">● Watching</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 12 }}>
          <div style={{ background: '#f9fafb', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{voiceMemos.length}</div>
            <div className="text-xs text-muted">Total recordings</div>
          </div>
          <div style={{ background: '#f9fafb', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--green)' }}>{done}</div>
            <div className="text-xs text-muted">Transcribed</div>
          </div>
          <div style={{ background: '#f9fafb', borderRadius: 8, padding: '10px 12px', textAlign: 'center' }}>
            <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--amber)' }}>{processing}</div>
            <div className="text-xs text-muted">Processing</div>
          </div>
        </div>

        {/* Drop zone */}
        <div
          style={{
            border: `2px dashed ${dragActive ? 'var(--primary)' : '#d1d5db'}`,
            borderRadius: 10, padding: 24, textAlign: 'center', cursor: 'pointer',
            background: dragActive ? '#eff6ff' : '#fafafa', transition: 'all .2s',
          }}
          onDragOver={e => { e.preventDefault(); setDragActive(true); }}
          onDragLeave={() => setDragActive(false)}
          onDrop={e => { e.preventDefault(); setDragActive(false); simulate(); }}
          onClick={simulate}
        >
          <div style={{ fontSize: 28, marginBottom: 8 }}>🎤</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>Drop a .m4a / .mp3 / .wav file here</div>
          <div className="text-xs text-muted mt-1">or click to browse · Voice Memos exports .m4a by default</div>
        </div>
      </div>

      <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Recordings ({voiceMemos.length})</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {voiceMemos.map(vm => {
          const proj = projects.find(p => p.id === vm.projectId);
          return <VMCard key={vm.id} vm={vm} proj={proj} onOpen={() => {}} />;
        })}
      </div>

      <div className="divider" />
      <div className="panel" style={{ background: 'var(--bg)' }}>
        <div className="panel-title">⚙ Setup Guide — Mac Voice Memos Integration</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {[
            ['Option A', 'Mac Shortcuts (no-code)', 'Create a Mac Shortcut: trigger = "Voice Memo saved" → action = "Copy file to Scope watch folder" → Scope backend picks it up via folder watcher (chokidar). Ready in 5 minutes.', 'var(--primary-l)'],
            ['Option B', 'Direct iCloud path (developer)', 'Backend uses a filesystem watcher (chokidar on Node) pointed at the VoiceMemos iCloud path. New .m4a files are picked up automatically. Requires Full Disk Access permission.', 'var(--amber-l)'],
            ['Option C', 'Manual export + drag & drop', 'User exports from Voice Memos app → drags file into Scope. Simplest to build. Works on all platforms. Add to prototype first.', 'var(--green-l)'],
            ['Transcription', 'OpenAI Whisper API', 'POST the audio file to https://api.openai.com/v1/audio/transcriptions with model=whisper-1. Returns a text transcript in seconds. Then feed that straight into the Transcript Agent.', 'var(--purple-l)'],
          ].map(([n, title, desc, bg]) => (
            <div key={n} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, padding: '10px 12px', background: bg, borderRadius: 8 }}>
              <div style={{ minWidth: 60, fontSize: 10, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', paddingTop: 2 }}>{n}</div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700 }}>{title}</div>
                <div className="text-xs text-muted mt-1">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
