import React, { useEffect, useRef } from "react";

const BrakeGauges: React.FC = () => {
  const frontGaugeRef = useRef<HTMLCanvasElement>(null);
  const rearGaugeRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (frontGaugeRef.current)
      drawGauge(frontGaugeRef.current, 72.5, "#3498db");
    if (rearGaugeRef.current) drawGauge(rearGaugeRef.current, 38.2, "#e74c3c");
  }, []);

  const drawGauge = (
    canvas: HTMLCanvasElement,
    value: number,
    color: string
  ) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = 200;
    canvas.height = 120;

    const centerX = canvas.width / 2;
    const centerY = canvas.height - 20;
    const radius = 80;

    // Draw background arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 2 * Math.PI, false);
    ctx.lineWidth = 10;
    ctx.strokeStyle = "#ecf0f1";
    ctx.stroke();

    // Draw value arc
    const radians = (value / 100) * Math.PI;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, Math.PI + radians, false);
    ctx.lineWidth = 10;
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.stroke();

    // Draw needle
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(Math.PI + radians);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(radius - 10, 0);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#2c3e50";
    ctx.stroke();
    ctx.restore();

    // Draw center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, 8, 0, 2 * Math.PI, false);
    ctx.fillStyle = "#2c3e50";
    ctx.fill();
  };

  return (
    <div className="gauge-container">
      <div className="card gauge">
        <div className="gauge-title">Front Brake Pressure</div>
        <canvas ref={frontGaugeRef}></canvas>
        <div className="gauge-value">72.5%</div>
        <div className="status-badge badge-normal">Normal</div>
      </div>
      <div className="card gauge">
        <div className="gauge-title">Rear Brake Pressure</div>
        <canvas ref={rearGaugeRef}></canvas>
        <div className="gauge-value">38.2%</div>
        <div className="status-badge badge-danger">Critical</div>
      </div>
    </div>
  );
};

export default BrakeGauges;
