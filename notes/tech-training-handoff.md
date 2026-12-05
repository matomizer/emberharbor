# Tech Training site (handoff, sanitized)

Live URL: https://matt-tech-training.surge.sh

Source in this repo: `projects/bits-app/` (single `index.html` plus `CNAME`).

Redeploy with the steps in `notes/surge-deploy.md`, domain `matt-tech-training.surge.sh`.

## What it is

A home-screen web app for tech study. Three tabs:

- Outstanding: study items still open, coming up, other follow-ups, job-application follow-ups
- Modules: AB-731, Microsoft 365 and Entra, Claude, AI governance, Security+ and other certs
- Appendix: practice artifacts A-D with expandable guides, reference, overflow

Each module has a goal, key points, checklist, progress bar, and self-check questions. Progress is stored in localStorage key `trn` on each device (not synced).

Theme: navy `#0b1020`, white text, violet accent `#8b5cf6`, mint `#2ee6a6` for progress and done.

Study content is "study in progress". Exams are targets, not booked or earned credentials. The site is tech-only: no Santa content.

## Public-copy note

Personal follow-ups (appointments, job-application packet details, and similar) were removed from the Outstanding tab in this public copy. The live site may still have the older list until it is redeployed from this copy.

## Open issues (as of the Nov 1, 2026 handoff)

- Home Screen icon may need a reload or re-add after theme changes
- Checked boxes on guides A-D do not strike through guide text
- Self-check questions have no retry button (reload to retry)
- No apple-touch-icon yet
