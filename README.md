# NU CGPA Calculator

A free, mobile-friendly NU Honours GPA and CGPA calculator. Built with plain HTML, CSS and JavaScript; no server or paid service is required.

## Features

- Four academic-year tabs (1st–4th year)
- Add courses, credits and letter grades
- Automatically calculates each year's GPA and the cumulative CGPA
- Optional previous CGPA + completed credits input
- Bengali and English interface
- Saves data in the current browser using local storage
- Export a JSON backup
- Installable PWA with offline cache support

## Calculation basis

The grade points follow the National University Bachelor Degree (Honours) Revised Regulation 2025:

| Marks | Grade | Grade point |
|---|---:|---:|
| 80% or above | A+ | 4.00 |
| 75% to <80% | A | 3.75 |
| 70% to <75% | A- | 3.50 |
| 65% to <70% | B+ | 3.25 |
| 60% to <65% | B | 3.00 |
| 55% to <60% | B- | 2.75 |
| 50% to <55% | C+ | 2.50 |
| 45% to <50% | C | 2.25 |
| 40% to <45% | D | 2.00 |
| Below 40% | F | 0.00 |

For each passed course, earned points = grade point × course credits. GPA = total earned points for the year ÷ earned credits for that year. CGPA uses the total earned points and earned credits across all years. F-grade courses do not add earned credits.

Regulation reference: [Bachelor Degree (Honours) Revised Regulation 2025](https://sbgcp.edu.bd/wp-content/uploads/2026/04/%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A6%AF%E0%A6%BC-%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%B0-%E0%A6%85%E0%A6%A8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%B8%E0%A7%87%E0%A6%Bর-%E0%A6%B0%E0%A7%87%E0%A6%97%E0%A7%81%E0%A6%B2%E0%A7%87%E0%A6%B6%E0%A6%A8-%E0%A7%A8%E0%A০%E0%A৫.pdf)

> This is an unofficial estimate tool. Always follow the result and rules on your official NU grade card. Some batches/programmes may be governed by a different regulation.

## Run locally

Open `index.html` in a modern browser. For install/offline PWA support, serve the folder over HTTPS (for example with GitHub Pages).

## Deploy with GitHub Pages

This repository includes an automatic Pages deployment workflow at `.github/workflows/deploy-pages.yml`.

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Open **Actions → Deploy web app to GitHub Pages** and run it once, or push a change to a web app file on `main`.
4. After the workflow succeeds, open the Pages URL shown in the deployment.

Future updates to the web app files on `main` deploy automatically.

## Privacy

Course entries and previous-result inputs are stored only in this browser's local storage. Export a backup before clearing browser data or changing devices.

## Build an Android APK

The repository includes a GitHub Actions workflow at `.github/workflows/build-android.yml`.

1. Push changes to `main`, or open **Actions → Build Android APK → Run workflow**.
2. Wait for the workflow run to complete successfully.
3. Open that workflow run and download the **NU-CGPA-Calculator-debug-APK** artifact.
4. Extract the ZIP and install `app-debug.apk` on an Android device. You may need to allow installation from your browser or file manager.

The generated APK is a debug build for testing and personal installation. A Play Store release needs a separately signed release build and a securely managed signing key. Never commit a keystore or passwords to this repository.
