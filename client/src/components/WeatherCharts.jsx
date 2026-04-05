import React, { useMemo } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { useUnits } from '../context/UnitsContext';
import { useTheme } from '../context/ThemeContext';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend);

const WeatherCharts = ({ daily }) => {
  const { convertTemp, units } = useUnits();
  const { darkMode } = useTheme();

  // Dynamic colors based on theme
  const textColor = darkMode ? '#ffffff' : '#1a1a2e';
  const gridColor = darkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)';
  const tooltipBackground = darkMode ? 'rgba(0,0,0,0.8)' : 'rgba(255,255,255,0.9)';
  const tooltipTitleColor = darkMode ? '#fff' : '#000';
  const tooltipBodyColor = darkMode ? '#ddd' : '#333';

  const labels = daily.map(day => new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }));

  const tempData = {
    labels,
    datasets: [
      {
        label: `Max Temp (°${units})`,
        data: daily.map(day => parseFloat(convertTemp(day.temp.max))),
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        tension: 0.3,
        borderWidth: 2,
        pointBackgroundColor: 'rgb(255, 99, 132)',
        pointBorderColor: '#fff',
        pointRadius: 4,
        pointHoverRadius: 6
      },
      {
        label: `Min Temp (°${units})`,
        data: daily.map(day => parseFloat(convertTemp(day.temp.min))),
        borderColor: 'rgb(53, 162, 235)',
        backgroundColor: 'rgba(53, 162, 235, 0.2)',
        tension: 0.3,
        borderWidth: 2,
        pointBackgroundColor: 'rgb(53, 162, 235)',
        pointBorderColor: '#fff',
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const rainData = {
    labels,
    datasets: [
      {
        label: 'Rain Probability (%)',
        data: daily.map(day => Math.round((day.pop || 0) * 100)),
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderRadius: 8,
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1
      }
    ]
  };

  const windData = {
    labels,
    datasets: [
      {
        label: 'Wind Speed (m/s)',
        data: daily.map(day => day.wind_speed),
        borderColor: 'rgb(255, 159, 64)',
        backgroundColor: 'rgba(255, 159, 64, 0.2)',
        tension: 0.3,
        borderWidth: 2,
        fill: true,
        pointBackgroundColor: 'rgb(255, 159, 64)',
        pointBorderColor: '#fff',
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  };

  const chartOptions = (yAxisLabel) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: textColor, font: { size: 12, weight: 'bold' } }
      },
      tooltip: {
        backgroundColor: tooltipBackground,
        titleColor: tooltipTitleColor,
        bodyColor: tooltipBodyColor,
        borderColor: darkMode ? '#fff' : '#333',
        borderWidth: 1
      }
    },
    scales: {
      y: {
        ticks: { color: textColor },
        grid: { color: gridColor },
        title: {
          display: true,
          text: yAxisLabel,
          color: textColor,
          font: { weight: 'bold', size: 12 }
        }
      },
      x: {
        ticks: { color: textColor, maxRotation: 45, minRotation: 45 },
        grid: { color: gridColor },
        title: {
          display: true,
          text: 'Day',
          color: textColor,
          font: { weight: 'bold', size: 12 }
        }
      }
    }
  });

  return (
    <div className="glass-card p-4 mb-4">
      <h4 className="text-white mb-3">📊 Weather Charts</h4>
      <div className="row g-4">
        <div className="col-12 col-md-6" style={{ height: '320px' }}>
          <Line data={tempData} options={chartOptions(`Temperature (°${units})`)} />
        </div>
        <div className="col-12 col-md-6" style={{ height: '320px' }}>
          <Bar data={rainData} options={chartOptions('Probability (%)')} />
        </div>
        <div className="col-12" style={{ height: '320px' }}>
          <Line data={windData} options={chartOptions('Wind Speed (m/s)')} />
        </div>
      </div>
    </div>
  );
};

export default WeatherCharts;