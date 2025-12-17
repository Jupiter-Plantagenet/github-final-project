Scenario
You recently got hired as a developer in a micro-finance startup with a mission to empower and provide opportunities for low income individuals. The core team currently uses Subversion (SVN) for managing code. They want to slowly move their code to Git. You are asked to host their sample code to calculate simple interest on GitHub in a new repository as the first step in this journey. You will not only host the script, but also follow best practices introduced in this course and create supporting documents for the open source project including a code of conduct, and contribution guidelines. Additionally, the repository should be available to the community under the Apache License 2.0.

# GitHub Repository Setup for Simple Interest Calculator

## Task 1: Create Repository
1. Create new public GitHub repository named exactly: `github-final-project`
2. Check "Add a README file"
3. Select "Apache License 2.0" from license dropdown
4. Click "Create repository"

## Task 2: Update README.md
```markdown
# Simple Interest Calculator
Calculates simple interest given:
- Principal amount (p)
- Time period in years (t)
- Annual interest rate (r)

Formula: simple interest = p * t * r
```

## Task 3: Verify License
1. Confirm LICENSE file contains Apache 2.0 text
2. Save repository URL showing license

## Task 4: Add Code of Conduct
1. Create CODE_OF_CONDUCT.md using "Contributor Covenant" template
2. Save repository URL showing code of conduct

## Task 5: Add Contribution Guidelines
```markdown
# Contribution Guidelines
All contributions welcome:
- Bug reports/fixes
- Documentation improvements
- Enhancements
```

## Task 6: Add Script File
```bash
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
```

Save all URLs in a text file for submission.