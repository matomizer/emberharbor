# BSA Museum Inventory

Home-screen web app for a museum catalog (search, filters, catalog view). Designed so it can later become an online store.

Live: https://bsa-museum-inventory.surge.sh

`data/inventory_public.json` in this public copy is sample data only (10 fictional rows, same schema as the real public export). It is enough for the app to run. Do not copy real collection records into this repo.

Deploy: copy this folder to `/tmp/museum-app`, then `cd /tmp && npx surge /tmp/museum-app bsa-museum-inventory.surge.sh`.

Redeploying this copy would replace the live catalog with the sample rows. Use a local full public export if you need to update the live site.
