import React from 'react';

const AVATAR_COLORS = ['#2563eb','#7c3aed','#065f46','#92400e','#9a3412','#1e40af','#4c1d95','#064e3b'];

export function avatarColor(name) {
  if (!name) return AVATAR_COLORS[0];
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % AVATAR_COLORS.length;
  return AVATAR_COLORS[Math.abs(h)];
}

export function initials(name) {
  if (!name) return '?';
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const dt = new Date(dateStr + 'T00:00:00');
  return dt.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' });
}

export function uid() {
  return 'id' + Math.random().toString(36).slice(2, 9);
}

export function priorityTag(p) {
  if (p === 'High')   return React.createElement('span', { className: 'tag tag-h', key: p }, 'High');
  if (p === 'Medium') return React.createElement('span', { className: 'tag tag-m', key: p }, 'Medium');
  return React.createElement('span', { className: 'tag tag-l', key: p }, 'Low');
}

export function effortTag(e) {
  if (e === 'Easy')    return React.createElement('span', { className: 'tag tag-easy', key: e }, 'Easy');
  if (e === 'Hard')    return React.createElement('span', { className: 'tag tag-hard', key: e }, 'Hard');
  if (e === 'Average') return React.createElement('span', { className: 'tag tag-avg', key: e }, 'Avg');
  return null;
}

export function statusPill(s) {
  const cls = s === 'In progress' ? 'status-inprogress' : s === 'Done' ? 'status-done' : 'status-notstarted';
  const dot = s === 'In progress' ? 'sd-ip' : s === 'Done' ? 'sd-done' : 'sd-ns';
  return React.createElement('span', { className: `status-pill ${cls}`, key: s },
    React.createElement('span', { className: `sdot ${dot}` }),
    s
  );
}

export function statusTag(s) {
  const cls = s === 'In progress' ? 'tag-ip' : s === 'Done' ? 'tag-done' : 'tag-ns';
  return React.createElement('span', { className: `tag ${cls}`, key: s }, s);
}

export function memberWorkload(name, tasks) {
  const memberTasks = tasks.filter(t => t.assignee === name && t.status !== 'Done');
  const effort = memberTasks.reduce((s, t) => s + (t.effort === 'Hard' ? 3 : t.effort === 'Average' ? 2 : 1), 0);
  return { count: memberTasks.length, effort, pct: Math.min(100, Math.round(effort / 9 * 100)) };
}
