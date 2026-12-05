# Cert Prep (private PWA)

Plain HTML, CSS and JS. No framework, no build step for the app itself. Static files, deployed free to surge.sh.

Files: `index.html`, `app.css`, `app.js`, `sw.js`, `manifest.json`, `robots.txt`, `content/`.
Passcode: set by Matt on first open on each device (entered twice). Only a salted SHA-256 hash is kept in localStorage (`certprep.gate`). "Forgot passcode" clears only that hash and keeps progress. It is client-side only, so it keeps casual visitors out, nothing more.

## Adding a cert stage
1. Add (or edit) the entry in `content/stages.json`. Set `"content": "content/<id>.json"` and remove the `placeholder` block.
2. Create `content/<id>.json` using the schema below. The app picks it up with no code changes.
3. Add the file to the `F` list in `sw.js` (offline cache) and bump the cache name `cp-v1`.

Optional `extraDays: {"YYYY-MM-DD": minutes}` on a stage gives that stage extra study capacity on that date only (for example a Sunday crunch day) without changing the global Sunday toggle or the daily budget. AB-731 uses it for 2026-11-15 (300 min).

Stage entry: `{id, name, short, vendor, content, exam:{date|null, time, fixed, windowEnd, windowNote}, backups:[dates], placeholder:{blocks:{minutes,size,label}, mocks:[minutes,...]}}`.
Dates are `YYYY-MM-DD` (Eastern time). Matt can override any exam date in the app. PMP backups are 2027-01-03 and 2027-01-04 only.

## content/<id>.json schema
```
{
 "id": "ab731",
 "title": "...",
 "examFacts": {"durationMinutes": 45, "questionCount": null, "questionCountNote": "...", "passScore": "...", "updated": "...", "sources": ["official URL", ...]},
 "mock": {"minutes": 45, "questions": 40, "approx": true},
 "domains": [{"id": "d1", "short": "Short name", "name": "Official domain name", "weight": [35, 40]}],
 "modules": [{"id": "m1", "domain": "d1", "title": "...", "minutes": 10, "blocks": [
     {"type": "h", "text": "Heading"}, {"type": "p", "text": "Paragraph with **bold**"},
     {"type": "ul", "items": ["..."]}, {"type": "callout", "text": "..."},
     {"type": "flow", "steps": ["Step 1", "Step 2"]}]}],
 "quickReview": [{"domain": "d1", "title": "...", "points": ["..."]}],      // optional, enables Quick Review
 "flashcards": [{"id": "f1", "domain": "d1", "front": "...", "back": "..."}], // optional
 "questions": [{"id": "q001", "domain": "d1", "difficulty": "easy|medium|hard",
     "stem": "...", "options": ["A","B","C","D"], "answer": [0], "explanation": "..."}]
}
```
- `answer` is an array of option indexes. One index = single choice. Several indexes = select all that apply (the app shows "Select N"). Options are shuffled when shown.
- Mock questions are drawn per domain using the midpoint of `weight`. `mock.questions` is the total; set `approx` true when the vendor does not state a question count.
- Question ids must be unique per stage and stable (progress is keyed by id). Do not renumber after release.
- Rules: original questions only, exam facts only from official vendor pages, plain language, no em dashes.

## Plan engine (Today and Plan screens)
Each stage becomes an ordered list of items with minutes: one per module, one quiz per domain, a mixed quiz, quick review (if present), and 2 mocks (mock minutes + 15 for review). Stages without content use `placeholder` estimates. Items are laid across study days: weekdays up to the daily budget (default 180 min), Friday morning only (max 180), Saturday off, Sunday off unless toggled. No item is scheduled on that stage's exam day. The plan is recomputed from today on every load, so finishing early pulls work forward and falling behind spreads what is left. A projected ready date after the exam date shows red with a backup or new-date suggestion.

## Unlock rule
Next stage unlocks at 85% or higher on 2 mock exams, or "I passed the real exam" (with a confirm).

## Storage
Everything is in localStorage key `certprep.v1`. Export or Import in More saves a JSON backup. Missed questions use Leitner boxes (1: same day, 2: 1 day, 3: 3 days, 4: 7 days, 5: 14 days).

## Content rebuild (AB-731)
`build/ab731-questions.js` holds the questions, `build/build-ab731.js` writes `content/ab731.json`.

## Sources
`sources/google-genai-leader-canvas.md` is Cert Coach's Google Gen AI Leader prep Page (notes plus 40 questions), saved for the Google stage.
PMP check (Nov 14, 2026): pmi.org/certifications/project-management-pmp says 180 questions and 240 minutes (4 hours) with two 10-minute breaks, People 33%, Process 41%, Business Environment 26%. Cert Coach's 230 minutes is not supported. PMP is built (see the PMP section below).


