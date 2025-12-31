# Patient Health Calculator

A comprehensive medical vitals assessment system built with React and Vite. This application helps healthcare professionals and patients track vital health metrics including BMI, temperature, heart rate, and blood pressure.

## Features

### 1. BMI Calculator
- Input weight (kg) and height (cm)
- Calculates Body Mass Index with visual gauge display
- Color-coded categories:
  - **Blue**: Underweight (BMI < 18.5)
  - **Green**: Normal Weight (BMI 18.5 - 24.9)
  - **Orange**: Overweight (BMI 25 - 29.9)
  - **Red**: Obese (BMI >= 30)
- Personalized health recommendations
- Visual BMI scale indicator

### 2. Vitals Checker
- **Temperature**: Monitors body temperature (°C)
  - Detects hypothermia, fever, and normal ranges
- **Heart Rate**: Checks resting heart rate (BPM)
  - Identifies bradycardia, normal, elevated, and tachycardia
- **Blood Pressure**: Systolic/Diastolic measurement (mmHg)
  - Classifications from hypotension to hypertensive crisis
- **Overall Health Score**: 0-100 score based on all vitals
- Risk level indicators with recommendations

### 3. Health History
- Automatic saving of all health records
- Filter by record type (BMI/Vitals)
- View detailed history with timestamps
- Delete individual or all records
- Statistics summary dashboard
- Data persists in browser local storage

## Tech Stack

- **React 19** - UI Library
- **Vite 7** - Build Tool
- **CSS3** - Styling with CSS Variables
- **Local Storage** - Data Persistence
- **Context API** - State Management

## Project Structure

```
patient-health-calculator/
├── public/
│   └── health-icon.svg
├── src/
│   ├── components/
│   │   ├── BMICalculator.jsx
│   │   ├── BMICalculator.css
│   │   ├── VitalsChecker.jsx
│   │   ├── VitalsChecker.css
│   │   ├── HealthHistory.jsx
│   │   ├── HealthHistory.css
│   │   ├── GaugeChart.jsx
│   │   └── GaugeChart.css
│   ├── context/
│   │   └── HealthContext.jsx
│   ├── utils/
│   │   └── healthCalculations.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── start.bat
├── stop.bat
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Navigate to the project folder:
```bash
cd patient-health-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Or use the batch files:
- **start.bat** - Starts the development server
- **stop.bat** - Stops all Node processes

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` folder.

## Usage

1. **BMI Calculator Tab**
   - Enter patient name (optional)
   - Input weight in kilograms
   - Input height in centimeters
   - Click "Calculate BMI"
   - View results with visual gauge and recommendations

2. **Vitals Check Tab**
   - Enter any or all vital measurements
   - Temperature in Celsius (36.1-37.2°C normal)
   - Heart rate in BPM (60-100 normal)
   - Blood pressure (systolic/diastolic)
   - Get overall health score

3. **History Tab**
   - View all past records
   - Filter by type
   - Delete individual records
   - Clear all history
   - View statistics summary

## Health Reference Ranges

| Vital | Normal Range |
|-------|--------------|
| BMI | 18.5 - 24.9 |
| Temperature | 36.1 - 37.2°C |
| Heart Rate | 60 - 100 BPM |
| Blood Pressure | < 120/80 mmHg |

## Disclaimer

This application is for **informational purposes only** and should not replace professional medical advice, diagnosis, or treatment. Always consult a healthcare provider for medical concerns.

## Screenshots

The application features:
- Professional medical-style UI
- Animated background elements
- Responsive design for all devices
- Color-coded health indicators
- Interactive gauges and charts

## License

This project is created for educational purposes.

---

Built with React + Vite | Patient Health Calculator v1.0
