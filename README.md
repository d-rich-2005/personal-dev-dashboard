# 🚀 Personal Dev Dashboard

A clean, dark-themed personal productivity dashboard for developers — built with React, Vite, and Tailwind CSS. Pull together your GitHub stats, LeetCode progress, a Pomodoro timer, live weather, notes, bookmarks, a study tracker, and a calendar — all in one place.

**Live demo:** *(add your Vercel/GitHub Pages URL here)*

---

## Features

### 🏠 Dashboard (Home)
| Widget | Description |
|--------|-------------|
| **Live Clock** | Real-time HH:MM:SS with date and contextual greeting |
| **Pomodoro Timer** | 25 / 5 / 15 min focus modes, SVG countdown ring, session tracking, browser notifications |
| **GitHub Stats** | Profile, public repos, total stars, followers, language bar chart — via GitHub REST API |
| **LeetCode Stats** | Total solved ring, easy/medium/hard progress bars, ranking, acceptance rate |
| **Weather** | Current conditions, feels like, humidity, wind — via Open-Meteo (free, no API key) |
| **Quick Todos** | Add/check/delete tasks, clear completed, persisted in localStorage |
| **Dev Quote** | Daily programming quote with a shuffle button |
| **Hacker News** | Live top stories feed with score and comment counts |

### 📅 Calendar
- Full month grid with prev/next navigation and "Today" jump
- Click any day to view and add events
- Events support: title, all-day toggle, time picker, 6 color labels
- Upcoming events panel — click to jump to that date
- All events saved in localStorage

### 📝 Notes
- Create, edit, and delete notes with titles
- 6 color label options per note
- Full-text search across all notes
- Word count + last-updated timestamp
- Persisted in localStorage

### 🔖 Resources
- Bookmark manager with 16 pre-seeded developer links (MDN, Tailwind, React, Regex101, etc.)
- Add/remove custom links with category tags
- Filter by category (Reference, Tools, Practice, Learning, Deploy)
- Live Hacker News top-10 feed embedded on the side

### 🧩 Study Tracker (Challenges)
- Three category tracks: **DSA & Algorithms**, **CS Fundamentals**, **Project Milestones**
- 17+ topics, 80+ individual problems as expandable accordion cards
- Per-topic progress bars and overall completion percentages
- Checkboxes saved to localStorage

---

## Tech Stack

- **React 19** — UI and state management
- **Vite 8** — build tool and dev server
- **Tailwind CSS 3** — utility-first styling, dark GitHub-inspired theme
- **date-fns** — date formatting and calendar math
- **lucide-react** — icon library
- **Open-Meteo API** — free weather with geocoding, no API key required
- **GitHub REST API** — public user and repo endpoints, no auth needed for basic stats
- **leetcode-stats-api** — unofficial LeetCode stats wrapper
- **Hacker News Firebase API** — public top stories

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Install & run

```bash
git clone https://github.com/YOUR_USERNAME/personal-dev-dashboard.git
cd personal-dev-dashboard
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### First-time setup
Click the **⚙️ gear icon** (top right) to configure:
- Your name and title
- GitHub username (fetches public profile + repo stats)
- LeetCode username (fetches solved stats and ranking)
- City name (fetches live weather — no API key needed)

All settings are saved to `localStorage`.

---

## Deployment

### Vercel (recommended)
```bash
npm run build
npx vercel --prod
```
Or connect the repo at [vercel.com](https://vercel.com) for automatic deploys on every push.

### GitHub Pages
```bash
npm install -D gh-pages
npm run deploy   # runs: vite build && gh-pages -d dist
```

---

## Project Structure

```
src/
├── components/
│   ├── Clock.jsx          # Live clock + language bar (shared util)
│   ├── Pomodoro.jsx       # Pomodoro timer with SVG ring
│   ├── GithubStats.jsx    # GitHub profile + stats card
│   ├── LeetCodeStats.jsx  # LeetCode progress card
│   ├── Weather.jsx        # Weather card (Open-Meteo)
│   ├── TodoList.jsx       # Quick todos card
│   ├── DevQuote.jsx       # Daily dev quote card
│   ├── HackerNews.jsx     # HN top stories card
│   ├── Sidebar.jsx        # Navigation sidebar
│   └── Settings.jsx       # Settings modal
├── hooks/
│   ├── useGithub.js       # GitHub API fetching + caching
│   ├── useLeetCode.js     # LeetCode API fetching + caching
│   └── useWeather.js      # Open-Meteo fetching + caching
├── pages/
│   ├── Calendar.jsx       # Full calendar with events
│   ├── Notes.jsx          # Notes scratchpad
│   ├── Resources.jsx      # Bookmarks + HN feed
│   └── Challenges.jsx     # DSA/CS study tracker
├── App.jsx                # Root layout, routing, settings state
├── main.jsx               # Entry point
└── index.css              # Global styles + Tailwind directives
```

---

## API Notes

All APIs used are **free** with **no API key required**:

| API | Used for | Docs |
|-----|----------|------|
| GitHub REST API | User profile, repos, stars | [docs.github.com](https://docs.github.com/en/rest) |
| leetcode-stats-api | LeetCode solved stats | [github.com/JeremyTsaii/leetcode-stats-api](https://github.com/JeremyTsaii/leetcode-stats-api) |
| Open-Meteo | Weather + geocoding | [open-meteo.com](https://open-meteo.com) |
| HN Firebase API | Hacker News top stories | [github.com/HackerNews/API](https://github.com/HackerNews/API) |

API responses are cached in `localStorage` (5–15 min TTL) to avoid rate limits.

---

## Resume Bullet

> Designed a personal productivity dashboard integrating GitHub, LeetCode, and third-party APIs with a fully responsive React frontend — featuring a Pomodoro timer, calendar with event management, notes, bookmark manager, and DSA study tracker.

---

## License

MIT
