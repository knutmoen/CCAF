# Claude Certified Architect – Foundations study guide

A study companion for people preparing for Claude Certified Architect – Foundations. The site brings together a six-week study plan, practical exercises, reference material and a configurable practice exam.

## What's included

- An overview of the five exam domains, learning objectives and a study checklist.
- A six-week plan with practical labs and links to courses and documentation.
- A practice exam with domain filters, an optional time limit, answer review and results by domain.
- A collection of official and community resources.
- English and Norwegian interface text; practice questions are in English.

The practice questions are study material and their difficulty may differ from the certification exam. Consult the official exam guide for current objectives and exam information.

## Run locally

The site is built with HTML, CSS and JavaScript. There are no dependencies to install or build steps. Clone the repository and open index.html in a browser:

git clone https://github.com/knutmoen/CCAF.git
cd CCAF

Alternatively, serve the directory locally with Python:

python3 -m http.server 8000

Then visit localhost:8000. JavaScript must be enabled for interactive features. Links to external resources require an internet connection.

Study preferences, checklist selections and practice exam progress are stored in the browser's local storage. Clearing browser data can remove this progress.

## Project structure

| Files | Purpose |
|---|---|
| index.html, overview.js | Study overview and plan |
| resources.html | Courses, documentation and other resources |
| practice-exam.html, practice-exam.css | Practice exam interface |
| practice-exam.js, practice-exam-core.js | Exam interaction and scoring |
| practice-exam-data.js | Practice questions and source data |
| site.js, site.css | Shared behavior, translations and styling |

## Sources

The site links to Anthropic documentation and community study resources. Practice exam sources are listed on the resources page, and the exam page links to additional question sets.