## Google Generative AI Leader stage (content/gai.json)
Built by `build/build-gai.js` (run it from `build/`). Inputs: `gai-q-canvas.json` (40 questions from Cert Coach), `gai-q-new.js` (79 new questions), `gai-patch.js` and `gai-patch2.js` (fixes from the Claude and Codex review, keyed by question id).
- 119 questions split 35/42/24/18 (Fundamentals ~30%, Google offerings ~35%, Improving output ~20%, Business strategy ~15%), 14 note modules, 4 quick review sheets, 46 flashcards.
- Weights are single values, so the app shows `~30%` when both ends of `weight` match.
- Exam facts come only from Google's certification page, exam guide and study guide (copies in `sources/`). The official page gives 50 to 60 questions in 90 minutes and no passing score, so `examFacts.questionCount` is null, `examFacts.questionText` holds the range, and the mock uses 55 questions (`approx`).
- Hour estimate is derived from the content (notes, domain quizzes, mixed quiz, quick review, 2 mocks at 105 min), about 7.1 h. Edit the content and the planner follows.
- Review files: `review/gai-review-input.md`, `review/prompt-gai.txt`, `review/claude-gai.out`, `review/codex-gai.out`.
- The Copilot writing review is still owed.

## Optional schema fields (added with PMP)
- Stage content: `quizBy:'task'` (one 10-question quiz per ECO task in the plan), `domains[].tasks` (`{id,name}`), `intro` (blocks shown on the stage page), `examFacts.notes`, `mock.breaks` (`{after:[60,120],minutes:10}`), `mini` (`{minutes,questions,planCount}`, mini mocks never count toward unlock).
- Module: `media:[]`, each `{type:'video'|'image',src,title,poster}`. Empty or missing renders nothing.
- Question: `task` (like `II.8`), `approach` (`predictive|agile|hybrid`), `whyOthers` (shown as "Why the others are wrong"). Multi-select uses `answers:[...]` with "Select TWO/THREE" in the stem.
- Blocks: `table {head,rows}` and `svg {svg,caption}` besides `p h ul flow callout`.
- Test hook: `?mockscale=0.02` shrinks mock and break timers, `?today=YYYY-MM-DD` fakes the date. Mock state (clock, break, answers) persists, so a reload mid-break resumes.

## PMP stage (content/pmp.json)
- Source of truth: the official PMI exam content outline (ECO), July 2026 PMP exam update. `sources/pmp-eco-2026.pdf` and `.txt`, from https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf. 3 domains, 26 tasks (8/10/8). Weights 33/41/26. About 40% predictive and 60% agile or hybrid in every domain. 180 questions (170 scored, 10 unscored), 240 minutes, two 10-minute breaks. PMI states no passing score. PMI's real break placement (after the case-study section, and about midway through the rest) differs from the Q60/Q120 this app offers.
- Original content only. No PMBOK text, braindumps or prep-site questions. This app does not count toward the 35 contact hours needed to apply.
- Build (all in `build/`): `pmp-notes1/2/3.js` + `pmp-h.js` (modules, diagrams), `pmp-cards.js`, `pmp-quick.js`, `pmp-calc.js` (22 scripted calc items, seeded), question drafts in `pmpgen/`, `pmp-collect.py`, `pmp-validate.py`, `pmp-merge.py` (applies `pmp-fixes.json`: `{drop:[uid],edit:{uid:{fields}}}`), then `node build-pmp.js`. Stable ids in `pmp-ids.json`, so later batches only append.
- Review: `review/` holds the Claude and Codex notes reviews. Blind answer-key reviews are in `build/pmpgen/rev-*`.

## Google stage update
123 questions split 35/42/24/22 across domains, with tighter distractors for g094 to g117 and four new transparency and anonymization items.

## Question kinds (added with PMP batch 2)
All kinds score all-or-nothing through `sameSet(picked, answer)`.
- Plain choice: no `type`. `options[]`, `answer[]` (indices). A stem ending in Select N means multi-select.
- `type:"match"`: `left[]` (items), `options[]` (right-hand choices, includes decoys), `answer[]` = codes `leftIndex*100+rightIndex`. UI is tap an item, then tap its match (works on touch).
- `type:"hotspot"`: `svg` (inline SVG; each tappable region is `<g class="hs" data-region="k">` with a `.hr` shape), `options[]` = region labels (aria-labels), `answer[]` = region indices. Needs Check answer.
- `mock.planCount` (PMP = 3) is how many full mocks the planner schedules. The mock draw uses `S.mockSeen[stage]` to take least-seen questions first per domain, so full mocks avoid repeats while the bank allows.

## CSA stage (content/csa.json)
Source: ServiceNow Learning KB0011554, CSA exam blueprint v11.0 (Jan 2026), saved in sources/csa-blueprint-2026-01.txt, plus docs.servicenow.com pages listed in sources/csa-doc-urls.txt. No dumps or prep sites. Build: `node build/build-csa.js` (inputs csa-h.js, csa-notes.js, csa-cards.js, csa-quick.js, csa-q-final.json, csa-ids.json). Question pipeline: build/csa-genprompts.py, csa-collect.py (applies polish and csa-fixes.json), polish-gen.py, review-gen.py, rev-summary.py.

## PMP batch 2
Scripts in build/: pmp-calc2.js (scripted math items), hot-templates.js and pmp2-hot.js (SVG hotspot templates and scripted network and chart items), pmp2-genprompts.py and pmp2-special-prompts.py (LLM drafting prompts), pmp2-collect.py (merge, fixes in pmp2-fixes.json, validation), review2.py (blind review for choice, match and hotspot items), build-pmp.js (builds content/pmp.json from pmp-q-final.json plus pmp2-q-final.json, ids stable via pmp-ids.json).
