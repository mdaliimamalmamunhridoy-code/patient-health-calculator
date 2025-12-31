import { createContext, useContext, useState, useEffect } from 'react';

const HealthContext = createContext();

export function HealthProvider({ children }) {
  const [healthRecords, setHealthRecords] = useState(() => {
    const saved = localStorage.getItem('healthRecords');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('healthRecords', JSON.stringify(healthRecords));
  }, [healthRecords]);

  const addRecord = (record) => {
    const newRecord = {
      ...record,
      id: Date.now(),
      timestamp: new Date().toISOString(),
    };
    setHealthRecords(prev => [newRecord, ...prev]);
  };

  const deleteRecord = (id) => {
    setHealthRecords(prev => prev.filter(record => record.id !== id));
  };

  const clearAllRecords = () => {
    setHealthRecords([]);
  };

  return (
    <HealthContext.Provider value={{
      healthRecords,
      addRecord,
      deleteRecord,
      clearAllRecords
    }}>
      {children}
    </HealthContext.Provider>
  );
}

export function useHealth() {
  const context = useContext(HealthContext);
  if (!context) {
    throw new Error('useHealth must be used within a HealthProvider');
  }
  return context;
}
