import { useState } from 'react';

const WEEKLY_DATA = {
  electricity: {
    label: 'Electricity (kWh)',
    color: '#3b82f6',
    days: [
      { day: 'Mon', val: 14.2 },
      { day: 'Tue', val: 16.8 },
      { day: 'Wed', val: 13.5 },
      { day: 'Thu', val: 19.4 },
      { day: 'Fri', val: 17.1 },
      { day: 'Sat', val: 22.0 },
      { day: 'Sun', val: 18.6 },
    ],
  },
  water: {
    label: 'Water (Liters)',
    color: '#06b6d4',
    days: [
      { day: 'Mon', val: 310 },
      { day: 'Tue', val: 290 },
      { day: 'Wed', val: 340 },
      { day: 'Thu', val: 305 },
      { day: 'Fri', val: 380 },
      { day: 'Sat', val: 420 },
      { day: 'Sun', val: 360 },
    ],
  },
  solar: {
    label: 'Solar Generated (kWh)',
    color: '#10b981',
    days: [
      { day: 'Mon', val: 11.0 },
      { day: 'Tue', val: 12.4 },
      { day: 'Wed', val: 9.8 },
      { day: 'Thu', val: 13.1 },
      { day: 'Fri', val: 12.9 },
      { day: 'Sat', val: 14.2 },
      { day: 'Sun', val: 13.5 },
    ],
  },
};

export default function UsageChart() {
  const [selected, setSelected] = useState('electricity');
  const active = WEEKLY_DATA[selected];
  const maxVal = Math.max(...active.days.map((d) => d.val));

  return (
    <div className="panel">
      <div className="panel-header">
        <h2>Weekly Consumption</h2>
        <div className="tab-group">
          {Object.keys(WEEKLY_DATA).map((key) => (
            <button
              key={key}
              className={`tab-btn ${selected === key ? 'active' : ''}`}
              onClick={() => setSelected(key)}
            >
              {key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <p className="chart-subtitle">{active.label}</p>

      <div className="bar-chart">
        {active.days.map((item) => {
          const heightPercent = Math.round((item.val / maxVal) * 100);
          return (
            <div key={item.day} className="bar-col">
              <span className="bar-val">{item.val}</span>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ height: `${heightPercent}%`, backgroundColor: active.color }}
                />
              </div>
              <span className="bar-day">{item.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}