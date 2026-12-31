# NU CGPA Calculator

A free, responsive and installable National University Honours GPA/CGPA calculator. It works offline after the first successful load and stores student data locally in the browser.

## Features

- Four-year dashboard with year-wise GPA and credit summaries
- Optional student profile for printable reports
- Add, edit, duplicate and remove courses
- Current and previous grade fields for improvement attempts
- Keeps a previous valid grade if an improvement attempt is blank or marked absent\n- Applies the A- cap when a course previously graded F is improved
- Two denominator options because the 2025 regulation's written description and worked example do not agree
- Previous CGPA weighted by its reported credits
- Target CGPA planner showing the average GPA needed in future credits
- JSON backup import/export and CSV course export
- Print-friendly report
- Bengali/English language and dark/light themes
- Offline PWA caching and Android APK builds
- Quick marks-to-grade converter with grading-boundary checks
- Automated calculation tests

## Calculation note

The official [NU Bachelor Degree (Honours) Revised Regulation 2025](https://sbgcp.edu.bd/wp-content/uploads/2026/04/%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A7%9F-%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%AC%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A7%9F%E0%A7%87%E0%A6%B0-%E0%A6%85%E0%A6%A8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%B8%E0%A7%87%E0%A6%B0-%E0%A6%B0%E0%A7%87%E0%A6%97%E0%A7%81%E0%A6%B2%E0%A7%87%E0%A6%B6%E0%A6%A8-%E0%A7%A8%E0%A০%E0%A৫.pdf) defines the GPA denominator as earned credits, but its worked example shows 39 ÷ 16 = 2.44 while also listing 12 earned credits. The app therefore provides two methods:

- **Total course credits (include F):** follows the worked example's denominator.
- **Earned credits only (exclude F):** follows the written earned-credit definition.

For the example in the regulation, these produce 2.44 and 3.25 respectively. Compare the chosen method with your official NU grade sheet/result.

Grade points: A+ 4.00, A 3.75, A- 3.50, B+ 3.25, B 3.00, B- 2.75, C+ 2.50, C 2.25, D 2.00, F 0.00. A failed course earns no credit. An F grade must be cleared before an Honours degree can be awarded. When a previous F is improved, this app applies the regulation's A- cap.

## Run locally

Open `index.html` in a browser. For service-worker and install support, serve the files over HTTPS.

## Deploy web app

The GitHub Actions workflow `.github/workflows/deploy-pages.yml` publishes the web app. Set **Settings → Pages → Source** to **GitHub Actions** once. Changes to app files on `main` deploy automatically.

## Build Android APK

The `.github/workflows/build-android.yml` workflow runs calculation tests and builds a debug APK. Open **Actions → Build Android APK**, select a successful run and download the **NU-CGPA-Calculator-debug-APK** artifact. Extract the ZIP and install `app-debug.apk`.

The APK is a debug build for testing/personal installation, not a Play Store-signed release.

## Privacy

Student profile, grades and backups remain in the device's local browser storage. No student data is sent to a server. Export a JSON backup before clearing browser data or changing devices.
