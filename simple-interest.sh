#!/bin/bash
# Simple Interest Calculator
# Input: principal (p), years (t), rate (r)
# Output: simple interest (p*t*r)

echo "Enter principal:"
read p
echo "Enter annual rate:"
read r
echo "Enter years:"
read t

s=$((p * t * r / 100))
echo "Simple interest: $s"
