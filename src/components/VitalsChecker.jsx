import { useState } from 'react';
import {
  getTemperatureStatus,
  getHeartRateStatus,
  getBloodPressureStatus,
  calculateHealthScore,
  getHealthScoreLabel
} from '../utils/healthCalculations';
import { useHealth } from '../context/HealthContext';
import './VitalsChecker.css';

function VitalsChecker() {
  const { addRecord } = useHealth();
  const [formData, setFormData] = useState({
    patientName: '',
    temperature: '',
    heartRate: '',
    systolic: '',
    diastolic: ''
  });
  const [results, setResults] = useState(null);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (formData.temperature && (formData.temperature < 30 || formData.temperature > 45)) {
      newErrors.temperature = 'Temperature must be between 30-45°C';
    }

    if (formData.heartRate && (formData.heartRate < 30 || formData.heartRate > 250)) {
      newErrors.heartRate = 'Heart rate must be between 30-250 BPM';
    }

    if (formData.systolic && (formData.systolic < 60 || formData.systolic > 250)) {
      newErrors.systolic = 'Systolic must be between 60-250 mmHg';
    }

    if (formData.diastolic && (formData.diastolic < 40 || formData.diastolic > 150)) {
      newErrors.diastolic = 'Diastolic must be between 40-150 mmHg';
    }

    if (!formData.temperature && !formData.heartRate && !formData.systolic) {
      newErrors.general = 'Please enter at least one vital sign';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const temp = formData.temperature ? parseFloat(formData.temperature) : null;
    const hr = formData.heartRate ? parseInt(formData.heartRate) : null;
    const sys = formData.systolic ? parseInt(formData.systolic) : null;
    const dia = formData.diastolic ? parseInt(formData.diastolic) : null;

    const vitalsResults = {};

    if (temp) {
      vitalsResults.temperature = {
        value: temp,
        ...getTemperatureStatus(temp)
      };
    }

    if (hr) {
      vitalsResults.heartRate = {
        value: hr,
        ...getHeartRateStatus(hr)
      };
    }

    if (sys && dia) {
      vitalsResults.bloodPressure = {
        systolic: sys,
        diastolic: dia,
        ...getBloodPressureStatus(sys, dia)
      };
    }

    // Calculate overall health score
    const healthScore = calculateHealthScore(
      null,
      temp,
      hr,
      sys && dia ? { systolic: sys, diastolic: dia } : null
    );
    const scoreLabel = getHealthScoreLabel(healthScore);

    vitalsResults.overallScore = {
      score: healthScore,
      ...scoreLabel
    };

    setResults(vitalsResults);

    // Determine highest risk level
    const riskLevels = Object.values(vitalsResults)
      .filter(r => r.riskLevel)
      .map(r => r.riskLevel);
    const highestRisk = riskLevels.includes('critical') ? 'critical'
      : riskLevels.includes('high') ? 'high'
      : riskLevels.includes('moderate') ? 'moderate' : 'low';

    // Save to health records
    addRecord({
      type: 'Vitals',
      patientName: formData.patientName || 'Anonymous',
      values: {
        temperature: temp,
        heartRate: hr,
        systolic: sys,
        diastolic: dia,
        healthScore
      },
      result: scoreLabel.label,
      riskLevel: highestRisk
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name] || errors.general) {
      setErrors(prev => ({ ...prev, [name]: '', general: '' }));
    }
  };

  const handleReset = () => {
    setFormData({
      patientName: '',
      temperature: '',
      heartRate: '',
      systolic: '',
      diastolic: ''
    });
    setResults(null);
    setErrors({});
  };

  const getStatusIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'low':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
        );
      case 'moderate':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
          </svg>
        );
      case 'high':
      case 'critical':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="vitals-checker">
      <div className="checker-header">
        <div className="header-icon vitals-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
        </div>
        <div>
          <h2>Vitals Checker</h2>
          <p>Temperature, Heart Rate & Blood Pressure Assessment</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="vitals-form">
        <div className="form-group">
          <label htmlFor="patientName">
            <span className="label-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </span>
            Patient Name (Optional)
          </label>
          <input
            type="text"
            id="patientName"
            name="patientName"
            value={formData.patientName}
            onChange={handleInputChange}
            placeholder="Enter patient name"
          />
        </div>

        {errors.general && (
          <div className="error-banner">{errors.general}</div>
        )}

        <div className="vitals-grid">
          {/* Temperature */}
          <div className="vital-input-card">
            <div className="vital-icon temperature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
              </svg>
            </div>
            <h3>Temperature</h3>
            <div className="input-wrapper">
              <input
                type="number"
                id="temperature"
                name="temperature"
                value={formData.temperature}
                onChange={handleInputChange}
                placeholder="37.0"
                step="0.1"
                min="30"
                max="45"
                className={errors.temperature ? 'error' : ''}
              />
              <span className="input-unit">°C</span>
            </div>
            {errors.temperature && <span className="error-message">{errors.temperature}</span>}
            <small className="input-hint">Normal: 36.1 - 37.2°C</small>
          </div>

          {/* Heart Rate */}
          <div className="vital-input-card">
            <div className="vital-icon heart-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
              </svg>
            </div>
            <h3>Heart Rate</h3>
            <div className="input-wrapper">
              <input
                type="number"
                id="heartRate"
                name="heartRate"
                value={formData.heartRate}
                onChange={handleInputChange}
                placeholder="72"
                min="30"
                max="250"
                className={errors.heartRate ? 'error' : ''}
              />
              <span className="input-unit">BPM</span>
            </div>
            {errors.heartRate && <span className="error-message">{errors.heartRate}</span>}
            <small className="input-hint">Normal: 60 - 100 BPM</small>
          </div>

          {/* Blood Pressure */}
          <div className="vital-input-card blood-pressure-card">
            <div className="vital-icon bp-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2v20M2 12h20"/>
                <circle cx="12" cy="12" r="4"/>
              </svg>
            </div>
            <h3>Blood Pressure</h3>
            <div className="bp-inputs">
              <div className="bp-input">
                <input
                  type="number"
                  id="systolic"
                  name="systolic"
                  value={formData.systolic}
                  onChange={handleInputChange}
                  placeholder="120"
                  min="60"
                  max="250"
                  className={errors.systolic ? 'error' : ''}
                />
                <span className="input-label">Systolic</span>
              </div>
              <span className="bp-divider">/</span>
              <div className="bp-input">
                <input
                  type="number"
                  id="diastolic"
                  name="diastolic"
                  value={formData.diastolic}
                  onChange={handleInputChange}
                  placeholder="80"
                  min="40"
                  max="150"
                  className={errors.diastolic ? 'error' : ''}
                />
                <span className="input-label">Diastolic</span>
              </div>
              <span className="input-unit">mmHg</span>
            </div>
            {(errors.systolic || errors.diastolic) && (
              <span className="error-message">{errors.systolic || errors.diastolic}</span>
            )}
            <small className="input-hint">Normal: &lt;120/80 mmHg</small>
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
              <polyline points="22 4 12 14.01 9 11.01"/>
            </svg>
            Check Vitals
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
              <path d="M3 3v5h5"/>
            </svg>
            Reset
          </button>
        </div>
      </form>

      {results && (
        <div className="vitals-results">
          {/* Overall Health Score */}
          {results.overallScore && (
            <div className="health-score-card">
              <h3>Overall Health Score</h3>
              <div className="score-display">
                <div
                  className="score-circle"
                  style={{
                    '--score': results.overallScore.score,
                    '--score-color': results.overallScore.color
                  }}
                >
                  <span className="score-value">{results.overallScore.score}</span>
                  <span className="score-label">{results.overallScore.label}</span>
                </div>
              </div>
              <div className="score-bar">
                <div
                  className="score-fill"
                  style={{
                    width: `${results.overallScore.score}%`,
                    backgroundColor: results.overallScore.color
                  }}
                />
              </div>
            </div>
          )}

          <div className="results-grid">
            {/* Temperature Result */}
            {results.temperature && (
              <div className={`result-card vitals-result ${results.temperature.riskLevel}`}>
                <div className="result-header">
                  <div className="result-icon temperature-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Temperature</h4>
                    <span className="result-value">{results.temperature.value}°C</span>
                  </div>
                </div>
                <div className="result-status" style={{ color: results.temperature.color }}>
                  <span className="status-icon">{getStatusIcon(results.temperature.riskLevel)}</span>
                  {results.temperature.status}
                </div>
                <p className="result-recommendation">{results.temperature.recommendation}</p>
              </div>
            )}

            {/* Heart Rate Result */}
            {results.heartRate && (
              <div className={`result-card vitals-result ${results.heartRate.riskLevel}`}>
                <div className="result-header">
                  <div className="result-icon heart-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Heart Rate</h4>
                    <span className="result-value">{results.heartRate.value} BPM</span>
                  </div>
                </div>
                <div className="result-status" style={{ color: results.heartRate.color }}>
                  <span className="status-icon">{getStatusIcon(results.heartRate.riskLevel)}</span>
                  {results.heartRate.status}
                </div>
                <p className="result-recommendation">{results.heartRate.recommendation}</p>
              </div>
            )}

            {/* Blood Pressure Result */}
            {results.bloodPressure && (
              <div className={`result-card vitals-result ${results.bloodPressure.riskLevel}`}>
                <div className="result-header">
                  <div className="result-icon bp-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2v20M2 12h20"/>
                      <circle cx="12" cy="12" r="4"/>
                    </svg>
                  </div>
                  <div>
                    <h4>Blood Pressure</h4>
                    <span className="result-value">
                      {results.bloodPressure.systolic}/{results.bloodPressure.diastolic} mmHg
                    </span>
                  </div>
                </div>
                <div className="result-status" style={{ color: results.bloodPressure.color }}>
                  <span className="status-icon">{getStatusIcon(results.bloodPressure.riskLevel)}</span>
                  {results.bloodPressure.status}
                </div>
                <p className="result-recommendation">{results.bloodPressure.recommendation}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default VitalsChecker;
