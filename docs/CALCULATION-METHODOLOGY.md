# Calculation methodology

This note describes the calculation behaviour implemented in the app. It is not a replacement for National University rules or an official grade sheet.

## Grade points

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

## GPA calculation

Course weighted points are calculated as grade point multiplied by course credit. The denominator is selectable:

- `earned`: credits from passing courses only.
- `attempted`: credits with a valid graded attempt, including F and AB attempts.

A blank grade is incomplete and is not counted. An AB attempt is not a passing course. The app retains a previous valid grade if an improvement attempt is blank or AB.

## CGPA with earlier results

When a previous CGPA and its included credit total are supplied, the app weights that CGPA by the supplied credits, then combines its points and credits with courses entered in the app. Do not enter the same semesters both as individual courses and as a previous-CGPA total.

## Improvement behaviour

The app selects the higher valid grade between the previous grade and the current attempt. For a course whose previous grade was F, the app caps a successful improved grade at A-. Verify this behaviour against the current regulation and your official result.

## Denominator ambiguity

The 2025 Honours regulation's prose and worked example appear inconsistent about whether F-course credits enter the denominator. The app keeps both interpretations available. Confirm the correct treatment for your programme with the official grade sheet or university guidance.

**Reference:** [Bachelor Degree (Honours) Revised Regulation 2025](`https://sbgcp.edu.bd/wp-content/uploads/2026/04/%E0%A6%9C%E0%A6%BE%E0%A6%A4%E0%A7%80%E0%A7%9F-%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%AC%E0%A6%AC%E0%A6%BF%E0%A6%A6%E0%A7%8D%E0%A6%AF%E0%A6%BE%E0%A6%B2%E0%A7%9F%E0%A7%87%E0%A6%B0-%E0%A6%85%E0%A6%A8%E0%A6%BE%E0%A6%B0%E0%A7%8D%E0%A6%B8%E0%A7%87%E0%A6%B0-%E0%A6%B0%E0%A7%87%E0%A6%97%E0%A7%81%E0%A6%B2%E0%A7%87%E0%A6%B6%E0%A6%A8-%E0%A6%B8%E0%A6%82%E0%A6%B6%E0%A7%8B%E0%A6%A7%E0%A6%BF%E0%A6%A4-%E0%A7%A8%E0%A7%A6%E0%A7%A8%E0%A5.pdf`).

## Limitations

- The app is a planning aid, not an official NU result or transcript service.
- It does not fetch marks or grades from NU servers.
- CGPA forecasts assume the supplied future credits are completed and use the selected denominator.
- Official rounding or special-case processing may differ from this calculator.


## Subject selection and course entry

The home screen contains a convenience list of common NU Honours disciplines grouped by BA, BSS, BBA and BSc. Subject availability can vary by college and programme; choose the custom-subject option when needed. The selected subject is saved in the student profile. The app does not currently download or auto-fill an official subject-wise course catalogue, so students enter course names, credits and grades from their own syllabus or grade sheet.
