// BMI Calculation and Classification
export function calculateBMI(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  return Math.round(bmi * 10) / 10;
}

export function getBMICategory(bmi) {
  if (bmi < 18.5) {
    return {
      category: 'Underweight',
      color: '#3498db',
      colorName: 'blue',
      recommendation: 'Consider consulting a nutritionist for a healthy weight gain plan.',
      riskLevel: 'moderate'
    };
  } else if (bmi >= 18.5 && bmi < 25) {
    return {
      category: 'Normal Weight',
      color: '#27ae60',
      colorName: 'green',
      recommendation: 'Great! Maintain your healthy lifestyle with balanced diet and exercise.',
      riskLevel: 'low'
    };
  } else if (bmi >= 25 && bmi < 30) {
    return {
      category: 'Overweight',
      color: '#f39c12',
      colorName: 'orange',
      recommendation: 'Consider lifestyle modifications. Consult a doctor for personalized advice.',
      riskLevel: 'moderate'
    };
  } else {
    return {
      category: 'Obese',
      color: '#e74c3c',
      colorName: 'red',
      recommendation: 'Please consult a doctor immediately for a comprehensive health assessment.',
      riskLevel: 'high'
    };
  }
}

// Temperature Classification (in Celsius)
export function getTemperatureStatus(tempCelsius) {
  if (tempCelsius < 35) {
    return {
      status: 'Hypothermia',
      color: '#3498db',
      colorName: 'blue',
      recommendation: 'Body temperature is too low. Seek immediate medical attention.',
      riskLevel: 'critical'
    };
  } else if (tempCelsius >= 35 && tempCelsius < 36.1) {
    return {
      status: 'Low',
      color: '#5dade2',
      colorName: 'lightblue',
      recommendation: 'Temperature is slightly low. Keep warm and monitor.',
      riskLevel: 'moderate'
    };
  } else if (tempCelsius >= 36.1 && tempCelsius <= 37.2) {
    return {
      status: 'Normal',
      color: '#27ae60',
      colorName: 'green',
      recommendation: 'Body temperature is normal.',
      riskLevel: 'low'
    };
  } else if (tempCelsius > 37.2 && tempCelsius <= 38) {
    return {
      status: 'Elevated',
      color: '#f39c12',
      colorName: 'orange',
      recommendation: 'Slight fever detected. Rest and stay hydrated.',
      riskLevel: 'moderate'
    };
  } else if (tempCelsius > 38 && tempCelsius <= 39.4) {
    return {
      status: 'Fever',
      color: '#e67e22',
      colorName: 'darkorange',
      recommendation: 'Fever detected. Consider taking fever-reducing medication and consult a doctor if it persists.',
      riskLevel: 'high'
    };
  } else {
    return {
      status: 'High Fever',
      color: '#e74c3c',
      colorName: 'red',
      recommendation: 'High fever! Seek immediate medical attention.',
      riskLevel: 'critical'
    };
  }
}

// Heart Rate Classification (for adults at rest)
export function getHeartRateStatus(bpm, age = 30) {
  // Simplified classification for adults
  if (bpm < 60) {
    return {
      status: 'Bradycardia',
      color: '#3498db',
      colorName: 'blue',
      recommendation: 'Heart rate is below normal. This may be normal for athletes, but consult a doctor if you experience symptoms.',
      riskLevel: 'moderate'
    };
  } else if (bpm >= 60 && bpm <= 100) {
    return {
      status: 'Normal',
      color: '#27ae60',
      colorName: 'green',
      recommendation: 'Resting heart rate is within normal range.',
      riskLevel: 'low'
    };
  } else if (bpm > 100 && bpm <= 120) {
    return {
      status: 'Elevated',
      color: '#f39c12',
      colorName: 'orange',
      recommendation: 'Heart rate is slightly elevated. This could be due to stress, caffeine, or physical activity.',
      riskLevel: 'moderate'
    };
  } else {
    return {
      status: 'Tachycardia',
      color: '#e74c3c',
      colorName: 'red',
      recommendation: 'Heart rate is high. Seek medical attention if this persists or you feel unwell.',
      riskLevel: 'high'
    };
  }
}

