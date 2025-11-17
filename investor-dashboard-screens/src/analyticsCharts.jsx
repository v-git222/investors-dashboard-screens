import React from "react";
import "./analyticsCharts.css";

export default function AnalyticsCharts() {
  return (
    <div className="charts-container">
      {/* ROW 1 */}
      <div className="row">
        {/* PORTFOLIO PERFORMANCE */}
        <div className="card large">
          <div className="card-header">
            <h3>Portfolio Performance</h3>
            <p className="sub">vs Market Benchmark</p>
          </div>

          <div className="line-chart-mock">
            <div className="line market"></div>
            <div className="line portfolio"></div>
          </div>

          <div className="legend">
            <span className="dot market-dot"></span> Market Benchmark
            <span className="dot portfolio-dot"></span> Your Portfolio
          </div>
        </div>

        {/* SECTOR PERFORMANCE */}
        <div className="card large">
          <div className="card-header">
            <h3>Sector Performance</h3>
            <p className="sub">ROI by industry sector</p>
          </div>

          <div className="sector-wrapper">
            <div className="donut-mock sector-donut"></div>

            <div className="sector-list">
              {[
                { name: "HealthTech", color: "#22c55e", roi: "+48%", amt: "$128k" },
                { name: "FinTech", color: "#3b82f6", roi: "+32%", amt: "$96k" },
                { name: "AI/ML", color: "#8b5cf6", roi: "+28%", amt: "$84k" },
                { name: "CleanTech", color: "#facc15", roi: "+22%", amt: "$66k" },
                { name: "EdTech", color: "#ef4444", roi: "+18%", amt: "$34k" },
              ].map((s, i) => (
                <div key={i} className="sector-item">
                  <span className="sector-dot" style={{ background: s.color }}></span>
                  <span>{s.name}</span>
                  <span className="roi">{s.roi}</span>
                  <span className="amt">{s.amt}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ROW 2 */}
      <div className="row">
        {/* RISK DISTRIBUTION */}
        <div className="card medium">
          <div className="card-header">
            <h3>Risk Distribution</h3>
            <p className="sub">Portfolio allocation</p>
          </div>

          <div className="risk-wrapper">
            <div className="donut-mock risk-donut"></div>

            <div className="risk-list">
              <div><span className="risk-dot green"></span> Immunology — 35%</div>
              <div><span className="risk-dot yellow"></span> Medium Risk — 45%</div>
              <div><span className="risk-dot red"></span> High Risk — 20%</div>
            </div>
          </div>
        </div>

        {/* KPI */}
        <div className="card medium">
          <div className="card-header">
            <h3>Key Performance Indicators</h3>
            <p className="sub">Detailed overview of performance</p>
          </div>

          <div className="kpi-box">
            <div className="kpi-item">
              <p className="title">Best Performer</p>
              <h2>HealthTech</h2>
              <span className="positive">+48% ROI</span>
            </div>

            <div className="kpi-item">
              <p className="title">Active Startups</p>
              <h2>12 Companies</h2>
              <p className="sub">Across 5 sectors</p>
            </div>
          </div>

          <div className="bottom-metric">
            <p className="metric-title">Risk-Adjusted Return (Sharpe Ratio)</p>
            <h1>2.8</h1>
            <span className="metric-note">Strong risk-adjusted performance</span>
          </div>
        </div>
      </div>
    </div>
  );
}