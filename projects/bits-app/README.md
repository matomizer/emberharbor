# Tech Training (`bits-app`)

Home-screen web app for tech study. Live: https://matt-tech-training.surge.sh

Source is a single `index.html` plus `CNAME`. Progress is stored in the browser (`localStorage` key `trn`).

Deploy: copy this folder to `/tmp/bits-app`, then `cd /tmp && npx surge /tmp/bits-app matt-tech-training.surge.sh`.

See `notes/tech-training-handoff.md` and `notes/surge-deploy.md`. The Outstanding tab in this copy matches the live site.
