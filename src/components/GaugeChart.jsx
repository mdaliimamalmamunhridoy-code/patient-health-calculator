import { useEffect, useState } from 'react';
import './GaugeChart.css';

function GaugeChart({
  value,
  min = 0,
  max = 100,
  label,
  unit = '',
  color = '#27ae60',
  zones = []
}) {
  const [animatedValue, setAnimatedValue] = useState(min);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value);
    }, 100);
    return () => clearTimeout(timer);
  }, [value]);

  // Calculate rotation angle (-135 to 135 degrees = 270 degree arc)
  const normalizedValue = Math.min(Math.max(animatedValue, min), max);
  const percentage = (normalizedValue - min) / (max - min);
  const rotation = -135 + (percentage * 270);

  return (
    <div className="gauge-container">
      <div className="gauge">
        <div className="gauge-body">
          {/* Background arc zones */}
          {zones.length > 0 ? (
            zones.map((zone, index) => (
              <div
                key={index}
                className="gauge-zone"
                style={{
                  '--zone-start': `${((zone.min - min) / (max - min)) * 270 - 135}deg`,
                  '--zone-end': `${((zone.max - min) / (max - min)) * 270 - 135}deg`,
                  '--zone-color': zone.color
                }}
              />
            ))
          ) : (
            <div className="gauge-fill" style={{ '--gauge-color': color }} />
          )}

          {/* Needle */}
          <div
            className="gauge-needle"
            style={{
              transform: `rotate(${rotation}deg)`,
              '--needle-color': color
            }}
          >
            <div className="needle" />
          </div>

          {/* Center cover */}
          <div className="gauge-cover">
            <span className="gauge-value" style={{ color }}>
              {value !== null && value !== undefined ? value : '--'}
            </span>
            <span className="gauge-unit">{unit}</span>
          </div>
        </div>
      </div>
      <div className="gauge-label">{label}</div>
    </div>
  );
}

export default GaugeChart;
