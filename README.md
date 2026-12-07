# 🎓 Student Result Management System

A clean, browser-based web application for recording, calculating, filtering, and managing student exam results using pure HTML5, CSS3, and vanilla JavaScript. All data is persisted locally in the browser via `localStorage` without requiring a backend server or external framework[cite: 1, 2, 3].

## 📌 Project Overview

The **Student Result Management System** is a lightweight front-end web app designed to help track student academic scores across core subjects—English, Mathematics, and Computer—while automatically computing total marks, averages, and letter grades[cite: 1, 2, 3].

This project was built to practice core web development fundamentals, including HTML form handling, DOM manipulation, array methods, CSS layout styling, and client-side `localStorage` persistence[cite: 1, 2, 3].

## ✨ Features

* ➕ **Add Student Results:** Enter a student's name, unique ID, and subject marks for English, Mathematics, and Computer.
* ✅ **Input & Duplicate Validation:** Prevents blank submissions, checks that marks are valid numbers between `0` and `100`, and blocks duplicate student IDs (case-insensitive).
* 📊 **Automatic Totals, Averages & Grading:** Calculates each student's total score and average (formatted to two decimal places) and assigns a letter grade (`A+` for `80`+, `A` for `70`–`79`, `A-` for `60`–`69`, `B` for `50`–`59`, `C` for `40`–`49`, and `F` below `40`)[cite: 1].
* 💾 **Persistent Browser Storage:** Saves all student records in `localStorage` so data remains intact across page reloads[cite: 1].
* 🔍 **Real-Time Search & Grade Filtering:** Search records dynamically by student name or ID, and filter results by grade (`All`, `A+`, `A`, `A-`, `B`, `C`, or `F`).
* 📈 **Live Class Summary:** Displays the total count of enrolled students alongside the overall class average[cite: 1, 2].
* 🗑️ **Delete Records:** Remove individual student entries with a confirmation prompt and automatically update both the table and `localStorage`[cite: 1].

## 📂 Project Structure

```text
student-result-management-system/
├── index.html      # Main HTML layout, result entry form, search/grade filters, and results table
├── script.js       # Input validation, grade/average calculations, filtering, and localStorage logic
├── style.css       # Styling for container, form controls, filter bar, summary box, and table
└── .gitattributes  # Git attributes configuration for the repository
```[cite: 1, 2, 3, 4]

## 🛠️ Built With

* **HTML5:** Semantic structure, input fields, dropdown filter, and results table[cite: 2].
* **CSS3:** Card container styling, Flexbox filter bar, table formatting, and summary banner[cite: 3].
* **JavaScript (ES6+):** DOM events, input validation, grading logic, search/filter array operations, and `localStorage` API[cite: 1].

## 🚀 Getting Started

To run a local copy in your browser, follow these steps:

### Prerequisites

You only need a modern web browser (such as Google Chrome, Mozilla Firefox, Microsoft Edge, or Safari).

### Steps

1. Clone or download the repository to your computer:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/<your-repo-name>.git
