import React from "react";
import "./analytics.css";

export default function AnalyticsSection() {
  return (
    <div className="analytics-container">
      {/* TOP CARDS */}
      <div className="cards-grid">
        {/* CARD 1 */}
        <div className="card">
          <div className="card-head">
            <div className="icon green">
              <span>↑</span>
            </div>
            <span className="tag green-text">+28%</span>
          </div>
          <p className="label">Overall ROI Growth</p>
          <h2 className="value">$442,000</h2>
          <p className="sub green-text">+98,000 vs last year</p>
        </div>

        {/* CARD 2 */}
        <div className="card">
          <div className="card-head">
            <div className="icon blue">
              <span>◷</span>
            </div>
            <span className="tag blue-text">+48%</span>
          </div>
          <p className="label">Top Sector</p>
          <h2 className="value">HealthTech</h2>
          <p className="sub mute">$128,000 invested</p>
        </div>

        {/* CARD 3 */}
        <div className="card">
          <div className="card-head">
            <div className="icon purple">
              <span>◷</span>
            </div>
            <span className="tag purple-text">Optimal</span>
          </div>
          <p className="label">Avg Holding Duration</p>
          <h2 className="value">18 months</h2>
          <p className="sub mute">Across 12 startups</p>
        </div>

        {/* CARD 4 */}
        <div className="card">
          <div className="card-head">
            <div className="icon orange">
              <span>⚡</span>
            </div>
            <span className="tag orange-text">Projected</span>
          </div>
          <p className="label">Projected Q4 Gain</p>
          <h2 className="value">$156,880+</h2>
          <p className="sub green-text">+13% expected ROI</p>
        </div>
      </div>

      {/* TOKEN BALANCE SECTION */}
      <div className="token-box">
        <div className="token-header">
          <div>
            <h3 className="token-title">Token Balance Growth</h3>
            <p className="token-sub">6-month trend of total token value</p>
          </div>
          <div className="token-actions">
            <button>⤢</button>
            <button>✎</button>
            <button>⋯</button>
          </div>
        </div>

        {/* BAR CHART */}
        <div className="bar-chart">
          {[
            { label: "Q1", height: "60px" },
            { label: "Q2", height: "90px" },
            { label: "Q3", height: "140px" },
            { label: "Q4", height: "160px" },
          ].map((q, index) => (
            <div key={index} className="bar-col">
              <div
                className="bar"
                style={{ height: q.height }}
              ></div>
              <p className="bar-label">{q.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
