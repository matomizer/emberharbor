# Museum inventory parser

`parse.py` reads a local CSV export of the inventory sheet and writes public and private JSON (the private file includes cost and source fields).

`sample/inventory_public.json` is the same public catalog the live app at https://bsa-museum-inventory.surge.sh serves. The original sheet, CSVs, and private cost files are not in this repo.

To run the parser later, point `SRC` at a local sheet export (not committed here) and run:

```bash
python3 parse.py
```

Output goes to `out/`. That folder is gitignored because it can contain private cost fields. Never commit `out/` or any file with costs or acquisition sources.
