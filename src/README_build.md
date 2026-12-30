# CIMA F1 study app: build kit

Live app: https://jdelscimastudy.github.io/CIMA-F1/ (GitHub user jdelsCIMAstudy, repo CIMA-F1, Pages from main / root).

The app is one offline HTML file. The engine (`engine.html`) is fixed. All content sits in one JSON block between `DATA:START` and `DATA:END`, built from `content/`.

## Files
- `engine.html`: app engine with a `__DATA__` placeholder
- `build.js`: builds `CIMA_F1_Study.html` and `dist/` (index.html, sw.js, manifest). Set `CH=ch1,ch2` to build a subset.
- `h.js`: authoring helpers: `C()` card, `Q()` chapter/practice question, `B(n)` Test Yourself bank question (id bNNN), `O(n)` objective kit question (id oNNN), `dd()` drop-down, `T()` table, `P()`, `UL()`
- `content/chN.js` (or `chN.json`): one chapter, cards `{t:'c'}` and questions `{t:'q'}` in teaching order
- `content/obj_chN.js`: objective kit questions for chapters 1–3, as `[{after: cardId, items:[...]}]`; build.js inserts each block after that card's existing questions. From Ch4 on, objective questions sit directly in chN.js.
- `content/worked.js`: every worked example, keyed by card id, in question-and-answer format: `{title, q (full question data, nothing left implied), req (Required), steps:[{d: working, w: why}], pattern}`. build.js puts each into its card and fails if any card has an old-style `ex` or a step without `d` and `w`. Keep the question complete so the steps can stay short. Test Yourself and objective questions are not affected.
- `content/glossary.js`: `{t, aka[], ch, d, see[cardIds]}`. Terms are underlined in cards automatically.
- `test_app.py`: Playwright test. Runs 60 variants per question; checks templates, duplicate options, negative answers, self-grading, expected answers (`EXP_*` and `expected_extra.json`); renders every item; tests quiz, mock, glossary, look-up (Wikipedia/Wiktionary mocked), calculator, backup. Coverage: `python3 test_app.py "<bank ranges>" "<objective ranges>"` lists missing ids.

## Rebuilding in a new session
The full source lives in the repo's `src/` folder (this file, the engine, build script, tests and all chapter content, Ch1–3 included). Clone the repo, then:
`cd src && node build.js`, then `python3 test_app.py` (needs Playwright and Chrome).
Then copy `src/dist/index.html`, `sw.js` and `manifest.webmanifest` to the repo root, commit and push.

## Question templates
`{x}` param · `{x%}` percent · `{=expr}` computed · `{=expr#2}` with 2 dp · `{?cond|yes|no}`.
Variants come from `v` (ranges `[min,max,step]` or `[[list]]`), `d` (derived values), `c` (constraint) and `alt` (logic-flipped versions). Questions with neither get a reshuffled-option variant only.
Item ids are the keys for saved progress. Never rename them.

## Coverage so far
Chapters 1–12 built. Test Yourself bank done: 001–130, 166–231, 240–244, 302–325. Objective kit done: Q1–139, 147–181, 183, 184, 187, 188, 190–205.
`content/alts.js` holds extra logic-flipped versions for Ch7–9, keyed by question id.

IFRS 18 is the main version in Ch8: CIMA examines it in objective tests from January 2027 (aicpa-cima.com/resources/download/cgma-syllabus-update). Ch13 (IAS 7) must follow suit: indirect method starts from operating profit, interest and dividends paid are financing, interest and dividends received are investing.

Still to do, by chapter:
- Ch13 IAS 7: bank 131–165; objective 140–146, 182, 185, 186, 189
- Ch14–18 working capital and short-term finance: bank 232–239, 245–301; objective 206–253

## Exam blueprint check (30 Dec 2026)
Checked against the F1 tables (pp. 40-47) of CIMA's 2027-28 Operational blueprint, from the user's screenshots. Appendix seen to p. 52 (IFRS 1-19, IAS 2-27): IAS 8 and IFRS 18 confirmed for F1, IAS 23 not examinable. CONFLICT: the appendix says the discontinued operations part of IFRS 5 is not examinable, but the F1 task table (p. 43) says apply its presentation and disclosure. App teaches it with a note. IAS 28 onwards (incl. IAS 36) not seen. Weightings unchanged: A 10, B 45, C 20, D 25. New against 2026-27: B1b basis of preparation (understanding), and presentation and disclosure of discontinued operations now examinable (application). Still excluded: withholding/underlying tax calculations (tagged in `content/blueprint.js`, left out of the mock), sale and leaseback, remeasurement of lease liabilities. Rollover relief, capital losses and trading losses are at understanding level only. F1 gets no formula sheet.

## Option letters in explanations
Options are shuffled on repeat attempts. build.js marks letters in sol/trap/flag as `[[B]]` and the engine shows the letter on screen. Write "Option B" in new content.

## Hosting (iPhone home-screen app)
`node build.js` writes `dist/`. Copy `dist/index.html`, `dist/sw.js` and `dist/manifest.webmanifest` into the repo clone (icons and `.nojekyll` are already there), commit and push to main. The service-worker version changes with each build, so the phone picks up the new version on its next online launch. Progress (localStorage) survives updates.
