# Personal page

Source of [kwapien.dev](https://kwapien.dev/): a one-page portfolio built with Angular 22 (standalone components, signals, zoneless). It's prerendered to static HTML at build time and hosted on GitHub Pages.

## Editing content

All content lives in [`src/content/`](src/content/). You shouldn't need to touch components to update the page.

| File                                           | What it holds                                         |
| ---------------------------------------------- | ----------------------------------------------------- |
| [`profile.ts`](src/content/profile.ts)         | Name, tagline, bio, location, email, socials, traits  |
| [`experience.ts`](src/content/experience.ts)   | Jobs and roles                                        |
| [`projects.ts`](src/content/projects.ts)       | Public project cards (`featured: true` makes a card wider, `wide: true` makes it full width) |
| [`skills.ts`](src/content/skills.ts)           | Toolbox groups (`focus: true` + `note` highlights one), also feed the marquee |
| [`interests.ts`](src/content/interests.ts)     | "Beyond the code" items                               |

Images live in [`public/`](public/) and are referenced without the `public/` prefix, e.g. `'logos/canon.webp'`.

### Adding a new job

1. Put the company logo in `public/logos/` (square, around 200×200, `.webp` or `.png`).
2. In [`experience.ts`](src/content/experience.ts), give your current role an `end` month and add the new job:

```ts
{
    company: 'New Company',
    logo: 'logos/new-company.webp',
    location: 'Wrocław',
    url: 'https://new-company.com', // optional
    roles: [{ title: 'Senior Software Engineer', start: '2026-12' }], // no `end` = current role
    stack: ['Angular', '.NET', 'Azure'],
    highlights: ['Optional bullet about something you shipped'] // optional
}
```

Months use the `YYYY-MM` format, and `end` is the last month you held the role. Order doesn't matter because jobs and roles are sorted by date. The page title, the hero's "Currently at…" pill, the About sentence, durations, and the years-of-experience stats all update automatically.

A promotion is just another role inside the same job; the card shows it as a small promotion timeline.

## Development

```bash
npm install
npm start          # dev server on http://localhost:4200
npm run build      # prerendered static build in dist/personal-page/browser
npm run format     # prettier
npm run deploy     # build and publish to GitHub Pages (kwapien.dev)
```

## Structure

```
src/
  content/          ← everything you edit
  app/
    lib/career.ts   ← derived data: sorting, durations, current job
    sections/       ← nav, hero, about, experience, skills, projects, interests, contact
    shared/         ← icon component, reveal / spotlight / count-up directives
  styles/           ← design tokens, base, shared UI, effects
public/             ← images, logos, favicons
```

Effects are progressive enhancements and respect `prefers-reduced-motion`. They include scroll reveals, the cursor spotlight on cards, the self-drawing timeline, the scroll progress bar, and animated counters.
