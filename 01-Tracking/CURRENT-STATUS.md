# Current Status

> The trainer updates this file at the end of every session. You can also edit it yourself, and the trainer reads it at the start of each chat.

| Field | Value |
|---|---|
| Last updated | 29 Nov 2026 |
| Current phase | 1 — Modern Angular |
| Current week / day | Week 1 · Day 3 code ✅ (29 Nov) · Part D + self-check **pending** · next: **finish Day 3**, then **Week 1 · Day 4** (`input()`, `output()`, `model()`) |
| Personal goal | Whole roadmap done by **15 Jan 2027** (about 3 days per roadmap week). Planned roadmap dates stay unchanged |
| Pace check | Week 1 target finish was **29 Nov** (planned: 6 Dec). Days 1–3 of 6 have code done; Days 4–6 left. Rest first. When you're back, finishing Day 3 + Day 4 together makes **1–2 Dec** realistic for Week 1. The roadmap has buffer weeks after Weeks 8 and 12 for slips like this |
| Hours this week | ~5.5 (Week 1) |
| Total hours so far | ~9.5 |
| On track? | ✅ Ahead of the planned dates · 🟡 about 2–3 days behind the 15 Jan pace |

## How the trainer teaches (your request, 29 Nov)
- Every concept gets a **real-life example** first (e.g. signals = Excel cells, computed = formula cells, effect = a macro).
- Exercise instructions are **step by step and detailed**: what to create, where, what each line does, and what you should see when it works. No short, compressed instructions.

## Last session (29 Nov 2026): Week 1 · Day 3
- ✅ Counter (signal + 2 computed + effect with `onCleanup`), old-style `LegacyCartService` with BehaviorSubject (`b830333`), then refactored to a signals `CartService` with `asReadonly()`, computed `count`/`total`, and one `localStorage` effect (`776f7e8`). Trainer built it on 21.2.26: ✅ correct.
- The first lesson was too compressed, so the trainer re-explained it with full code (same chat). All the correct facts, the mapping table, Part D steps and the self-check (answers hidden in a `<details>` block) are in `LEARNING-LOG.md` → "Week 1 · Day 3".
- Stopped early (not feeling well). Nothing is lost: Part D and the self-check are the only steps left.

## Next session
1. **Finish Day 3 (~30 min):** read the Day 3 log entry, then:
   - Small fixes: `app.html` has `<app-counter>` commented out but `app.ts` still imports `Counter` (warning `NG8113`), so un-comment it or remove the import. Delete the unused `LegacyCartService` import in `product-list.ts`.
   - Run Part D (4 "break it" steps; watch the console with F12) and paste the output.
   - Answer the 5 self-check questions in your own words, then compare with the hidden answers. Fill in Day 3 confidence.
2. **Week 1 · Day 4 (roadmap "Thu"):** `input()`, `input.required()`, `output()`, `model()`. Exercise: parent/child "rating" component with `model()` (two-way binding). It can rate the products from your product list.
3. **Sunday revision (moved):** Day 2 Q2 + Q4 and Day 1 Q2 + Q3 are still open.

Weekday names in the roadmap (Mon, Tue…) now mean Day 1, Day 2… of that week. You work through them continuously, and the tracker logs actual dates next to planned ones (`PROGRESS.md`).

## Blockers / questions for the trainer
- _(none)_

## Version note (28 Nov 2026)
- npm `latest` for Angular is **22.3.0** (22.0.0 released 3 Jun 2026); `ng21-lab` runs **21.2.26**. The roadmap deliberately builds on 21 and upgrades in Week 14. ⚠️ items that mention v22 get re-checked against the current docs on the day they come up.

## Earlier setup (reference)
- Toolchain: Node 24.18, Angular CLI 21.2.19, .NET SDK 10.0.401 / runtime 10.0.12, dotnet-ef 10.0.12, Git 2.55, VS Code 1.148, psql 18.7 on PATH, pgAdmin 4 v9.19, Bruno 4.4.0.
- PostgreSQL: `postgresql-x64-18` on port 5432 is the **only** server to use. `postgresql-x64-18-5433` is Stopped/Disabled and ignored.
- Database `"playgroundDb"` (camelCase, so it **must be double-quoted** in SQL) is owned by app role `dev_user` (LOGIN, CREATEDB, not superuser). Use snake_case for new databases (e.g. `gymapp_dev`).
- Agreed (25 Nov): the trainer updates `CURRENT-STATUS.md`, `LEARNING-LOG.md` and `PROGRESS.md` at the end of each session; you commit them with your code.
- **To install later:** Docker Desktop (free for personal use, runs on WSL 2 on Windows) during **Week 8**, before Testcontainers in Week 9 (around 21 Dec at the 15 Jan pace).

## Links
- GitHub account: https://github.com/MAJadhav
- Repo: https://github.com/MAJadhav/FullStackRoadmap
- Live app: _(add after Week 15)_
