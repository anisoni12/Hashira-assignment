# Shamir's Secret Sharing - Hashira Placement Assignment

## Problem Statement
Implementation of Shamir's Secret Sharing to find the constant term of a polynomial using Lagrange interpolation.

## Solution Approach
- Parse JSON input containing polynomial roots in different number bases
- Convert all values from their respective bases to decimal using BigInt for precision
- Use Lagrange interpolation with exact fraction arithmetic to reconstruct the polynomial
- Return the constant term (secret) by evaluating the polynomial at x = 0

## Results
- **Test Case 1:** Secret = `3`
- **Test Case 2:** Secret = `-6290016743746469796`

## How to Run
```bash
node solution.js

Files

solution.js - Main solution implementation
README.md - This documentation

Technology Used
JavaScript (Node.js)
BigInt for handling large integers
Custom Fraction class for exact arithmetic
