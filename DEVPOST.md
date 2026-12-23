# Devpost submission — StudyCircle (Cosmo Hacks 2026)

**Project name:** StudyCircle
**Tagline:** Study together, stay on track — a bilingual study planner with focus timer, weekly routine, study groups and streaks.
**Live demo:** https://studycircle-21v.pages.dev
**GitHub repo (suggested name):** `studycircle`
**Built with:** HTML, CSS, JavaScript, Cloudflare Pages, localStorage

---

## Inspiration

Students don't fail because they lack resources — they fail because deadlines slip, studying alone kills motivation, and nobody can see whether their routine is working. In Bangladesh especially, students move between Bengali and English all day, yet almost every study app is English-only, account-walled, and built for a generic global user. We wanted one friendly place that covers the full loop of student life — plan, focus, meet your group, see your progress — in the language the student actually thinks in.

## What it does

StudyCircle is a complete study-planner web app with six sections:

- **Home dashboard** — today's completion ring, streak flame, focus minutes, due-soon tasks, exam countdown cards, a 7-day focus chart and today's routine at a glance.
- **Task planner** — colour-coded subjects you can create and delete, tasks with deadlines, priorities and time estimates, plus search, filters (open/today/overdue/done) and sorting. Overdue work is impossible to miss.
- **Focus timer** — Pomodoro presets (25/5, 50/10, 15/3) and custom durations, tied to a subject. Finished sessions are logged automatically and build your streak; a soft chime marks focus/break changes.
- **Weekly routine** — fixed study blocks across a Saturday-first week (the Bangladeshi school week), with today highlighted.
- **Study groups** — create or join local groups with meeting times, level and seat capacity; members share note and resource links inside the group. Search and "seats open" filtering included.
- **Progress** — current/best streaks, a 14-day focus chart, completion by subject and eight achievement badges.

The whole interface toggles between **English and বাংলা** with zero language mixing — even the demo content, dates and numerals (১২৩) switch. Everything persists in localStorage with JSON export/import backup, and the app works offline after first load. No account, no server, no cost.

## How we built it

Deliberately dependency-free: vanilla HTML, CSS and JavaScript in three files, deployed to Cloudflare Pages. State is a single object persisted to localStorage, with seeded demo data generated relative to today's date so the app always looks alive on first open. Seed content is stored bilingually so the language toggle is total. The design is a paper notebook / campus noticeboard — cream paper, ruled lines, ink borders, hard offset shadows, dashed cards, rubber-stamp "JOINED" badges — with a proper bilingual type system (DM Sans for English, Hind Siliguri for Bengali with zero letter-spacing, Bengali never smaller than English). It was tested headlessly at desktop and 390px mobile widths: 40 automated checks covering task CRUD, subject management, timer completion and session logging, routine blocks, group creation/joining/resource sharing, exam countdowns, language toggle, persistence across reloads, and zero horizontal overflow on mobile.

## Challenges we ran into

- **True bilingual UI:** translating labels is easy; making *everything* switch — seeded tasks, group names, dates, digits, timer — without mixing languages took a bilingual data model for seed content and numeral conversion for Bengali digits.
- **A timer that stays honest:** the countdown is anchored to a target timestamp instead of counting interval ticks, so it stays accurate even when the tab is busy or backgrounded.
- **Streak logic:** streaks are derived from both focus sessions and completed-task dates, with a grace rule so today's streak doesn't vanish before you've studied.
- **Mobile layout:** the header (brand + language switch + streak pill) overflowed at 390px; fixed by collapsing the streak label on small screens, verified by automated overflow checks.

## Accomplishments that we're proud of

- A genuinely complete loop — plan → focus → group → progress — where every feature feeds the others (timer sessions build streaks, tasks feed subject progress, groups share resources).
- A full Bengali experience, not a token translation: Bengali numerals, localized dates, Saturday-first week, proper Bengali typography.
- Zero dependencies, zero backend, zero cost — it loads instantly and works offline, which matters for students on limited data.
- A design with a point of view (notebook/noticeboard) instead of a generic template look.

## What we learned

- Bilingual design is a data-model decision, not a translation pass — deciding early that content itself is bilingual saved a rewrite.
- Small details carry the "community" theme: seat capacity bars, meeting places, and resource sharing make groups feel real even in a local-first app.
- Headless end-to-end tests (including forcing the timer to complete) catch the bugs screenshots never will.

## What's next

- Real multi-device sync and shared groups with invite links (Cloudflare Workers + D1) so a group is truly shared between classmates.
- Group challenges ("who focuses most this week") and a community leaderboard.
- Push/browser notifications for routine blocks and upcoming deadlines.
- More languages for other student communities, keeping the same no-mixing rule.

---

## Demo video script (2–3 minutes)

Record at desktop width, then a short mobile clip. Speak over screen recording; keep cursor movements slow.

| Time | Screen | Say |
|---|---|---|
| 0:00–0:15 | Home dashboard | "This is StudyCircle — a study planner for students and their communities. One glance shows my streak, today's focus minutes, what's due, and my exam countdowns." |
| 0:15–0:40 | Planner | "In the Planner I keep colour-coded subjects and tasks with deadlines and priorities. Overdue work is flagged red. Let me add a task… filter by today… and tick one off." (add + complete a task live) |
| 0:40–1:05 | Focus timer | "The Focus timer is a Pomodoro tied to a subject — presets or custom. When a session finishes it's logged automatically and builds my streak." (start timer, show session log) |
| 1:05–1:25 | Routine | "My weekly routine runs Saturday-first, like our school week, with today highlighted. Adding a study block takes seconds." (add a block) |
| 1:25–1:55 | Groups | "This is the community part: study groups with meeting times and seats. I can join a group, create my own, and share note and resource links with members." (join a group, share a link) |
| 1:55–2:15 | Progress | "Progress proves the routine works — streaks, a 14-day focus chart, completion by subject, and badges." |
| 2:15–2:35 | Language toggle | "And everything switches to Bengali — interface, content, dates, even numerals — with no mixing." (click বাংলা, scroll home) |
| 2:35–2:50 | Mobile view | "It works beautifully on a phone, offline, with no account — your data never leaves your device. StudyCircle: study together, stay on track." |

**Recording checklist:** fresh demo data (Progress → Reset demo data), English first then Bengali segment, hide bookmarks bar, 1080p, captions on.
