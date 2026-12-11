import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend
);

const commonTooltip = {
  backgroundColor: '#143628',
  titleColor: '#FAF7F0',
  bodyColor: '#F4C95D',
  padding: 12,
  cornerRadius: 12,
};

export function WeeklyCaloriesBarChart({ labels, values, goal = 2100 }) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Calories (kcal)',
        data: values,
        backgroundColor: values.map((v) =>
          v >= goal * 0.85 && v <= goal * 1.1 ? '#2D6A4F' : '#F4C95D'
        ),
        borderRadius: 12,
        borderSkipped: false,
        maxBarThickness: 36,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1100, easing: 'easeOutQuart' },
    plugins: {
      legend: { display: false },
      tooltip: commonTooltip,
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#556B60', font: { family: 'Plus Jakarta Sans', weight: '600' } },
      },
      y: {
        beginAtZero: true,
        grid: { color: 'rgba(20, 54, 40, 0.06)' },
        ticks: { color: '#556B60', font: { family: 'Plus Jakarta Sans' } },
      },
    },
  };

  return <Bar data={data} options={options} />;
}

export function CalorieTrendLineChart({ labels, caloriesData, targetData }) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Consumed Calories',
        data: caloriesData,
        borderColor: '#143628',
        backgroundColor: 'rgba(45, 106, 79, 0.14)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#F4C95D',
        pointBorderColor: '#143628',
        pointBorderWidth: 2,
        pointRadius: 5,
      },
      ...(targetData
        ? [
            {
              label: 'Daily Goal',
              data: targetData,
              borderColor: '#E07A5F',
              borderDash: [6, 6],
              borderWidth: 2,
              pointRadius: 0,
              fill: false,
            },
          ]
        : []),
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1200, easing: 'easeOutCubic' },
    plugins: {
      legend: {
        position: 'top',
        labels: { usePointStyle: true, color: '#12261D', font: { family: 'Plus Jakarta Sans', weight: '600' } },
      },
      tooltip: commonTooltip,
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#556B60' } },
      y: { beginAtZero: true, grid: { color: 'rgba(20, 54, 40, 0.06)' }, ticks: { color: '#556B60' } },
    },
  };

  return <Line data={data} options={options} />;
}

export function NutritionOverviewMultiLineChart({ labels, calories, protein, carbs }) {
  const data = {
    labels,
    datasets: [
      {
        label: 'Calories (÷10)',
        data: calories.map((c) => Math.round(c / 10)),
        borderColor: '#EE9B36',
        backgroundColor: 'rgba(238, 155, 54, 0.14)',
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#EE9B36',
        fill: true,
      },
      {
        label: 'Protein (g)',
        data: protein,
        borderColor: '#1A5231',
        backgroundColor: 'rgba(26, 82, 49, 0.08)',
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#1A5231',
      },
      {
        label: 'Carbs (g)',
        data: carbs,
        borderColor: '#3898EC',
        backgroundColor: 'rgba(56, 152, 236, 0.08)',
        tension: 0.35,
        pointRadius: 4,
        pointBackgroundColor: '#3898EC',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 1100, easing: 'easeOutCubic' },
    plugins: {
      legend: {
        position: 'top',
        labels: { usePointStyle: true, color: '#132B1D', font: { family: 'Plus Jakarta Sans', weight: '600' } },
      },
      tooltip: commonTooltip,
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: '#5A6F62' } },
      y: { beginAtZero: true, grid: { color: 'rgba(20, 61, 37, 0.06)' }, ticks: { color: '#5A6F62' } },
    },
  };

  return <Line data={data} options={options} />;
}

export function MacroDoughnutChart({ protein = 0, carbs = 0, fats = 0 }) {
  const total = protein + carbs + fats;
  const safeData = total > 0 ? [protein, carbs, fats] : [30, 45, 25];

  const data = {
    labels: ['Protein (g)', 'Carbs (g)', 'Fats (g)'],
    datasets: [
      {
        data: safeData,
        backgroundColor: ['#143628', '#F4C95D', '#E07A5F'],
        borderColor: '#FAF7F0',
        borderWidth: 4,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '68%',
    animation: { duration: 1100 },
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 18,
          color: '#12261D',
          font: { family: 'Plus Jakarta Sans', weight: '600' },
        },
      },
      tooltip: commonTooltip,
    },
  };

  return <Doughnut data={data} options={options} />;
}
