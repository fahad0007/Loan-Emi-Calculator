# Loan EMI Calculator

A responsive loan EMI calculator built with React and Vite. Enter a loan amount, annual interest rate and repayment tenure to estimate the monthly instalment and overall repayment.

## Features

- Calculates monthly EMI using the standard reducing-balance formula.
- Shows total interest and total payment.
- Supports tenure in months or years.
- Validates empty, invalid and out-of-range values.
- Responsive layout for desktop and mobile.
- Includes a quick reset to the sample values.

## Getting started

**Requirements:** Node.js 18 or later and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).


## Calculation

For a monthly reducing-balance loan:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` is the principal loan amount
- `r` is the monthly interest rate (annual rate / 12 / 100)
- `n` is the total number of monthly instalments

When the interest rate is 0%, EMI is calculated as `P / n`.


