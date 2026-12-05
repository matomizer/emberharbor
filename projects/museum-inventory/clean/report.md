# BSA Museum Inventory — data-quality report (generated 2026-10-27)

Source: local copy of Google Sheet `BSA Museum Inventory` → Sheet1.csv (2,466 rows). Cost, value, and acquisition-source fields were removed from the copies in this public repo. Original sheet was not modified on the owner's drive.

## Reconciliation
- Items produced: **1896** (one row per item; continuation lines merged).
- Legacy IDs kept: 14 (NK35:6 corrected to NJ35:6). See legacy_to_new.csv.
- Backup sheet: cross-checked textually; 429 backup lines have no exact text match in Sheet1 — spot check shows these are mostly older wording or formatting (`(con't.)` headers, reworded jamboree dates). Not merged; list in backup_not_in_sheet1.txt for a human skim. Cost and source fragments were redacted from that list in this copy.

## Categories
| Code | Name | Items |
|---|---|---|
| NJ | National Jamboree | 240 |
| WJ | World Jamboree | 184 |
| MB | Merit Badges | 27 |
| BK | Books | 226 |
| BL | Boys' Life | 209 |
| AW | Awards & Badges | 172 |
| UN | Uniforms & Insignia | 145 |
| TOY | Toys & Games | 42 |
| KN | Knives & Tools | 36 |
| OA | Order of the Arrow | 28 |
| FL | Flags & Pennants | 24 |
| CP | Camping & Equipment | 78 |
| PIN | Pins & Jewelry | 18 |
| PT | Patches | 6 |
| PH | Pictures & Posters | 71 |
| PA | Paper & Ephemera | 181 |
| INT | International | 21 |
| CAT | Catalogs | 11 |
| MISC | Miscellaneous | 177 |

## Condition (auto-detected from description words, condition_source=auto)
- Unknown: 1773
- Good: 47
- Excellent: 24
- Fair: 22
- Mint: 21
- Poor: 9

## Review list
See review.csv for items flagged for a human skim (for example unparsed quantity notes or very short titles). Cost-related flags were removed from this public copy.

## Known limitations
- Section headers vs. items were detected heuristically (header-like lines: ending in ':', jamboree headers, or short labels). Some short lines (for example Boys' Life `1911: March`) became items; some may be headers.
- Titles are the description up to the first comma or parenthesis; short ones are prefixed with their subsection.
- Year comes from the date column, else the first 4-digit year in the text, else the jamboree section year.
