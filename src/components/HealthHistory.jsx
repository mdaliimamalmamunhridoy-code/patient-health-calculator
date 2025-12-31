import { useState } from 'react';
import { useHealth } from '../context/HealthContext';
import './HealthHistory.css';

function HealthHistory() {
  const { healthRecords, deleteRecord, clearAllRecords } = useHealth();
  const [filter, setFilter] = useState('all');
  const [showConfirmClear, setShowConfirmClear] = useState(false);

  const filteredRecords = filter === 'all'
    ? healthRecords
    : healthRecords.filter(record => record.type === filter);

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getRiskBadgeClass = (riskLevel) => {
    switch (riskLevel) {
      case 'low': return 'badge-green';
      case 'moderate': return 'badge-yellow';
      case 'high': return 'badge-orange';
      case 'critical': return 'badge-red';
      default: return 'badge-gray';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'BMI':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        );
      case 'Vitals':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <path d="M12 8v4l2 2"/>
          </svg>
        );
    }
  };

  const handleClearAll = () => {
    clearAllRecords();
    setShowConfirmClear(false);
  };

  const getRecordDetails = (record) => {
    if (record.type === 'BMI') {
      return (
        <div className="record-details">
          <span>Weight: {record.values.weight} kg</span>
          <span>Height: {record.values.height} cm</span>
          <span>BMI: {record.values.bmi}</span>
        </div>
      );
    } else if (record.type === 'Vitals') {
      return (
        <div className="record-details">
          {record.values.temperature && <span>Temp: {record.values.temperature}°C</span>}
          {record.values.heartRate && <span>HR: {record.values.heartRate} BPM</span>}
          {record.values.systolic && record.values.diastolic && (
            <span>BP: {record.values.systolic}/{record.values.diastolic}</span>
          )}
          {record.values.healthScore && <span>Score: {record.values.healthScore}</span>}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="health-history">
      <div className="history-header">
        <div className="header-icon history-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
        </div>
        <div>
          <h2>Health History</h2>
          <p>View and manage your health records</p>
        </div>
      </div>

      <div className="history-controls">
        <div className="filter-tabs">
          <button
            className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All Records
          </button>
          <button
            className={`filter-tab ${filter === 'BMI' ? 'active' : ''}`}
            onClick={() => setFilter('BMI')}
          >
            BMI
          </button>
          <button
            className={`filter-tab ${filter === 'Vitals' ? 'active' : ''}`}
            onClick={() => setFilter('Vitals')}
          >
            Vitals
          </button>
        </div>

        {healthRecords.length > 0 && (
          <button
            className="btn btn-danger"
            onClick={() => setShowConfirmClear(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="3 6 5 6 21 6"/>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            </svg>
            Clear All
          </button>
        )}
      </div>

      {/* Confirm Clear Modal */}
      {showConfirmClear && (
        <div className="modal-overlay" onClick={() => setShowConfirmClear(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon warning">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
              </svg>
            </div>
            <h3>Clear All Records?</h3>
            <p>This action cannot be undone. All {healthRecords.length} records will be permanently deleted.</p>
            <div className="modal-actions">
              <button
                className="btn btn-secondary"
                onClick={() => setShowConfirmClear(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={handleClearAll}
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}

      {filteredRecords.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
              <polyline points="10 9 9 9 8 9"/>
            </svg>
          </div>
          <h3>No Records Found</h3>
          <p>
            {filter === 'all'
              ? 'Start by calculating your BMI or checking your vitals. Your records will appear here.'
              : `No ${filter} records found. Try a different filter or add new records.`}
          </p>
        </div>
      ) : (
        <div className="records-list">
          <div className="records-count">
            Showing {filteredRecords.length} of {healthRecords.length} records
          </div>

          {filteredRecords.map((record) => (
            <div key={record.id} className={`record-card ${record.riskLevel}`}>
              <div className="record-type">
                <span className={`type-icon ${record.type.toLowerCase()}`}>
                  {getTypeIcon(record.type)}
                </span>
                <div className="record-info">
                  <span className="record-type-label">{record.type} Check</span>
                  <span className="record-date">{formatDate(record.timestamp)}</span>
                </div>
              </div>

              <div className="record-body">
                <div className="record-patient">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                  {record.patientName}
                </div>
                {getRecordDetails(record)}
              </div>

              <div className="record-footer">
                <div className="record-result">
                  <span className={`risk-badge ${getRiskBadgeClass(record.riskLevel)}`}>
                    {record.result}
                  </span>
                </div>
                <button
                  className="btn-icon delete-btn"
                  onClick={() => deleteRecord(record.id)}
                  title="Delete record"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="3 6 5 6 21 6"/>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                    <line x1="10" y1="11" x2="10" y2="17"/>
                    <line x1="14" y1="11" x2="14" y2="17"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Statistics */}
      {healthRecords.length > 0 && (
        <div className="history-stats">
          <h3>Statistics Summary</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-number">{healthRecords.length}</span>
              <span className="stat-label">Total Records</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {healthRecords.filter(r => r.type === 'BMI').length}
              </span>
              <span className="stat-label">BMI Checks</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {healthRecords.filter(r => r.type === 'Vitals').length}
              </span>
              <span className="stat-label">Vitals Checks</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {healthRecords.filter(r => r.riskLevel === 'low').length}
              </span>
              <span className="stat-label">Healthy Results</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HealthHistory;
