# Job Listing UI – Frontend Assignment

This project is a simple **Job Listing Interface** built as part of an internship assignment.  
It allows users to browse, search, filter, and sort job postings using mock data.

---

## 🚀 Features

- Display job cards with title, company, location, and job type
- Search jobs by title (real-time)
- Filter jobs by:
  - Location (Remote / On-site)
  - Job type (Internship / Full-time)
- Alphabetical sorting (A–Z)
- Highlight searched keyword in job title
- Empty state when no jobs match filters
- Responsive design (mobile-friendly)

---

## 🛠️ Tech Stack

- React (Vite)
- JavaScript (ES6+)
- CSS3 (custom styling, no UI libraries)

---

## 📁 Project Structure

src/
├── components/
│ ├── JobCard.jsx
│ └── Filters.jsx
├── data/
│ └── jobs.js
├── App.jsx
├── main.jsx
└── index.css


---

## ▶️ Getting Started

### Prerequisites
- Node.js v18 or v20 recommended
- npm

### Setup & Run

```bash
npm install
npm run dev


## Improvements With More Time

- Add debounced search to reduce unnecessary re-renders.
- Improve accessibility with ARIA labels and keyboard navigation.
- Sync filters with URL query parameters.
- Add pagination or infinite scroll for large datasets.
- Implement dark mode for better user experience.