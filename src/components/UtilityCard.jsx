export default function UtilityCard({ title, value, unit, trend, isPositive, icon, accentColor }) {
  return (
    <div className="utility-card" style={{ borderTop: `4px solid ${accentColor}` }}>
      <div className="card-header">
        <span className="card-title">{title}</span>
        <span className="card-icon" style={{ backgroundColor: `${accentColor}20`, color: accentColor }}>
          {icon}
        </span>
      </div>
      <div className="card-value">
        {value} <span className="card-unit">{unit}</span>
      </div>
      <div className={`card-trend ${isPositive ? 'trend-good' : 'trend-warn'}`}>
        {trend}
      </div>
    </div>
  );
}