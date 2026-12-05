# Museum inventory parser

`parse.py` (project root) reads a local CSV export and writes public and private JSON. It uses relative paths and writes to `out/` (gitignored). `clean/parse.py` is the original script with box paths, kept for reference.

This folder includes a sanitized copy of the original sheet export (`BSA_Museum_Inventory.xlsx`, `Sheet1.csv`, `backup_sheet.csv`) with cost, value, and acquisition-source columns removed. Parser outputs in `clean/` are the public catalog only. `summary.md` and `clean/report.md` describe structure, not costs. Private cost and acquisition files are not in this repo.

`sample/inventory_public.json` and `clean/inventory_public.json` match the public catalog the live app serves.

```bash
python3 parse.py
```
