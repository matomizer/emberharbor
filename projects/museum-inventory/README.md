# Museum inventory parser

`parse.py` reads a local CSV export of the inventory sheet and writes public and private JSON (the private file includes cost and source fields).

This public copy does not include the real sheet, real inventory files, or cost data. `sample/inventory_public.json` is a 10-row fictional set that matches the app schema.

To run it later, point `SRC` at a local sheet export (not committed here) and run:

```bash
python3 parse.py
```

Output goes to `out/`. That folder is gitignored because it can contain private cost fields. Never commit `out/` or any file with costs, acquisition sources, or the real catalog.
