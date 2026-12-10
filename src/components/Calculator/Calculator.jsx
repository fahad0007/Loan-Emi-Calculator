import { useMemo, useState } from 'react';
import FormField from '../FormField/FormField';
import Results from '../Results/Results';
import { calculateEMI } from '../../utils/calculateEMI';
import './Calculator.css';
import React from "react"


const initialValues = { amount: '500000', rate: '8.5', tenure: '5', tenureUnit: 'years' };

function validate(values) {
  const errors = {};
  const amount = Number(values.amount);
  const rate = Number(values.rate);
  const tenure = Number(values.tenure);

  if (values.amount.trim() === '' || !Number.isFinite(amount)) {
    errors.amount = 'Enter a loan amount.';
  } else if (amount < 1000 || amount > 100000000) {
    errors.amount = 'Amount must be between ₹1,000 and ₹10 crore.';
  }

  if (values.rate.trim() === '' || !Number.isFinite(rate)) {
    errors.rate = 'Enter an interest rate.';
  } else if (rate < 0 || rate > 50) {
    errors.rate = 'Rate must be between 0% and 50%.';
  }

  if (values.tenure.trim() === '' || !Number.isFinite(tenure)) {
    errors.tenure = 'Enter a loan tenure.';
  } else if (tenure <= 0 || (values.tenureUnit === 'years' && tenure > 30) ||
      (values.tenureUnit === 'months' && tenure > 360)) {
    errors.tenure = values.tenureUnit === 'years'
      ? 'Tenure must be between 1 month and 30 years.'
      : 'Tenure must be between 1 and 360 months.';
  }
  return errors;
}

export default function Calculator() {
  const [values, setValues] = useState(initialValues);
  const [submitted, setSubmitted] = useState(true);

  const errors = useMemo(() => validate(values), [values]);
  const months = Number(values.tenure) * (values.tenureUnit === 'years' ? 12 : 1);
  const isValid = Object.keys(errors).length === 0;

  const result = useMemo(() => {
    if (!isValid) return null;
    const principal = Number(values.amount);
    const emi = calculateEMI(principal, Number(values.rate), months);
    const total = emi * months;
    const interest = total - principal;
    return {
      emi,
      principal,
      interest: Math.max(0, interest),
      total,
      principalShare: total > 0 ? (principal / total) * 100 : 100,
    };
  }, [values, months, isValid]);

  function updateField(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setSubmitted(true);
  }

  function resetForm() {
    setValues(initialValues);
    setSubmitted(true);
  }

  return (
    <section className="calculator-card">
      <div className="calculator-form">
        <div className="section-heading">
          <div>
            <span className="section-label">LOAN DETAILS</span>
            <h2>Adjust your numbers</h2>
          </div>
          <button className="reset-button" type="button" onClick={resetForm}>↺ <span>Reset</span></button>
        </div>

        <FormField
          id="amount"
          label="Loan amount"
          hint="₹1,000 – ₹10 Cr"
          value={values.amount}
          onChange={(value) => updateField('amount', value)}
          min="1000"
          max="100000000"
          error={submitted ? errors.amount : ''}
          placeholder="e.g. 500000"
        />

        <FormField
          id="rate"
          label="Interest rate"
          hint="Per annum"
          value={values.rate}
          onChange={(value) => updateField('rate', value)}
          min="0"
          max="50"
          step="0.01"
          suffix="%"
          error={submitted ? errors.rate : ''}
          placeholder="e.g. 8.5"
        />

        <div className="field">
          <div className="field-heading">
            <label htmlFor="tenure">Loan tenure</label>
            <span className="field-hint">Maximum 30 years</span>
          </div>
          <div className="tenure-row">
            <div className="input-wrap tenure-input">
              <input
                id="tenure"
                type="number"
                inputMode="numeric"
                min="1"
                max={values.tenureUnit === 'years' ? '30' : '360'}
                value={values.tenure}
                onChange={(event) => updateField('tenure', event.target.value)}
                aria-invalid={Boolean(submitted && errors.tenure)}
              />
            </div>
            <div className="unit-toggle" role="group" aria-label="Tenure unit">
              <button type="button" className={values.tenureUnit === 'years' ? 'active' : ''}
                onClick={() => updateField('tenureUnit', 'years')}>Years</button>
              <button type="button" className={values.tenureUnit === 'months' ? 'active' : ''}
                onClick={() => updateField('tenureUnit', 'months')}>Months</button>
            </div>
          </div>
          {submitted && errors.tenure && <p className="error-message">{errors.tenure}</p>}
        </div>

        <div className="form-note"><span>ⓘ</span> Use the annual interest rate offered by your lender.</div>
      </div>

      <div className="results-column">
        <Results result={result} hasValues={Boolean(result)} />
        {!isValid && <p className="validation-note">Fix the highlighted fields to update your estimate.</p>}
      </div>
    </section>
  );
}
