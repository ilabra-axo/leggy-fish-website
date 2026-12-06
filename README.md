# leggy.fish website

The website repo described in *leggy.fish Git-on-Nostr Experience — Spec v0*.
It is built so the editor app can change words without touching anything else.

## Two zones

| Folder | Who changes it | What's in it |
| --- | --- | --- |
| `content/` | Anyone, through a Proposal | One Markdown file per page or project: words only, no layout, no URLs |
| everything else | Engineers | Templates, styles, build config, checks |

Each content file has labelled fields at the top (`title`, `what`, `stops`, …) and free
text underneath. The app shows the fields as form fields and the text as the plain
editor; Markdown and front matter never reach the team.

Every built page carries `<meta name="leggy:source" content="content/…md">`, so
"tap a page, tap Edit" knows which file to open.

| To change… | Edit |
| --- | --- |
| Home hero and lineage text | `content/index.md` |
| A project page | `content/portfolio/<name>.md` |
| Portfolio intro | `content/portfolio/index.md` |
| A person | `content/people/<name>.md` (a new file adds a person) |
| Join page | `content/join.md` |
| Org settings: npub, NIP-05, shoal (relays), links | `_data/org.json` (maintainers) |

Adding a project is adding a file to `content/portfolio/`; its `habitat` places it on
the lineage map and `order` sets its position.

## Build

```sh
nvm use            # Node 24, pinned in .nvmrc
npm ci             # exact versions from package-lock.json
npm run build      # → _site/   (~0.2 s)
npm run check      # links, page weight, NIP-05 file, source mapping
npm run serve      # local preview with live reload
```

Always use `npm run …`, never `npx eleventy`. The package named `eleventy` on npm is
not the generator, and `npx` will fetch it if the local install is missing.

In Zed, the same commands are tasks (`task: spawn`), including the clean install the
deployer runs.

Builds are reproducible: the same commit produces byte-identical `_site/`. Nothing
reads the clock; the commit is stamped into `/build.json` and each page's
`leggy:commit` meta.

### Environment (set by the hosting service and preview bot)

| Variable | Effect |
| --- | --- |
| `LEGGY_ENV=preview` | Adds the Preview bar, `noindex`, and `Disallow: /` in robots.txt |
| `SOURCE_COMMIT` | Commit stamped into the build, set by the hosting service's build executor (proposed) |
| `LEGGY_COMMIT` | Manual override; otherwise `git rev-parse HEAD` |
| `LEGGY_PROPOSAL_TITLE`, `LEGGY_PROPOSAL_URL` | Shown in the Preview bar |

## Outputs

- `/.well-known/nostr.json`: NIP-05 for `name@leggy.fish`, generated from each person's
  `handle` and `pubkey` (only valid 64-char hex keys are published).
- `/build.json`: commit, environment, generator version.
- Fonts are self-hosted (`@fontsource`); the live site makes no third-party requests.
- `site.css` and `site.js` are published as `site.<hash>.css` / `site.<hash>.js`, so
  swapping releases never mixes old and new files. Reference them with `{{ 'site.css' | asset }}`.

## Deployment

The site is deployed by our Nostr-based hosting service, which follows the repo's
signed NIP-34 state. Its deployment config is sent to the service, not stored here:

```yaml
repository: nostr://<project-npub>/leggy-fish-website
ref: refs/heads/main
build:
  image: node:24
  commands: [npm ci, npm run build, npm run check]
directory: _site
```

A preview deployment is the same config plus `environment: { LEGGY_ENV: preview }`.
If `npm run check` fails, the build fails and the live site keeps its last release.
