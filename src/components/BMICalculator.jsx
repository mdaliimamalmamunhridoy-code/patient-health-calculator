import { useState } from 'react';
import { calculateBMI, getBMICategory } from '../utils/healthCalculations';
import { useHealth } from '../context/HealthContext';
import GaugeChart from './GaugeChart';
import './BMICalculator.css';

function BMICalculator() {
  const { addRecord } = useHealth();
  const [formData, setFormData] = useState({
    patientName: '',
    weight: '',
    height: ''
  });
  const [result, setResult] = useState(null);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.weight || formData.weight <= 0) {
      newErrors.weight = 'Please enter a valid weight';
    } else if (formData.weight < 20 || formData.weight > 300) {
      newErrors.weight = 'Weight must be between 20-300 kg';
    }

    if (!formData.height || formData.height <= 0) {
      newErrors.height = 'Please enter a valid height';
    } else if (formData.height < 50 || formData.height > 250) {
      newErrors.height = 'Height must be between 50-250 cm';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const weight = parseFloat(formData.weight);
    const height = parseFloat(formData.height);
    const bmi = calculateBMI(weight, height);
    const category = getBMICategory(bmi);

    const newResult = {
      bmi,
      ...category,
      weight,
      height
    };

    setResult(newResult);

    // Save to health records
    addRecord({
      type: 'BMI',
      patientName: formData.patientName || 'Anonymous',
      values: { weight, height, bmi },
      result: category.category,
      riskLevel: category.riskLevel
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleReset = () => {
    setFormData({ patientName: '', weight: '', height: '' });
    setResult(null);
    setErrors({});
  };

  return (
    <div className="bmi-calculator">
      <div className="calculator-header">
        <div className="header-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <div>
          <h2>BMI Calculator</h2>
          <p>Body Mass Index Assessment</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bmi-form">
        <div className="form-group">
          <label htmlFor="patientName">
            <span className="label-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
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

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="weight">
              <span className="label-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12h8M12 8v8" />
                </svg>
              </span>
              Weight (kg) *
            </label>
            <input
              type="number"
              id="weight"
              name="weight"
              value={formData.weight}
              onChange={handleInputChange}
              placeholder="e.g., 70"
              step="0.1"
              min="20"
              max="300"
              className={errors.weight ? 'error' : ''}
            />
            {errors.weight && <span className="error-message">{errors.weight}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="height">
              <span className="label-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2v20M2 12h20" />
                </svg>
              </span>
              Height (cm) *
            </label>
            <input
              type="number"
              id="height"
              name="height"
              value={formData.height}
              onChange={handleInputChange}
              placeholder="e.g., 175"
              step="0.1"
              min="50"
              max="250"
              className={errors.height ? 'error' : ''}
            />
            {errors.height && <span className="error-message">{errors.height}</span>}
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            Calculate BMI
          </button>
          <button type="button" onClick={handleReset} className="btn btn-secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            Reset
          </button>
        </div>
      </form>

      {result && (
        <div className={`result-card ${result.colorName}`}>
          <div className="result-gauge">
            <GaugeChart
              value={result.bmi}
              min={10}
              max={45}
              label="BMI Value"
              color={result.color}
            />
          </div>

          <div className="result-details">
            <div className="result-category" style={{ color: result.color }}>
              <span className="status-indicator" style={{ backgroundColor: result.color }} />
              {result.category}
            </div>

            <div className="result-stats">
              <div className="stat">
                <span className="stat-label">Weight</span>
                <span className="stat-value">{result.weight} kg</span>
              </div>
              <div className="stat">
                <span className="stat-label">Height</span>
                <span className="stat-value">{result.height} cm</span>
              </div>
              <div className="stat">
                <span className="stat-label">BMI</span>
                <span className="stat-value">{result.bmi}</span>
              </div>
            </div>

            <div className="recommendation">
              <h4>Recommendation</h4>
              <p>{result.recommendation}</p>
            </div>
          </div>

          <div className="bmi-scale">
            <h4>BMI Categories</h4>
            <div className="scale-bar">
              <div className="scale-section underweight">
                <span>&lt;18.5</span>
                <small>Underweight</small>
              </div>
              <div className="scale-section normal">
                <span>18.5-24.9</span>
                <small>Normal</small>
              </div>
              <div className="scale-section overweight">
                <span>25-29.9</span>
                <small>Overweight</small>
              </div>
              <div className="scale-section obese">
                <span>&gt;30</span>
                <small>Obese</small>
              </div>
            </div>
            <div
              className="scale-indicator"
              style={{
                left: `${Math.min(Math.max((result.bmi - 10) / 35 * 100, 0), 100)}%`,
                backgroundColor: result.color
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default BMICalculator;