// Blood Pressure Classification
export function getBloodPressureStatus(systolic, diastolic) {
  if (systolic < 90 || diastolic < 60) {
    return {
      status: 'Low (Hypotension)',
      color: '#3498db',
      colorName: 'blue',
      recommendation: 'Blood pressure is low. Stay hydrated and consult a doctor if you feel dizzy.',
      riskLevel: 'moderate'
    };
  } else if (systolic < 120 && diastolic < 80) {
    return {
      status: 'Normal',
      color: '#27ae60',
      colorName: 'green',
      recommendation: 'Blood pressure is healthy. Keep up the good work!',
      riskLevel: 'low'
    };
  } else if (systolic >= 120 && systolic <= 129 && diastolic < 80) {
    return {
      status: 'Elevated',
      color: '#f1c40f',
      colorName: 'yellow',
      recommendation: 'Blood pressure is elevated. Consider lifestyle changes to prevent hypertension.',
      riskLevel: 'moderate'
    };
  } else if ((systolic >= 130 && systolic <= 139) || (diastolic >= 80 && diastolic <= 89)) {
    return {
      status: 'High (Stage 1)',
      color: '#e67e22',
      colorName: 'orange',
      recommendation: 'Stage 1 hypertension. Lifestyle changes recommended. Consult a doctor.',
      riskLevel: 'high'
    };
  } else if (systolic >= 140 || diastolic >= 90) {
    return {
      status: 'High (Stage 2)',
      color: '#e74c3c',
      colorName: 'red',
      recommendation: 'Stage 2 hypertension. Please consult a doctor for treatment.',
      riskLevel: 'high'
    };
  } else {
    return {
      status: 'Hypertensive Crisis',
      color: '#c0392b',
      colorName: 'darkred',
      recommendation: 'EMERGENCY: Seek immediate medical attention!',
      riskLevel: 'critical'
    };
  }
}

// Overall Health Score (0-100)
export function calculateHealthScore(bmi, temperature, heartRate, bloodPressure) {
  let score = 100;

  // BMI scoring (max deduction: 30)
  if (bmi) {
    const bmiInfo = getBMICategory(bmi);
    if (bmiInfo.riskLevel === 'high') score -= 30;
    else if (bmiInfo.riskLevel === 'moderate') score -= 15;
  }

  // Temperature scoring (max deduction: 25)
  if (temperature) {
    const tempInfo = getTemperatureStatus(temperature);
    if (tempInfo.riskLevel === 'critical') score -= 25;
    else if (tempInfo.riskLevel === 'high') score -= 20;
    else if (tempInfo.riskLevel === 'moderate') score -= 10;
  }

  // Heart rate scoring (max deduction: 25)
  if (heartRate) {
    const hrInfo = getHeartRateStatus(heartRate);
    if (hrInfo.riskLevel === 'high') score -= 25;
    else if (hrInfo.riskLevel === 'moderate') score -= 12;
  }

  // Blood pressure scoring (max deduction: 20)
  if (bloodPressure?.systolic && bloodPressure?.diastolic) {
    const bpInfo = getBloodPressureStatus(bloodPressure.systolic, bloodPressure.diastolic);
    if (bpInfo.riskLevel === 'critical') score -= 20;
    else if (bpInfo.riskLevel === 'high') score -= 15;
    else if (bpInfo.riskLevel === 'moderate') score -= 8;
  }

  return Math.max(0, Math.min(100, score));
}

export function getHealthScoreLabel(score) {
  if (score >= 90) return { label: 'Excellent', color: '#27ae60' };
  if (score >= 75) return { label: 'Good', color: '#2ecc71' };
  if (score >= 60) return { label: 'Fair', color: '#f39c12' };
  if (score >= 40) return { label: 'Poor', color: '#e67e22' };
  return { label: 'Critical', color: '#e74c3c' };
}
