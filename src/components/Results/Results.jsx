import { formatCurrency } from '../../utils/formatCurrency';
import React from "react"


function ResultItem({ label, value, featured = false }) {
  return (
    <div className={`result-item ${featured ? 'result-featured' : ''}`}>
      <span>{label}</span>
      <strong>{formatCurrency(value)}</strong>
    </div>
  );
}

export default function Results({ result, hasValues }) {
  if (!hasValues) {
    return (
      <section className="results-panel empty-results" aria-live="polite">
        <div className="result-icon">↗</div>
        <h2>Your estimate will appear here</h2>
        <p>Enter your loan details to see the monthly EMI and repayment breakdown.</p>
      </section>
    );
  }

  return (
    <section className="results-panel" aria-live="polite">
      <div className="results-topline">
        <div>
          <span className="results-kicker">YOUR MONTHLY PAYMENT</span>
          <div className="emi-value">{formatCurrency(result.emi)}<small> / month</small></div>
        </div>
        <div className="result-icon">₹</div>
      </div>

      <div className="result-divider" />
      <div className="result-breakdown">
        <ResultItem label="Principal amount" value={result.principal} />
        <ResultItem label="Total interest" value={result.interest} />
        <ResultItem label="Total payment" value={result.total} featured />
      </div>

      <div className="payment-bar" aria-label="Principal and interest composition">
        <div className="principal-bar" style={{ width: `${result.principalShare}%` }} />
        <div className="interest-bar" style={{ width: `${100 - result.principalShare}%` }} />
      </div>
      <div className="bar-legend">
        <span><i className="legend-dot principal-dot" /> Principal</span>
        <span><i className="legend-dot interest-dot" /> Interest</span>
      </div>
      <p className="result-footnote">Calculated on a monthly reducing-balance basis.</p>
    </section>
  );
}
