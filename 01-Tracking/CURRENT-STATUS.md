# Current Status

> The trainer updates this file at the end of every session. You can also edit it yourself, and the trainer reads it at the start of each chat.

| Field | Value |
|---|---|
| Last updated | 30 Nov 2026 |
| Current phase | 1 — Modern Angular |
| Current week / day | Week 1 · Day 4 code ✅ (30 Nov, `1cf6580`) · review fixes **pending** · next: **Week 1 · Day 5** (`inject()`, `viewChild()`, `contentChild()`, `viewChildren()`) |
| Personal goal | Whole roadmap done by **15 Jan 2027** (about 3 days per roadmap week). Planned roadmap dates stay unchanged |
| Pace check | Week 1 target finish was **29 Nov** (planned: 6 Dec). Days 1–4 of 6 have code done; Days 5–6 left. Doing Day 5 + Day 6 on **1 Dec** finishes Week 1 about 2 days behind the 15 Jan pace. The buffer weeks after Weeks 8 and 12 can absorb that |
| Hours this week | ~7.5 (Week 1) |
| Total hours so far | ~11.5 |
| On track? | ✅ Ahead of the planned dates · 🟡 about 2 days behind the 15 Jan pace |

## How the trainer teaches (your requests)
- **Problem statement first (30 Nov):** every exercise starts with the purpose: what we're building, why, and what you'll have at the end (e.g. "a reusable star-rating component for the product list"). Only then come the steps.
- Every concept gets a **real-life example** first (e.g. signals = Excel cells, computed = formula cells, effect = a macro).
- Exercise instructions are **step by step and detailed**: what to create, where, what each line does, and what you should see when it works. No short, compressed instructions.

## Last session (30 Nov 2026): Week 1 · Day 4
- ✅ Star-rating component with `model` / `input` / `input.required` / `booleanAttribute` / `output`, a `[(value)]` playground, and a "Ratings" column in the product list using the long form (`1cf6580`). Day 3 import fixes done (0 build warnings).
- Self-check reviewed: Q1, Q3, Q5 ✅ · Q2 + Q4 🟡 (corrected answers in `LEARNING-LOG.md` → "Week 1 · Day 4").
- Your question "should rating be on the `Product` model?" is answered in the log: average rating yes, each user's rating no (separate `Review` entity, one-to-many).

## Next session
1. **Day 4 fix-up (~10 min), then commit:**
   - `product-list.ts`: `Object.keys(this.ratings)` → `Object.keys(this.ratings())` (the header is stuck at "Rated: 4").
   - `star-rating.spec.ts`: add `fixture.componentRef.setInput('label', 'Test');` right after `TestBed.createComponent(StarRating);`.
   - `app.spec.ts`: change the `h1` / `'Hello, ng21-lab'` check to `h3` / `'Rating Playground'`.
   - Delete the duplicate `<h5>Showing …</h5>` at the bottom of `product-list.html` (unless you're keeping it on purpose).
   - Run `ng test --watch=false` → expect **7 passed**.
2. **Week 1 · Day 5 (roadmap "Fri"):** `inject()` vs constructor injection; signal queries `viewChild()`, `contentChild()`, `viewChildren()`. Exercise: refactor all constructor DI to `inject()` (`ProductList`, `CartSummary` still use `constructor(public cart: CartService)`).
3. **Still open (optional):** Day 3 Part D + self-check, and Day 4 Step 7 "break it" errors.
4. **Sunday revision:** Day 4 Q2 + Q4, Day 2 Q2 + Q4, Day 1 Q2 + Q3.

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
