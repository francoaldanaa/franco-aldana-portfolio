# Franco Aldana — iOS Engineering Portfolio

Premium one-page portfolio (Next.js App Router, TypeScript, Tailwind, Motion, Lucide). Visual direction from `juice.html` (Juice generation — reference only; the Next site ports its tokens and layout rhythm).

## Folder structure

```
franco-aldana-portfolio/
├── juice.html                 # Design reference (Juice)
├── original-assets/           # Unmodified copies from ~/Desktop/portfolio
├── scripts/
│   ├── copy-assets.sh         # Copy videos from Desktop → original-assets
│   └── optimize-videos.sh     # ffmpeg → web/public/videos/
└── web/                       # Next.js app (deploy this to Vercel)
    ├── public/videos/         # Optimized MP4 + posters/
    └── src/config/            # Edit content here
```

## Asset inventory (Desktop source)

| File | ~Size | Project / flow |
|------|-------|----------------|
| `condor_dark.mov` | 17 MB | Condor — dark |
| `condor_light_default.MP4` | 32 MB | Condor — light default |
| `condor_light_expired.mov` | 63 MB | Condor — light expired |
| `profound_dark.mov` | 19 MB | Profound — dark |
| `profound_light.MP4` | 31 MB | Profound — light |
| `wetalli_onboarding.mov` | 18 MB | Wetalli — onboarding |
| `wetalli_widgets.MP4` | 40 MB | Wetalli — widgets |
| `reddit_trends.mov` | ~31 MB | Reddit Trends |
| `mercadopago.mov` | ~8 MB | Mercado Pago — security blocker |

## macOS permissions (important)

Cursor/agents **cannot read `~/Desktop`** (macOS privacy). Run these in **Terminal.app** on your Mac (not the agent shell):

```bash
cd /Users/faldana/Documents/Projects/franco-aldana-portfolio
chmod +x scripts/*.sh
./scripts/copy-assets.sh          # needs Desktop access
brew install ffmpeg               # once, for optimize
./scripts/optimize-videos.sh
```

Or move videos yourself, then optimize only:

```bash
cp -R ~/Desktop/portfolio/. original-assets/
./scripts/optimize-videos.sh
```

If `cp` fails, grant **Terminal** (or Cursor) **Full Disk Access** in System Settings → Privacy & Security. Use a custom source: `SRC=/path/to/videos ./scripts/copy-assets.sh`.

## Local development

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content updates

| What to change | File |
|----------------|------|
| Name, tagline, social URLs | `web/src/config/site.ts` |
| Projects, flows, videos, tags | `web/src/config/projects.ts` |
| Skills categories | `web/src/config/skills.ts` |

Drop replacement logos into `web/public/logos/` (especially `wetalli.svg`) and point to them from `web/src/config/site.ts` / `projects.ts`.

## Deploy (Vercel)

1. Push this repo to GitHub.
2. Import in Vercel; set **Root Directory** to `web`.
3. Build command: `npm run build` (default). Output: `.next` (default).

Large videos: keep optimized files in `web/public/videos/` or use Git LFS / external CDN if the repo grows too large.

## Design reference

Open `juice.html` in a browser to compare with the Next build. The React site reuses Juice CSS variables (dark/light) and editorial project layout, swapping static mockups for the `IPhoneVideoShowcase` component.