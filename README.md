# kounelios13.github.io

Portfolio and blog of Manos Kounelakis. Plain Jekyll, built by GitHub Pages on every push to `main`.

## Quick Start

### Install dependencies

```bash
bundle install
```

### Run locally

```bash
bundle exec jekyll serve --livereload
```

Visit `http://localhost:4000`

### Deploy

Merge to `main`. GitHub Pages builds and publishes the site.

## Project Structure

```
├── _config.yml           # Site configuration
├── _layouts/             # Page templates
│   ├── default.html      # Base layout
│   ├── page.html         # Static pages
│   ├── post.html         # Blog posts
│   └── project.html      # Project detail pages
├── _includes/            # Reusable snippets
│   ├── head.html
│   ├── header.html
│   ├── footer.html
│   ├── project-list.html # Rows on the home and projects pages
│   ├── post-list.html    # Rows on the home and writing pages
│   ├── signal-player.html # Spectrogram with play button
│   └── signal.svg        # Drawn from the audio in assets/audio
├── _posts/               # Blog posts (YYYY-MM-DD-title.md)
├── _projects/            # Project portfolio items
├── _sass/                # SCSS partials
│   ├── _base.scss
│   ├── _layout.scss
│   └── _syntax-highlighting.scss
├── assets/
│   ├── css/main.scss     # Main stylesheet
│   ├── js/main.js        # Sound player only
│   ├── fonts/            # Schibsted Grotesk (SIL OFL)
│   └── audio/
├── images/               # Static images (avatar, etc.)
├── index.md              # Homepage
├── about.md              # About page
├── projects.md           # Projects index
├── contact.md            # Contact page
├── blog.md               # Writing index
├── Gemfile               # Ruby dependencies
└── .gitignore
```

## Writing Content

### New Blog Post

Create `_posts/YYYY-MM-DD-title.md`:

```markdown
---
layout: post
title: "Post Title"
date: 2026-12-23 10:00:00 +0200
author: "Your Name"
description: "One-sentence summary"  # shown in lists
project: project-slug                 # optional, links to _projects/project-slug.md
tags: [tag1, tag2]
---

Your content here...
```

### New Project

Create `_projects/project-slug.md`:

```markdown
---
title: "Project Name"
description: "Short description for cards"
icon: /images/projects/project-slug.svg
platform: "Where it runs"
tech: [React, TypeScript, Node.js]
github: "https://github.com/user/repo" # leave out if the source is private
demo: "https://demo.url"              # optional
links:                                # optional
  - label: "Documentation"
    url: "https://docs.url"
featured: true
order: 1
---

Longer description...
```

Set `featured: true` to show it on the home page. `order` sets the position. Don't name a field `url`: Jekyll already uses it for the page's own address.

## Local Development

| Command | Purpose |
|---------|---------|
| `bundle exec jekyll serve` | Build + serve |
| `bundle exec jekyll serve --livereload` | Auto-refresh on changes |
| `bundle exec jekyll build` | Build to `_site/` only |
| `bundle exec jekyll doctor` | Check for config issues |
| `bundle exec jekyll compose --post "Title"` | Scaffold new post |

## Customization

- **Colours and font:** the custom properties at the top of `_sass/_base.scss`. Dark mode overrides the same names.
- **Navigation:** the `nav` list in `_includes/header.html`.

## Plugins

`jekyll-feed`, `jekyll-sitemap` and `jekyll-seo-tag`. GitHub Pages silently skips plugins that aren't on [its list](https://pages.github.com/versions/), so check there before adding one, and preview with `bundle exec jekyll build --safe`.

## License

MIT — Feel free to use this as a starting point for your own site.

## Credits

Based on the [GitHub Pages portfolio guide](github-pages-portfolio-guide.md).