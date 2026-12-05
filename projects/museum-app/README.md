# BSA Museum Inventory

Home-screen web app for a museum catalog (search, filters, catalog view). Designed so it can later become an online store.

Live: https://bsa-museum-inventory.surge.sh

`data/inventory_public.json` is the same public catalog the live site serves (1,896 items). Private cost and acquisition records are not in this repo.

`shots/` has iPhone-width screenshots of the list, detail, edit, and catalog views.

Deploy: copy this folder to `/tmp/museum-app`, then `cd /tmp && npx surge /tmp/museum-app bsa-museum-inventory.surge.sh`.

A redeploy from this folder matches the live public catalog.
