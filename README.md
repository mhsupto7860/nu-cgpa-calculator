# NU CGPA Calculator

[![Android build](https://github.com/mhsupto7860/nu-cgpa-calculator/actions/workflows/build-android.yml/badge.svg)](https://github.com/mhsupto7860/nu-cgpa-calculator/actions/workflows/build-android.yml)
[![GitHub Pages](https://github.com/mhsupto7860/nu-cgpa-calculator/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/mhsupto7860/nu-cgpa-calculator/actions/workflows/deploy-pages.yml)

A free, responsive and installable GPA/CGPA planner for students of Bangladesh's National University (NU). Track honours courses across four academic years, understand grade outcomes, estimate your CGPA and plan future results.

**[Open the live app](https://mhsupto7860.github.io/nu-cgpa-calculator/)** · **[Source code](https://github.com/mhsupto7860/nu-cgpa-calculator)** · **[Report a problem](https://github.com/mhsupto7860/nu-cgpa-calculator/issues/new/choose)**

> This is an independent student utility, not an official National University service. Always compare important calculations with your official grade sheet and current university guidance.

## Features

- Four-year dashboard with year-wise GPA and credit summaries.
- Old/new syllabus selection, including the new syllabus session label (from 2024–2025).
- Course marks entry with automatic marks-to-grade conversion.
- Shareable and locally saved year GPA / Honours Final CGPA result cards.
- Add, edit, duplicate and remove courses.
- Improvement tracking, previous-grade retention and the app's F-to-A- improvement cap rule.
- CGPA calculation with earlier results and their reported credits.
- Target CGPA planner for future credits.
- NU subject selector covering common BA, BSS, BBA and BSc honours disciplines, with a custom-subject option.
- Marks-to-grade converter with boundary validation.
- Bengali and English interface; dark and light themes.
- Offline-first Progressive Web App (PWA) and local browser storage.
- JSON backup import/export, CSV export and print-friendly reports.
- Android debug APK build through GitHub Actions.
- Automated calculation tests and JavaScript syntax checks.

## Try it

### Web

Open **[NU CGPA Calculator](https://mhsupto7860.github.io/nu-cgpa-calculator/)** in a modern browser. After the first successful load, the PWA can be used offline. On supported browsers, choose **Install app** or **Add to Home Screen**.

### Android

1. Open the [Build Android APK workflow](https://github.com/mhsupto7860/nu-cgpa-calculator/actions/workflows/build-android.yml).
2. Select the latest successful run and locate the **NU-CGPA-Calculator-debug-APK** artifact.
3. Download and extract the ZIP archive.
4. Install `app-debug.apk`. Android may ask you to allow installation from the browser or file manager.

The workflow creates a **debug APK** for testing and personal installation. It is not signed for Google Play distribution. GitHub workflow artifacts are temporary and expire according to repository retention settings.

## Calculation methodology

| Grade | Point | Mark range |
|---|---:|---:|
| A+ | 4.00 | 80–100% |
| A | 3.75 | 75–under 80% |
| A- | 3.50 | 70–under 75% |
| B+ | 3.25 | 65–under 70% |
| B | 3.00 | 60–under 65% |
| B- | 2.75 | 55–under 60% |
| C+ | 2.50 | 50–under 55% |
| C | 2.25 | 45–under 50% |
| D | 2.00 | 40–under 45% |
| F | 0.00 | Under 40% |

### CGPA denominator note

The 2025 Honours regulation appears ambiguous: its written definition refers to earned credits, while the worked example appears to divide by total attempted credits, including an F course. The app therefore exposes two methods instead of silently choosing one:

- **Total course credits (include F):** follows the denominator shown in the worked example.
- **Earned credits only (exclude F):** follows the written earned-credit definition.

For the cited example, the two interpretations produce 2.44 and 3.25. The chosen method can change the displayed GPA/CGPA. Compare the result with your official NU grade sheet and applicable department guidance.

The subject selector is a convenience list, not a guarantee that every subject is offered at every college; a custom-subject option is available. Courses and credits are entered by the student rather than fetched from an official subject-wise catalogue. The app retains a previous valid grade when an improvement attempt is blank or marked absent. For a previously failed course, it applies an A- upper cap to an improved result. Verify how the current regulation applies to your individual case.

**Reference:** [Bachelor Degree (Honours) Revised Regulation 2025 — PDF copy](https://sbgcp.edu.bd/wp-content/uploads/2026/04/%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A7%9F-%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%AC%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A7%9F%E0%A7%87%E0%A6%B0-%E0%A6%85%E0%A6%A8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%B8%E0%A7%87%E0%A6%B0-%E0%A6%B0%E0%A7%87%E0%A6%97%E0%A7%81%E0%A6%B2%E0%A7%87%E0%A6%B6%E0%A6%A8-%E0%A6%B8%E0%A6%82%E0%A6%B6%E0%A7%8B%E0%A6%A7%E0%A6%BF%E0%A6%A4-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A5.pdf)

## Run locally

Requirements: Node.js 20 or later and npm.

```bash
git clone https://github.com/mhsupto7860/nu-cgpa-calculator.git
cd nu-cgpa-calculator
npm install
npm run check
npm test
npm run build
```

To preview locally, serve the repository over HTTP(S), for example:

```bash
npx serve .
```

Opening `index.html` directly is enough for a basic preview. Service-worker and install features require a secure context such as localhost or HTTPS.

## Project structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/       # Bug and feature request forms
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/            # Android build and Pages deployment
├── docs/
│   └── CALCULATION-METHODOLOGY.md
├── scripts/                  # Web build helpers
├── tests/                    # Calculation regression tests
├── app.js                    # UI, state, storage and exports
├── calc-core.js              # Framework-free calculation engine
├── index.html                # Application markup and metadata
├── styles.css                # Responsive visual system
├── manifest.webmanifest      # PWA manifest
└── sw.js                     # Offline cache strategy
```

## Privacy and data

- Student profile and course data are stored in local browser storage on the device.
- The app does not require an account or send student records to a server.
- Export a JSON backup before clearing browser data, uninstalling the app or changing devices.
- Treat backups and screenshots as private academic records.

## Quality checks

The Android and Pages workflows run JavaScript syntax checks and the calculator regression suite. Android builds and uploads a debug APK; Pages publishes only after validation succeeds.

## Contributing and security

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Submit defects and suggestions through the [issue tracker](https://github.com/mhsupto7860/nu-cgpa-calculator/issues/new/choose). Do not post private student data or backups in public issues. See [SECURITY.md](SECURITY.md) for responsible vulnerability reporting.

## License

No license file is currently included. The public availability of this repository should not be taken as permission to reuse, redistribute or modify its code.
