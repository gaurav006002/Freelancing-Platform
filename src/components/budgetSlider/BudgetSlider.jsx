import React, { useState, useEffect } from 'react';
import './BudgetSlider.scss';

const BudgetSlider = ({ minBudget, maxBudget, onBudgetChange, onApply }) => {
  const [localMin, setLocalMin] = useState(minBudget || 0);
  const [localMax, setLocalMax] = useState(maxBudget || 1000);
  const [isExpanded, setIsExpanded] = useState(false);

  const presetBudgets = [
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: '$200 - $500', min: 200, max: 500 },
    { label: '$500 - $1000', min: 500, max: 1000 },
    { label: '$1000+', min: 1000, max: 10000 }
  ];

  useEffect(() => {
    setLocalMin(minBudget || 0);
    setLocalMax(maxBudget || 1000);
  }, [minBudget, maxBudget]);

  const handleMinChange = (e) => {
    const value = parseInt(e.target.value);
    if (value <= localMax) {
      setLocalMin(value);
    }
  };

  const handleMaxChange = (e) => {
    const value = parseInt(e.target.value);
    if (value >= localMin) {
      setLocalMax(value);
    }
  };

  const handlePresetClick = (preset) => {
    setLocalMin(preset.min);
    setLocalMax(preset.max);
  };

  const handleApply = () => {
    onBudgetChange(localMin, localMax);
    onApply();
    setIsExpanded(false);
  };

  const handleReset = () => {
    setLocalMin(0);
    setLocalMax(1000);
    onBudgetChange(0, 1000);
    onApply();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="budget-slider">
      <div className="budget-header" onClick={() => setIsExpanded(!isExpanded)}>
        <span className="budget-label">💰 Budget Range</span>
        <span className="budget-display">
          {formatCurrency(localMin)} - {formatCurrency(localMax)}
        </span>
        <span className={`expand-icon ${isExpanded ? 'expanded' : ''}`}>
          ▼
        </span>
      </div>

      {isExpanded && (
        <div className="budget-content">
          <div className="range-slider-container">
            <div className="range-inputs">
              <div className="input-group">
                <label>Min Budget</label>
                <input
                  type="number"
                  value={localMin}
                  onChange={handleMinChange}
                  min="0"
                  max={localMax}
                  placeholder="0"
                />
              </div>
              <div className="input-group">
                <label>Max Budget</label>
                <input
                  type="number"
                  value={localMax}
                  onChange={handleMaxChange}
                  min={localMin}
                  max="10000"
                  placeholder="1000"
                />
              </div>
            </div>

            <div className="range-slider">
              <input
                type="range"
                min="0"
                max="1000"
                value={localMin}
                onChange={handleMinChange}
                className="range-min"
              />
              <input
                type="range"
                min="0"
                max="1000"
                value={localMax}
                onChange={handleMaxChange}
                className="range-max"
              />
            </div>

            <div className="range-labels">
              <span>{formatCurrency(0)}</span>
              <span>{formatCurrency(1000)}</span>
            </div>
          </div>

          <div className="preset-buttons">
            <h4>Quick Select</h4>
            <div className="preset-grid">
              {presetBudgets.map((preset, index) => (
                <button
                  key={index}
                  className={`preset-btn ${
                    localMin === preset.min && localMax === preset.max ? 'active' : ''
                  }`}
                  onClick={() => handlePresetClick(preset)}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="budget-actions">
            <button className="reset-btn" onClick={handleReset}>
              Reset
            </button>
            <button className="apply-btn" onClick={handleApply}>
              Apply Filter
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetSlider; 