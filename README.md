# StudyCircle

**Study together, stay on track.** A bilingual (English / বাংলা) study planner for students and their communities — tasks and deadlines, a Pomodoro focus timer, a weekly routine, study groups with shared resources, streaks, and exam countdowns. No account, no server: everything lives in your browser.

**Live demo:** https://studycircle-21v.pages.dev

![StudyCircle home](images/home.png)

## Why

Students juggle deadlines across subjects, study alone without accountability, and lose track of whether their routine is actually working. StudyCircle puts the whole loop in one place — plan it, focus on it, do it with your group, and see the proof.

## Features

- **Dashboard** — greeting, today's completion ring, streak, focus minutes, due-soon tasks, exam countdowns, weekly focus chart, today's routine.
- **Task planner** — colour-coded subjects (add/delete your own), tasks with deadlines, priorities and time estimates; search, filters (open / today / overdue / done), sorting, overdue highlighting.
- **Focus timer** — Pomodoro presets (25/5, 50/10, 15/3) plus custom durations, per-subject sessions, pause/skip/reset, sound alert, automatic session log that feeds your streak.
- **Weekly routine** — study blocks for every day (Saturday-first week), today highlighted, add/delete blocks.
- **Study groups** — create or join local groups with meeting times, levels and seat capacity; share note/resource links inside groups you belong to; search and filter.
- **Progress** — current and best streaks, 14-day focus chart, completion by subject, 8 achievement badges.
- **Exam countdown** — add exams and watch the days tick down, with urgency highlighting inside the final week.
- **English / বাংলা toggle** — the entire interface, including demo content, dates and numerals, switches with no language mixing. Bengali uses Hind Siliguri with zero letter-spacing and is never set smaller than English.
- **Your data stays yours** — localStorage persistence, JSON export/import backup, one-click demo reset. Works offline after first load.

| Focus timer | Mobile |
|---|---|
| ![Focus timer](images/focus.png) | ![Mobile view](images/mobile.png) |

## Run locally

No build step, no dependencies. Serve the folder with any static server:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or just open `index.html` in a browser.

## Tech

Vanilla HTML, CSS and JavaScript in three files (`index.html`, `styles.css`, `app.js`). Typography: DM Sans (English), Hind Siliguri (Bengali), IBM Plex Mono (numbers/timer). Deployed on Cloudflare Pages.

The design is a paper notebook / campus noticeboard: warm cream paper, ruled lines, ink borders, hard offset shadows, dashed "cut here" cards and rubber-stamp badges — deliberately not a generic gradient template.

## Built for

Cosmo Hacks 2026 — *Tech for Student & Community Life*.

## License

MIT
