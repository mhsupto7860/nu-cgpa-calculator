# Contributing

Thank you for helping improve NU CGPA Calculator.

## Before opening an issue

- Search existing issues to avoid duplicates.
- For calculation problems, include a small reproducible example with course credits and grades.
- Never include names, roll numbers, registration numbers, result sheets or private backup files.

## Development setup

Requirements: Node.js 20 or later.

```bash
git clone https://github.com/mhsupto7860/nu-cgpa-calculator.git
cd nu-cgpa-calculator
npm install
npm run check
npm test
npm run build
```

## Pull request guidelines

- Keep changes focused and explain the student need they address.
- Add or update regression tests for calculation changes.
- Preserve Bengali and English interface support.
- Keep the app usable offline and avoid unnecessary runtime dependencies.
- Update the README or calculation methodology when assumptions or behaviour change.
- Run `npm run check` and `npm test` before submitting.
- Never commit student information, backups, build outputs or secrets.

## Calculation changes

Calculation rules are high-impact. Link to an authoritative rule or provide a reproducible official example. If a source is ambiguous, document the ambiguity instead of silently choosing an interpretation.
