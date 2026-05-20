import { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import useStore from '../../store/useStore';
import Avatar from './Avatar';
import { memberWorkload } from '../../utils/helpers';

export default function PersonPicker({ anchorRef, mode = 'single', selected = [], onConfirm, onClose }) {
  const teamMembers = useStore(s => s.teamMembers);
  const tasks = useStore(s => s.tasks);
  const [query, setQuery] = useState('');
  const [localSelected, setLocalSelected] = useState([...selected]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, []);

  const filtered = teamMembers.filter(m => {
    const q = query.toLowerCase();
    return m.name.toLowerCase().includes(q) || m.title.toLowerCase().includes(q) || m.dept.toLowerCase().includes(q);
  });

  const toggle = (name) => {
    if (mode === 'single') {
      setLocalSelected([name]);
      onConfirm([name]);
      onClose();
    } else {
      setLocalSelected(prev =>
        prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
      );
    }
  };

  const getPosition = () => {
    if (!anchorRef || !anchorRef.current) return { top: 200, left: 200 };
    const rect = anchorRef.current.getBoundingClientRect();
    return {
      top: rect.bottom + 4,
      left: Math.min(rect.left, window.innerWidth - 290),
    };
  };

  const pos = getPosition();

  return ReactDOM.createPortal(
    <>
      <div className="ppicker-overlay" onClick={onClose} />
      <div className="ppicker" style={{ top: pos.top, left: pos.left }}>
        <div className="ppicker-search">
          <span style={{ color: 'var(--muted)', fontSize: 14 }}>🔍</span>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search team..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <div className="ppicker-list">
          {filtered.length === 0 && (
            <div style={{ padding: 16, textAlign: 'center', color: 'var(--muted)', fontSize: 12 }}>No results</div>
          )}
          {filtered.map(m => {
            const sel = localSelected.includes(m.name);
            const wl = memberWorkload(m.name, tasks);
            const wlCol = wl.pct > 75 ? 'var(--red)' : wl.pct > 40 ? 'var(--amber)' : 'var(--green)';
            return (
              <div key={m.id} className={`ppicker-item ${sel ? 'selected' : ''}`} onClick={() => toggle(m.name)}>
                <div className={`ppicker-check ${sel ? 'on' : ''}`}>{sel ? '✓' : ''}</div>
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <Avatar name={m.name} size={30} />
                  <div className={`presence presence-${m.presence}`} style={{ bottom: -1, right: -1, borderColor: '#fff' }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="ppicker-name">{m.name}</div>
                  <div className="ppicker-role">{m.title} · {m.dept}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                    <div style={{ flex: 1, height: 3, background: '#f3f4f6', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${wl.pct}%`, background: wlCol, borderRadius: 2 }} />
                    </div>
                    <span style={{ fontSize: 9, color: 'var(--muted)' }}>{wl.count} tasks</span>
                  </div>
                </div>
                <span className={`role-badge role-${m.role}`}>{m.role}</span>
              </div>
            );
          })}
        </div>
        {mode === 'multi' && (
          <div className="ppicker-footer">
            <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }} onClick={() => { onConfirm(localSelected); onClose(); }}>
              Confirm ({localSelected.length})
            </button>
            <button className="btn btn-ghost btn-sm" onClick={onClose}>Cancel</button>
          </div>
        )}
      </div>
    </>,
    document.body
  );
}
