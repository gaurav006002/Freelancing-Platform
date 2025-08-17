import React, { useState } from 'react';
import BudgetSlider from './BudgetSlider';
import './BudgetSliderDemo.scss';

const BudgetSliderDemo = () => {
  const [budgetRange, setBudgetRange] = useState({ min: 0, max: 1000 });
  const [demoResults, setDemoResults] = useState([]);

  const handleBudgetChange = (min, max) => {
    setBudgetRange({ min, max });
  };

  const handleApply = () => {
    // Simulate API call with budget filter
    const mockResults = [
      { id: 1, title: "AI Art Design", price: 150, budget: "Under $200" },
      { id: 2, title: "Logo Creation", price: 75, budget: "Under $100" },
      { id: 3, title: "Website Design", price: 450, budget: "Under $500" },
      { id: 4, title: "Brand Identity", price: 300, budget: "Under $500" },
      { id: 5, title: "Social Media Kit", price: 120, budget: "Under $200" },
    ].filter(item => item.price >= budgetRange.min && item.price <= budgetRange.max);

    setDemoResults(mockResults);
  };

  return (
    <div className="budget-slider-demo">
      <div className="demo-header">
        <h2>🎯 Interactive Budget Slider Demo</h2>
        <p>Try the new budget selection feature below:</p>
      </div>

      <div className="demo-container">
        <div className="slider-section">
          <h3>💰 Budget Range Selector</h3>
          <BudgetSlider
            minBudget={budgetRange.min}
            maxBudget={budgetRange.max}
            onBudgetChange={handleBudgetChange}
            onApply={handleApply}
          />
        </div>

        <div className="results-section">
          <h3>📊 Filtered Results</h3>
          <div className="budget-info">
            <span className="current-range">
              Current Range: ${budgetRange.min} - ${budgetRange.max}
            </span>
            <button className="apply-demo-btn" onClick={handleApply}>
              Apply Filter
            </button>
          </div>

          <div className="results-list">
            {demoResults.length > 0 ? (
              demoResults.map(item => (
                <div key={item.id} className="result-item">
                  <div className="item-title">{item.title}</div>
                  <div className="item-price">${item.price}</div>
                  <div className="item-budget">{item.budget}</div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <p>No results yet. Set your budget range and click "Apply Filter" to see results!</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="demo-features">
        <h3>✨ Features of the New Budget Slider:</h3>
        <ul>
          <li>🎛️ <strong>Dual Range Sliders</strong> - Drag both min and max values</li>
          <li>💰 <strong>Quick Preset Buttons</strong> - Common budget ranges</li>
          <li>📱 <strong>Responsive Design</strong> - Works on all devices</li>
          <li>🎨 <strong>Modern UI</strong> - Beautiful gradients and animations</li>
          <li>⚡ <strong>Real-time Updates</strong> - See changes instantly</li>
          <li>🔄 <strong>Reset Functionality</strong> - Easy to start over</li>
        </ul>
      </div>
    </div>
  );
};

export default BudgetSliderDemo; 