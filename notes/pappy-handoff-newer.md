# Pappy handoff (newer bot, created Oct 31, 2026)
Written Nov 1, 2026. No secrets in this file.

## Who / how Matt wants things
- Matt Jones. Terse replies, call him Matt. Never spend money (no paid hosting, no $99 Apple Developer account, no cards) without his OK.
- Matt says no greetings (good morning / goodnight).
- Training site is TECH-ONLY: no Santa content at all. Matt is not interested in Northern Lights Santa Academy; never mention it.
- Study content is "study in progress". Exams are targets, none booked or earned. AI use began in 2026: never label anything as prior experience or certification.
- He processes best visually: big tap targets, one idea per screen, short text, readable on iPhone.
- He wants outstanding items as tappable links to where the task is done, and a "how to" behind each practice project.
- Matt uses iPhone Safari. Add to Home Screen: Safari's newer layout has Share inside the address bar/menu; he struggled to find it and had cache problems (old white version showed after the navy theme went live).

## Project: Tech Training site (the only project)
- Live URL: https://matt-tech-training.surge.sh (free, surge.sh). Cache-bust with ?v=N if the phone shows an old copy.
- Source: /workspace/bits-app/index.html (single file; also /workspace/bits-app/CNAME). Backups were deleted.
- Redeploy: `cd /workspace/bits-app && surge . matt-tech-training.surge.sh`. The surge CLI is installed on the box and already logged in as joneshouse@gmail.com (Matt's Meta account email; account named by email only). A generated unused password file exists at /home/box/.surge-creds (chmod 600, not used).
- GitHub sign-up was attempted and BLOCKED by GitHub's bot protection (no account created). A vault login "GitHub (training page)" (id 2292044) was saved by mistake and is unused; only Matt can delete it in Settings, Vault. GitHub connector is not connected.
- Structure: three tabs. Outstanding (BITS array, study items still open, coming up, other follow-ups, job applications waiting on Matt), Modules (MODS array: 1 AB-731, 2 Microsoft 365 and Entra, 3 Claude, 4 AI governance, 5 Security+ and other certs), Appendix (APP array: practice artifacts A-D with expandable guides, reference, overflow). Each module has goal, key points, checklist, progress bar, "Mark module done" button, quick-reference cards and self-check questions from CONTENT. A "Next up" button is on top of Modules. LINKS map turns item titles into links.
- State: localStorage key "trn" on each device (not synced; resets if the address or icon changes).
- Theme: navy #0b1020 background, white text, violet accent #8b5cf6, mint #2ee6a6 for progress and done, red for wrong answers.
- Content source for cards and questions: /workspace/study-plan/training-site/content.json (written by Dawn, keys ab731, m365, claude, gov, sec; claude also has comparisonProject and toolForWhat). It is embedded in index.html as CONTENT; re-embed and redeploy after Dawn changes it. Items tagged "(unverified)" show the tag on the page.
- Roadmap source: /workspace/study-plan/ai-roadmap.md (Dawn's, updated Oct 29). Older: /workspace/study-plan/combined-study-schedule.md (superseded).
- Appendix guides A-D (access workflow, catalog entry + 3 help articles, mock metrics dashboard, one-page sketch) were added by an executor; every link was checked. "Policy 5.3" and "EASAT" are marked (unverified) in guide B because Emory's public pages did not show those names.
- Testing method: jsdom installed at /tmp/jt (`cd /tmp/jt && node -e ...`).
- Original starter file was also sent to Matt as an attachment.

## Routines
None owned by this bot.

## Memory
This bot recorded no memory facts of its own. Shared facts about Matt live in the shared user memory (search with RecallMemory).

## Other agents
- Dawn (id f8a70d79-dead-4dc6-ac3e-33610881c338) owns study plans and content.json. My last note to her (FYI, held): both Nov 1 requests are live; she can add more governance content (NIST AI RMF functions, EU AI Act basics, AIGP prep) to content.json under "gov" and I republish.
- Perceval handles jobs/admin.

## Open tasks and known issues
- Matt needs to reload or re-add the Home Screen icon to see the navy version; last he reported white. Confirm he now sees "Updated Nov 1, 2026. Tap a title to open it."
- Home Screen add: he could not find Share in Safari; unresolved at last check.
- Checked boxes on guides A-D do not strike through guide text.
- Self-check questions have no "retry" button (reload to retry; missed count shows).
- Possible next steps: more governance cards and questions from Dawn; sync of progress across devices (would need a backend, not built); apple-touch-icon / app icon for the home screen not made.
- No iPhone native app was built; nothing else is in progress.
