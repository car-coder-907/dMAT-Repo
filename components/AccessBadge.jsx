export default function AccessBadge({ free, unlocked }) {
  if (free) return <span className="pill free-pill">Free preview</span>;
  if (unlocked) return <span className="pill unlocked-pill">Unlocked</span>;
  return <span className="pill locked-pill">Locked</span>;
}
