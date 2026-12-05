# Deploy a static site with Surge

These projects are plain HTML, CSS, and JS. No build step. Hosting is free on surge.sh.

1. Copy the project folder to a temp dir (do not deploy from the repo tree itself):

```bash
cp -a projects/<name> /tmp/<name>
```

For a project that should not ship review notes or extra folders, copy only the files the site needs (for cert-prep: `index.html`, `app.css`, `app.js`, `sw.js`, `manifest.json`, `robots.txt`, `content/`, and the icon files).

2. Deploy:

```bash
cd /tmp && npx surge /tmp/<name> <domain>
```

Known domains:

- Tech Training: `matt-tech-training.surge.sh`
- Cert Prep: `cert-prep-r12sr7q2.surge.sh`
- Museum inventory app: `bsa-museum-inventory.surge.sh`

A project `CNAME` file, if present, should match that domain.

If a phone still shows an old copy, add a cache-bust query such as `?v=2` or bump the service-worker cache name.
