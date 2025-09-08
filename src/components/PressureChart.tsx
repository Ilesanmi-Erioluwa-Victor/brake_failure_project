import React, { useEffect, useRef } from "react";
import Chart, { type ChartTypeRegistry } from "chart.js/auto";

const PressureChart: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart<
    keyof ChartTypeRegistry,
    number[],
    string
  > | null>(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const ctx = chartRef.current.getContext("2d");
    if (!ctx) return;

    // Destroy previous chart if it exists
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    // Generate time labels
    const timeLabels: string[] = [];
    for (let i = 60; i >= 0; i--) {
      timeLabels.push(`${i}s`);
    }

    chartInstance.current = new Chart(ctx, {
      type: "line",
      data: {
        labels: timeLabels,
        datasets: [
          {
            label: "Front Brake Pressure",
            data: Array(61)
              .fill(0)
              .map(() => Math.floor(Math.random() * 30) + 70),
            borderColor: "#3498db",
            backgroundColor: "rgba(52, 152, 219, 0.1)",
            tension: 0.4,
            borderWidth: 2,
          },
          {
            label: "Rear Brake Pressure",
            data: Array(61)
              .fill(0)
              .map(() => Math.floor(Math.random() * 50) + 30),
            borderColor: "#e74c3c",
            backgroundColor: "rgba(231, 76, 60, 0.1)",
            tension: 0.4,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            beginAtZero: true,
            max: 100,
            ticks: {
              callback: (value) => value + "%",
            },
            title: {
              display: true,
              text: "Pressure Percentage",
            },
          },
          x: {
            title: {
              display: true,
              text: "Time (seconds ago)",
            },
          },
        },
        plugins: {
          title: {
            display: true,
            text: "Real-time Brake Pressure Monitoring",
          },
        },
      },
    });

    const interval = setInterval(() => {
      if (!chartInstance.current) return;
      chartInstance.current.data.datasets[0].data.push(
        Math.floor(Math.random() * 30) + 70
      );
      chartInstance.current.data.datasets[1].data.push(
        Math.floor(Math.random() * 50) + 30
      );
      chartInstance.current.data.datasets[0].data.shift();
      chartInstance.current.data.datasets[1].data.shift();
      chartInstance.current.update();
    }, 1000);

    return () => {
      clearInterval(interval);
      chartInstance.current?.destroy(); // Destroy chart on unmount
    };
  }, []);

  return (
    <div className="card">
      <h2>Real-time Brake Pressure Monitoring</h2>
      <div className="chart-container">
        <canvas ref={chartRef}></canvas>
      </div>
    </div>
  );
};

export default PressureChart;
