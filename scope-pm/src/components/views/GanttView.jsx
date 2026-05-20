import useStore from '../../store/useStore';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const START_MONTH = 0; // January
const NUM_MONTHS = 6;
const YEAR = 2026;
const TOTAL_DAYS = NUM_MONTHS * 30;
const BASE_DATE = new Date(YEAR, START_MONTH, 1);

function dayOffset(dateStr) {
  if (!dateStr) return 0;
  const d = new Date(dateStr + 'T00:00:00');
  return Math.max(0, Math.round((d - BASE_DATE) / (1000 * 60 * 60 * 24)));
}

function dayWidth(s, e) {
  return Math.max(2, dayOffset(e) - dayOffset(s));
}

export default function GanttView() {
  const { goals, projects, setSelectedProject } = useStore();
  const todayOff = dayOffset('2026-05-15');
  const todayPct = todayOff / TOTAL_DAYS * 100;

  return (
    <>
      <div className="gantt-wrap">
        <div className="gantt-scroll">
          <div className="gantt-inner">
            {/* Header */}
            <div className="g-head-row">
              <div className="g-head-label">Project</div>
              <div className="g-months">
                {Array.from({ length: NUM_MONTHS }, (_, i) => (
                  <div key={i} className="g-month">{MONTHS[(START_MONTH + i) % 12]}</div>
                ))}
              </div>
            </div>

            {/* Goals + projects */}
            {goals.map(g => {
              const gProjs = projects.filter(p => p.goalId === g.id);
              return (
                <div key={g.id}>
                  <div className="g-row g-group-row">
                    <div className="g-group-label">{g.title}</div>
                    <div className="g-group-track" />
                  </div>
                  {gProjs.map(p => {
                    const off = dayOffset(p.start);
                    const w = dayWidth(p.start, p.end);
                    const pct = off / TOTAL_DAYS * 100;
                    const wPct = w / TOTAL_DAYS * 100;
                    const col = p.status === 'Done' ? '#10b981' : p.status === 'In progress' ? '#2563eb' : '#9ca3af';
                    return (
                      <div key={p.id} className="g-row" onClick={() => setSelectedProject(p.id)}>
                        <div className="g-label" title={p.title}>{p.title}</div>
                        <div className="g-track">
                          <div className="today-line" style={{ left: `${todayPct}%` }} />
                          <div
                            className="g-bar"
                            style={{ left: `${pct}%`, width: `${Math.max(wPct, 3)}%`, background: col }}
                            title={`${p.title}: ${p.start} → ${p.end}`}
                          >
                            {wPct > 8 ? p.title : ''}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-2 text-xs text-muted flex items-center gap-2" style={{ padding: '4px 0' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 10, height: 10, background: '#2563eb', borderRadius: 2, display: 'inline-block' }} />In progress
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 10, height: 10, background: '#9ca3af', borderRadius: 2, display: 'inline-block' }} />Not started
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 10, height: 10, background: '#10b981', borderRadius: 2, display: 'inline-block' }} />Done
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 2, height: 12, background: '#ef4444', display: 'inline-block' }} />Today
        </span>
      </div>
    </>
  );
}
