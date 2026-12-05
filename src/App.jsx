import { useState, useEffect } from 'react';
import UtilityCard from './components/UtilityCard';
import UsageChart from './components/UsageChart';
import './index.css';
import './App.css';


const INITIAL_DEVICES = [
  { id: 1, name: 'Living Room AC', room: 'Living Room', watts: 1450, isOn: true },
  { id: 2, name: 'Water Heater', room: 'Bathroom', watts: 2000, isOn: false },
  { id: 3, name: 'Smart Refrigerator', room: 'Kitchen', watts: 180, isOn: true },
  { id: 4, name: 'Garden Pump', room: 'Outdoor', watts: 750, isOn: false },
  { id: 5, name: 'Home Office Setup', room: 'Study', watts: 320, isOn: true },
];

export default function App() {
  const [devices, setDevices] = useState(INITIAL_DEVICES);
  const [liveMode, setLiveMode] = useState(true);
  const [waterUsage, setWaterUsage] = useState(342);
  const [solarOutput, setSolarOutput] = useState(3.8);

  // Calculate total live watts from active devices
  const activeWatts = devices.reduce((sum, d) => (d.isOn ? sum + d.watts : sum), 0);
  const activeKw = (activeWatts / 1000).toFixed(2);

  // Simulate real-time sensor updates every 3 seconds
  useEffect(() => {
    if (!liveMode) return;
    const timer = setInterval(() => {
      setWaterUsage((prev) => +(prev + (Math.random() > 0.4 ? 1 : 0)).toFixed(0));
      setSolarOutput((prev) => +(Math.max(1.2, Math.min(5.0, prev + (Math.random() - 0.48) * 0.2))).toFixed(2));
    }, 3000);
    return () => clearInterval(timer);
  }, [liveMode]);

  const toggleDevice = (id) => {
    setDevices((prev) =>
      prev.map((device) => (device.id === id ? { ...device, isOn: !device.isOn } : device))
    );
  };

  return (
    <div className="dashboard">
      <header className="topbar">
        <div>
          <h1>Smart Utility Dashboard</h1>
          <p className="subtitle">Real-time home energy, water & device monitoring</p>
        </div>
        <button
          className={`live-toggle ${liveMode ? 'live-on' : 'live-off'}`}
          onClick={() => setLiveMode(!liveMode)}
        >
          <span className="dot" />
          {liveMode ? 'Live Sensors Active' : 'Sensors Paused'}
        </button>
      </header>

      {activeWatts > 3000 && (
        <div className="alert-banner">
          High Load Alert: Current power draw ({activeKw} kW) exceeds recommended 3.0 kW threshold.
        </div>
      )}

      <section className="cards-grid">
        <UtilityCard
          title="Current Power Load"
          value={activeKw}
          unit="kW"
          trend={`${devices.filter((d) => d.isOn).length} of ${devices.length} devices active`}
          isPositive={activeWatts <= 3000}
          icon="⚡"
          accentColor="#3b82f6"
        />
        <UtilityCard
          title="Water Consumption"
          value={waterUsage}
          unit="Liters"
          trend="-8% vs yesterday"
          isPositive={true}
          icon="💧"
          accentColor="#06b6d4"
        />
        <UtilityCard
          title="Solar Generation"
          value={solarOutput}
          unit="kW"
          trend="Offsetting 68% of load"
          isPositive={true}
          icon="☀️"
          accentColor="#10b981"
        />
        <UtilityCard
          title="Est. Monthly Bill"
          value="₹2,480"
          unit="INR"
          trend="On track under budget"
          isPositive={true}
          icon="📊"
          accentColor="#8b5cf6"
        />
      </section>

      <section className="main-grid">
        <UsageChart />

        <div className="panel">
          <div className="panel-header">
            <h2>Smart Devices</h2>
            <span className="badge">{activeWatts} W total</span>
          </div>

          <div className="device-list">
            {devices.map((device) => (
              <div key={device.id} className={`device-item ${device.isOn ? 'device-on' : ''}`}>
                <div>
                  <div className="device-name">{device.name}</div>
                  <div className="device-meta">
                    {device.room} • {device.watts} W
                  </div>
                </div>
                <button
                  className={`switch-btn ${device.isOn ? 'on' : 'off'}`}
                  onClick={() => toggleDevice(device.id)}
                >
                  {device.isOn ? 'ON' : 'OFF'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}