# Proposed README additions

These are drafts only. Do not replace Matt's existing `README.md` or `projects/README.md` until they are merged by hand.

---

## Draft section to add to the root README.md

Suggested heading, to sit after "First project" (or wherever it fits):

### Pappy's apps in this repo

| Project | What it is | Live URL | Deploy |
| --- | --- | --- | --- |
| `projects/bits-app` | Tech Training home-screen web app (study modules, outstanding list, appendix guides) | https://matt-tech-training.surge.sh | Copy to `/tmp/bits-app`, then `cd /tmp && npx surge /tmp/bits-app matt-tech-training.surge.sh` |
| `projects/boulder-shoulders` | Shoulder workout check-off PWA | Not recorded in the project files (the app was deployed; confirm the domain before the first redeploy) | Copy to `/tmp/boulder-shoulders`, then `cd /tmp && npx surge /tmp/boulder-shoulders <domain>` |
| `projects/cert-prep` | Private cert-prep PWA for AB-731, Google Gen AI Leader, PMP, and ServiceNow CSA | https://cert-prep-r12sr7q2.surge.sh | Copy the site files (not `review/` or `sources/`) to `/tmp/cert-prep`, then `cd /tmp && npx surge /tmp/cert-prep cert-prep-r12sr7q2.surge.sh` |
| `projects/museum-app` | BSA museum inventory PWA (catalog, search, later store-ready). This public copy uses sample rows only. | https://bsa-museum-inventory.surge.sh | Copy to `/tmp/museum-app`, then `cd /tmp && npx surge /tmp/museum-app bsa-museum-inventory.surge.sh` |
| `projects/museum-inventory` | Parser that turns a local sheet export into public/private inventory JSON. No real records in this repo. | (tooling, not a site) | Run `python3 parse.py` against a local sheet export; do not commit `out/` |
| `projects/workout-tracker` | Lift Log PWA (push-pull week, warm-ups, export/import) | Not recorded in the project files (confirm the domain before the first redeploy) | Copy to `/tmp/workout-tracker`, then `cd /tmp && npx surge /tmp/workout-tracker <domain>` |

How-tos: `notes/conventions.md`, `notes/surge-deploy.md`, `notes/tech-training-handoff.md`.

---

## Draft replacement list for projects/README.md

Keep the existing intro ("Each project gets its own folder here.") and hello-world line. Suggested project list:

- `projects/hello-world` — tiny starter; copy and rename for something new
- `projects/bits-app` — Tech Training site (https://matt-tech-training.surge.sh)
- `projects/boulder-shoulders` — shoulder workout check-off app
- `projects/cert-prep` — cert prep PWA (https://cert-prep-r12sr7q2.surge.sh)
- `projects/museum-app` — museum inventory PWA (https://bsa-museum-inventory.surge.sh); sample data in this copy
- `projects/museum-inventory` — inventory parser; no real collection records here
- `projects/workout-tracker` — Lift Log training PWA
