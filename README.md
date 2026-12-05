# Emberharbor

**Pappy’s workshop** — one place for all the work.

Open it from anywhere: [github.com/matomizer/emberharbor](https://github.com/matomizer/emberharbor)

## What’s inside

| Folder | What goes here |
| --- | --- |
| `projects/` | Apps, scripts, experiments — one folder per thing |
| `notes/` | Ideas, how-tos, and scratch writing |

## How to add new work

1. Make a new folder under `projects/` (example: `projects/my-idea`).
2. Put your files in that folder.
3. Save it to GitHub:

```bash
git add .
git commit -m "Add my-idea"
git push
```

That’s it. Every project lives in its own folder so things stay tidy.

## Get a copy on another computer

```bash
git clone https://github.com/matomizer/emberharbor.git
cd emberharbor
```

## First project

See `projects/hello-world` for a tiny starter you can copy and rename.

### Pappy's apps in this repo

| Project | What it is | Live URL | Deploy |
| --- | --- | --- | --- |
| `projects/bits-app` | Tech Training home-screen web app (study modules, outstanding list, appendix guides) | https://matt-tech-training.surge.sh | Copy to `/tmp/bits-app`, then `cd /tmp && npx surge /tmp/bits-app matt-tech-training.surge.sh` |
| `projects/boulder-shoulders` | Shoulder workout check-off PWA | Not recorded in the project files (the app was deployed; confirm the domain before the first redeploy) | Copy to `/tmp/boulder-shoulders`, then `cd /tmp && npx surge /tmp/boulder-shoulders <domain>` |
| `projects/cert-prep` | Private cert-prep PWA for AB-731, Google Gen AI Leader, PMP, and ServiceNow CSA | https://cert-prep-r12sr7q2.surge.sh | Copy the site files (not `review/` or `sources/`) to `/tmp/cert-prep`, then `cd /tmp && npx surge /tmp/cert-prep cert-prep-r12sr7q2.surge.sh` |
| `projects/museum-app` | BSA museum inventory PWA (catalog, search, later store-ready). Uses the same public catalog as the live site. | https://bsa-museum-inventory.surge.sh | Copy to `/tmp/museum-app`, then `cd /tmp && npx surge /tmp/museum-app bsa-museum-inventory.surge.sh` |
| `projects/museum-inventory` | Parser, sanitized sheet export (cost and acquisition columns removed), and the public catalog the live app serves. | (tooling, not a site) | Run `python3 parse.py` against a local sheet export; do not commit `out/` |
| `projects/santa-booking-site` | Public Real Bearded Santa booking page | https://realbeardedsanta.surge.sh | Copy to `/tmp/santa-booking-site`, then `cd /tmp && npx surge /tmp/santa-booking-site realbeardedsanta.surge.sh` |
| `projects/workout-tracker` | Lift Log PWA (push-pull week, warm-ups, export/import) | Not recorded in the project files (confirm the domain before the first redeploy) | Copy to `/tmp/workout-tracker`, then `cd /tmp && npx surge /tmp/workout-tracker <domain>` |

How-tos: `notes/conventions.md`, `notes/surge-deploy.md`, `notes/tech-training-handoff.md`.
