export default function ProgressBar({ pct, variant = '' }) {
  const fillClass = variant === 'green' ? 'pfill pfill-g' : variant === 'amber' ? 'pfill pfill-a' : variant === 'red' ? 'pfill pfill-r' : 'pfill';
  return (
    <div className="pbar">
      <div className={fillClass} style={{ width: `${pct}%` }} />
    </div>
  );
}
