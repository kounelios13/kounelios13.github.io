---
layout: post
title: "Getting Started with Jekyll on GitHub Pages"
date: 2026-12-24 14:30:00 +0200
author: "Manos Kounelakis"
description: "A step-by-step guide to setting up a Jekyll site on GitHub Pages from scratch."
project: github-pages-guide
excerpt_separator: "<!--more-->"
tags: [jekyll, github-pages, tutorial, static-sites]
---
{% raw %}
## Why Jekyll?

Jekyll is a static site generator that's perfect for blogs and documentation sites. Combined with GitHub Pages, you get free hosting with automatic builds on every push.

## Quick Start

### 1. Create the Repository

Name it `username.github.io` (replace with your GitHub username).

### 2. Add a Gemfile

```ruby
source "https://rubygems.org"
gem "github-pages", group: :jekyll_plugins
gem "webrick"
```

### 3. Create `_config.yml`

```yaml
title: "My Blog"
description: "Thoughts on code and life"
url: "https://username.github.io"
baseurl: ""
markdown: kramdown
plugins:
  - jekyll-feed
  - jekyll-sitemap
  - jekyll-seo-tag
```

### 4. Add Layouts

Create `_layouts/default.html`:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>{{ page.title | default: site.title }}</title>
    <link rel="stylesheet" href="/assets/css/main.css">
  </head>
  <body>
    {{ content }}
  </body>
</html>
```

### 5. Create Your First Post

Create `_posts/2026-12-24-first-post.md`:

```markdown
---
layout: default
title: "My First Post"
date: 2026-12-24
---

Hello world! This is my first post.
```

### 6. Push and Enable

```bash
git add .
git commit -m "Initial Jekyll setup"
git push origin main
```

Then enable GitHub Pages in Settings → Pages → Deploy from branch `main`.

## Next Steps

- Add a theme or custom CSS
- Set up pagination for your blog index
- Add an RSS feed with `jekyll-feed`
- Configure a custom domain

---

*Happy blogging!* 🎉
{% endraw %}
