export function RoleBadge({ role }) {
  return <span className={`role-badge role-${role}`}>{role}</span>;
}

export function AgentBadge({ children, className = '' }) {
  return <span className={`agent-badge ${className}`}>{children}</span>;
}

export function StatusDot({ status }) {
  const cls = status === 'In progress' ? 'sd-ip' : status === 'Done' ? 'sd-done' : 'sd-ns';
  return <span className={`sdot ${cls}`} />;
}
