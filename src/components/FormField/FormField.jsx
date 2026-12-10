import React from "react"

export default function FormField({
  id,
  label,
  value,
  onChange,
  min,
  max,
  step = 'any',
  suffix,
  hint,
  error,
  placeholder,
}) {
  return (
    <div className={`field ${error ? 'field-error' : ''}`}>
      <div className="field-heading">
        <label htmlFor={id}>{label}</label>
        {hint && <span className="field-hint">{hint}</span>}
      </div>
      <div className="input-wrap">
        {id === 'amount' && <span className="input-prefix">₹</span>}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          min={min}
          max={max}
          step={step}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        {suffix && <span className="input-suffix">{suffix}</span>}
      </div>
      {error && <p className="error-message" id={`${id}-error`}>{error}</p>}
    </div>
  );
}
