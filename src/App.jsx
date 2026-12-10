import Calculator from './components/Calculator/Calculator';
import React from "react"

export default function App() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="ClearRate home">
          <span className="brand-mark">₹</span>
          <span>Credit Samadhaan </span>
        </a>
        <span className="topbar-note">Simple tools for smarter decisions</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-dot" /> FINANCIAL PLANNING TOOL</div>
        <h1>Loan EMI <span>Calculator</span></h1>
        <p>Plan your repayments with a clear picture of your monthly instalment and total loan cost.</p>
      </section>

      <Calculator />

      <footer className="footer">
        <span>Credit Samadhaan · Loan planning made simple</span>
        <span>Estimates are for illustration and may vary by lender.</span>
      </footer>
    </main>
  );
}
