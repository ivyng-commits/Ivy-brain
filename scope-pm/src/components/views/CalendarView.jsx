import { useState } from 'react';
import useStore from '../../store/useStore';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const TODAY = new Date(2026, 4, 15); // May 15, 2026

export default function CalendarView() {
  const { tasks, selectedProjectId, openTaskDetail } = useStore();
  const [month, setMonth] = useState(new Date(2026, 4, 1));

  const projectTasks = tasks.filter(t => t.projectId === selectedProjectId);

  const year = month.getFullYear();
  const mo = month.getMonth();
  const firstDay = new Date(year, mo, 1).getDay();
  const daysInMonth = new Date(year, mo + 1, 0).getDate();

  const navigate = (dir) => setMonth(new Date(year, mo + dir, 1));

  return (
    <div className="cal-wrap">
      <div className="cal-header">
        <div className="cal-month-title">{MONTHS[mo]} {year}</div>
        <div className="cal-nav">
          <button className="cal-nav-btn" onClick={() => navigate(-1)}>‹</button>
          <button className="cal-nav-btn" onClick={() => navigate(1)}>›</button>
        </div>
      </div>

      <div className="cal-grid">
        {DAYS.map(d => <div key={d} className="cal-day-head">{d}</div>)}

        {/* Empty leading cells */}
        {Array.from({ length: firstDay }, (_, i) => (
          <div key={`empty-${i}`} className="cal-cell" />
        ))}

        {/* Day cells */}
        {Array.from({ length: daysInMonth }, (_, i) => {
          const d = i + 1;
          const isToday = year === TODAY.getFullYear() && mo === TODAY.getMonth() && d === TODAY.getDate();
          const dateStr = `${year}-${String(mo + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const dayTasks = projectTasks.filter(t => t.due === dateStr);

          return (
            <div key={d} className="cal-cell">
              <div className={`cal-day-num ${isToday ? 'today' : ''}`}>
                {isToday
                  ? <div className="cal-day-num today">{d}</div>
                  : d
                }
              </div>
              {dayTasks.map(t => {
                const bg = t.priority === 'High' ? '#fee2e2' : t.priority === 'Medium' ? '#fef3c7' : '#d1fae5';
                const col = t.priority === 'High' ? '#991b1b' : t.priority === 'Medium' ? '#92400e' : '#065f46';
                return (
                  <div
                    key={t.id}
                    className="cal-task-chip"
                    style={{ background: bg, color: col }}
                    onClick={() => openTaskDetail(t.id)}
                    title={t.title}
                  >
                    {t.title}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
