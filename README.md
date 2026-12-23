# GitHub Pages Portfolio + Blog

A minimal, ready-to-deploy Jekyll site for a personal portfolio and blog, hosted free on GitHub Pages.

## Features

- **Portfolio pages**: Home, About, Projects, Contact
- **Blog**: Markdown posts with front matter, tags, pagination, RSS
- **Projects collection**: Showcase work with tech stack, links, featured items
- **SEO-ready**: Open Graph, Twitter Cards, JSON-LD via `jekyll-seo-tag`
- **Syntax highlighting**: GitHub-style code blocks with Rouge
- **Responsive design**: Mobile-first SCSS, dark mode support
- **Zero build config**: GitHub Pages builds Jekyll natively on push

## Quick Start

### 1. Create Your Repository

Name it `yourusername.github.io` (replace with your GitHub username).

### 2. Clone This Template

```bash
git clone https://github.com/yourusername/yourusername.github.io.git
cd yourusername.github.io
```

### 3. Customize Configuration

Edit `_config.yml` with your information:
- `title`, `description`, `url`
- `author` details (name, email, social handles)
- Replace `avatar` with your image in `images/`

### 4. Install Dependencies (for local preview)

```bash
bundle install
```

### 5. Run Locally

```bash
bundle exec jekyll serve --livereload
```

Visit `http://localhost:4000`

### 6. Deploy

```bash
git add .
git commit -m "Initial portfolio setup"
git push origin main
```

Then enable GitHub Pages in **Settings → Pages → Deploy from branch: `main`**.

Your site will be live at `https://yourusername.github.io` within 1-2 minutes.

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
│   └── footer.html
├── _posts/               # Blog posts (YYYY-MM-DD-title.md)
├── _projects/            # Project portfolio items
├── _sass/                # SCSS partials
│   ├── _base.scss
│   ├── _layout.scss
│   └── _syntax-highlighting.scss
├── assets/
│   ├── css/main.scss     # Main stylesheet
│   └── js/main.js        # Optional JavaScript
├── images/               # Static images (avatar, etc.)
├── index.md              # Homepage
├── about.md              # About page
├── projects.md           # Projects index
├── contact.md            # Contact page
├── blog.md               # Blog index with pagination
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
description: "One-sentence summary"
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
tech: [React, TypeScript, Node.js]
github: "https://github.com/user/repo"
demo: "https://demo.url"
featured: true
---

Longer description...
```

Set `featured: true` to show on the homepage.

## Local Development

| Command | Purpose |
|---------|---------|
| `bundle exec jekyll serve` | Build + serve |
| `bundle exec jekyll serve --livereload` | Auto-refresh on changes |
| `bundle exec jekyll build` | Build to `_site/` only |
| `bundle exec jekyll doctor` | Check for config issues |
| `bundle exec jekyll compose --post "Title"` | Scaffold new post |

## Customization

### Styling

Edit `_sass/_base.scss` for colors, fonts, spacing:
```scss
$primary-color: #2c3e50;
$accent-color: #3498db;
$font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
```

### Dark Mode

Already included in `_sass/_layout.scss` — respects `prefers-color-scheme`.

### Navigation

Edit `_includes/header.html` to change menu items.

## Plugins Used

- `jekyll-feed` — RSS feed at `/feed.xml`
- `jekyll-sitemap` — Sitemap at `/sitemap.xml`
- `jekyll-seo-tag` — SEO meta tags
- `jekyll-paginate-v2` — Blog pagination

All are in the GitHub Pages whitelist — no extra config needed.

## License

MIT — Feel free to use this as a starting point for your own site.

## Credits

Based on the [GitHub Pages Portfolio Guide](https://github.com/kounelios13/github-pages-portfolio-guide) (CARM-9).