import { useState } from 'react';
import { HealthProvider } from './context/HealthContext';
import BMICalculator from './components/BMICalculator';
import VitalsChecker from './components/VitalsChecker';
import HealthHistory from './components/HealthHistory';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('bmi');

  const tabs = [
    {
      id: 'bmi',
      label: 'BMI Calculator',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
          <circle cx="12" cy="7" r="4"/>
        </svg>
      )
    },
    {
      id: 'vitals',
      label: 'Vitals Check',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
        </svg>
      )
    },
    {
      id: 'history',
      label: 'History',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      )
    }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'bmi':
        return <BMICalculator />;
      case 'vitals':
        return <VitalsChecker />;
      case 'history':
        return <HealthHistory />;
      default:
        return <BMICalculator />;
    }
  };

  return (
    <HealthProvider>
      <div className="app">
        {/* Animated Background */}
        <div className="bg-animation">
          <div className="pulse-ring"></div>
          <div className="pulse-ring delay-1"></div>
          <div className="pulse-ring delay-2"></div>
        </div>

        {/* Header */}
        <header className="app-header">
          <div className="header-content">
            <div className="logo">
              <div className="logo-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
                </svg>
              </div>
              <div className="logo-text">
                <h1>Patient Health Calculator</h1>
                <span>Medical Vitals Assessment System</span>
              </div>
            </div>
            <div className="header-badge">
              <span className="badge-dot"></span>
              Healthcare
            </div>
          </div>
        </header>

        {/* Navigation Tabs */}
        <nav className="tab-nav">
          <div className="tab-container">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
                {activeTab === tab.id && <span className="tab-indicator"></span>}
              </button>
            ))}
          </div>
        </nav>

        {/* Main Content */}
        <main className="app-main">
          <div className="content-container">
            {renderContent()}
          </div>
        </main>

        {/* Footer */}
        <footer className="app-footer">
          <p>
            <span className="footer-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <path d="M12 16v-4M12 8h.01"/>
              </svg>
            </span>
            This tool is for informational purposes only and does not replace professional medical advice.
          </p>
          <p className="footer-credits">
            Built with React + Vite | Patient Health Calculator v1.0
          </p>
        </footer>
      </div>
    </HealthProvider>
  );
}

export default App;
