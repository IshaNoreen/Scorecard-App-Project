
function StatusToggle({ active, onChange }) {
  return (
    <div className="form-check form-switch">
      <input
        className="form-check-input"
        type="checkbox"
        role="switch"
        checked={active}
        onChange={(e) => onChange(e.target.checked)}
        style={{ transform: "scale(1.4)"}}
      />
    </div>
  );
}
export default StatusToggle;

