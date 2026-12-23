# GitHub Pages Personal Portfolio & Blog — Complete Setup Guide

## Overview

This guide walks you through setting up a **personal portfolio + blog** on **GitHub Pages** using **Markdown files** as your content source. We'll use **Jekyll** (GitHub Pages' native static site generator) with a clean, minimal theme that supports:

- Portfolio pages (About, Projects, Contact)
- Blog posts from Markdown files with front matter
- Automatic rendering, pagination, RSS, SEO
- Custom domain support
- Zero build step — push to `main`, site updates automatically

---

## 1. Prerequisites

| Requirement | Details |
|-------------|---------|
| GitHub account | Free tier is sufficient |
| Git installed | `git --version` |
| Ruby + Bundler (local preview) | `ruby --version` ≥ 2.7, `gem install bundler` |
| Code editor | VS Code recommended |
| Optional: Custom domain | Purchased from any registrar |

> **No Node.js, no CI/CD yaml, no Docker** — GitHub Pages builds Jekyll natively on push.

---

## 2. Repository Setup

### 2.1 Create the Repository

1. Go to GitHub → **New repository**
2. Name: `username.github.io` (replace `username` with your GitHub handle)
   - This special name makes your site live at `https://username.github.io`
3. Public, no README, no .gitignore, no license
4. Click **Create repository**

### 2.2 Clone Locally

```bash
git clone https://github.com/username/username.github.io.git
cd username.github.io
```

---

## 3. Jekyll Project Structure

Create this exact structure:

```
username.github.io/
├── _config.yml           # Site configuration
├── _layouts/             # Page templates
│   ├── default.html      # Base layout
│   ├── page.html         # Static pages (About, Contact)
│   └── post.html         # Blog post layout
├── _includes/            # Reusable snippets
│   ├── header.html
│   ├── footer.html
│   └── head.html
├── _posts/               # Blog posts (Markdown + front matter)
│   └── 2026-12-23-welcome-to-my-blog.md
├── _sass/                # SCSS partials
│   ├── _base.scss
│   ├── _layout.scss
│   └── _syntax-highlighting.scss
├── assets/
│   ├── css/
│   │   └── main.scss     # Main stylesheet (imports _sass)
│   └── js/
│       └── main.js       # Optional JS
├── images/               # Static images
├── index.md              # Homepage (portfolio landing)
├── about.md              # About page
├── projects.md           # Projects portfolio page
├── contact.md            # Contact page
├── blog.md               # Blog index (lists posts)
├── Gemfile               # Ruby dependencies
├── Gemfile.lock
└── .gitignore
```

---

## 4. Core Configuration Files

### 4.1 `_config.yml` — Site Settings

```yaml
# Site settings
title: "Your Name"
description: "Software Engineer | Writer | Creator"
url: "https://username.github.io"
baseurl: ""

# Author / SEO
author:
  name: "Your Name"
  email: "you@example.com"
  twitter: "yourtwitter"
  github: "username"
  linkedin: "yourlinkedin"
  avatar: "/images/avatar.jpg"

# Build settings
markdown: kramdown
highlighter: rouge
kramdown:
  input: GFM
  syntax_highlighter: rouge
  syntax_highlighter_opts:
    block:
      line_numbers: true

# Collections
collections:
  projects:
    output: true
    permalink: /projects/:title/

# Pagination
pagination:
  enabled: true
  per_page: 10
  permalink: /page/:num/
  title: ":title - Page :num"
  limit: 0
  sort_field: "date"
  sort_reverse: true

# Plugins (GitHub Pages whitelist)
plugins:
  - jekyll-feed
  - jekyll-sitemap
  - jekyll-seo-tag
  - jekyll-paginate-v2

# Exclude from build
exclude:
  - Gemfile
  - Gemfile.lock
  - README.md
  - .gitignore

# Defaults
defaults:
  - scope:
      path: ""
      type: "posts"
    values:
      layout: "post"
      author: "Your Name"
  - scope:
      path: ""
      type: "pages"
    values:
      layout: "page"
  - scope:
      path: "projects"
      type: "projects"
    values:
      layout: "project"
```

### 4.2 `Gemfile` — Dependencies

```ruby
source "https://rubygems.org"

gem "github-pages", group: :jekyll_plugins
gem "jekyll-paginate-v2"
gem "webrick"  # Required for Ruby 3+

group :development do
  gem "jekyll-compose"
end
```

Run `bundle install` to generate `Gemfile.lock`.

### 4.3 `.gitignore`

```
_site/
.sass-cache/
.jekyll-cache/
.jekyll-metadata
vendor/
Gemfile.lock
*.log
.DS_Store
```

---

## 5. Layouts & Includes

### 5.1 `_layouts/default.html` — Base Template

```html
<!DOCTYPE html>
<html lang="en">
  {% include head.html %}
  <body>
    {% include header.html %}
    <main class="main-content" role="main">
      {{ content }}
    </main>
    {% include footer.html %}
  </body>
</html>
```

### 5.2 `_layouts/page.html` — Static Pages

```html
---
layout: default
---
<article class="page">
  <header class="page-header">
    <h1 class="page-title">{{ page.title }}</h1>
    {% if page.subtitle %}
      <p class="page-subtitle">{{ page.subtitle }}</p>
    {% endif %}
  </header>
  <div class="page-content">
    {{ content }}
  </div>
</article>
```

### 5.3 `_layouts/post.html` — Blog Posts

```html
---
layout: default
---
<article class="post">
  <header class="post-header">
    <h1 class="post-title">{{ page.title }}</h1>
    <div class="post-meta">
      <time datetime="{{ page.date | date_to_xmlschema }}">
        {{ page.date | date: "%B %d, %Y" }}
      </time>
      {% if page.author %}
        <span class="post-author"> by {{ page.author }}</span>
      {% endif %}
      {% if page.tags %}
        <div class="post-tags">
          {% for tag in page.tags %}
            <span class="tag">{{ tag }}</span>
          {% endfor %}
        </div>
      {% endif %}
    </div>
  </header>
  <div class="post-content">
    {{ content }}
  </div>
  {% if page.previous or page.next %}
    <nav class="post-navigation">
      {% if page.previous %}
        <a href="{{ page.previous.url }}" class="prev-post">
          ← {{ page.previous.title }}
        </a>
      {% endif %}
      {% if page.next %}
        <a href="{{ page.next.url }}" class="next-post">
          {{ page.next.title }} →
        </a>
      {% endif %}
    </nav>
  {% endif %}
</article>
```

### 5.4 `_includes/head.html`

```html
<head>
  <meta charset="utf-8">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="{{ page.description | default: site.description }}">
  <meta name="author" content="{{ site.author.name }}">

  <!-- Open Graph -->
  <meta property="og:title" content="{{ page.title | default: site.title }}">
  <meta property="og:description" content="{{ page.description | default: site.description }}">
  <meta property="og:type" content="{% if page.layout == 'post' %}article{% else %}website{% endif %}">
  <meta property="og:url" content="{{ site.url }}{{ page.url | relative_url }}">
  {% if page.image %}<meta property="og:image" content="{{ site.url }}{{ page.image | relative_url }}">{% endif %}

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@{{ site.author.twitter }}">
  <meta name="twitter:creator" content="@{{ site.author.twitter }}">

  <title>{% if page.title %}{{ page.title }} | {% endif %}{{ site.title }}</title>

  <link rel="stylesheet" href="{{ '/assets/css/main.css' | relative_url }}">
  <link rel="alternate" type="application/rss+xml" title="{{ site.title }}" href="{{ '/feed.xml' | relative_url }}">
  <link rel="canonical" href="{{ site.url }}{{ page.url | relative_url }}">

  {% seo %}
</head>
```

### 5.5 `_includes/header.html`

```html
<header class="site-header">
  <div class="wrapper">
    <a class="site-title" href="{{ '/' | relative_url }}">{{ site.title }}</a>
    <nav class="site-nav">
      <input type="checkbox" id="nav-trigger" class="nav-trigger">
      <label for="nav-trigger" class="nav-icon">
        <svg viewBox="0 0 18 15"><path d="M18,1.484c0,0.82-0.665,1.484-1.484,1.484H1.484C0.665,2.969,0,2.304,0,1.484l0,0C0,0.665,0.665,0,1.484,0h15.031C17.335,0,18,0.665,18,1.484L18,1.484z M18,7.516C18,8.335,17.335,9,16.516,9H1.484C0.665,9,0,8.335,0,7.516l0,0c0-0.82,0.665-1.484,1.484-1.484h15.031C17.335,6.031,18,6.696,18,7.516L18,7.516z M18,13.516C18,14.335,17.335,15,16.516,15H1.484C0.665,15,0,14.335,0,13.516l0,0c0-0.82,0.665-1.484,1.484-1.484h15.031C17.335,12.031,18,12.696,18,13.516L18,13.516z"/></svg>
      </label>
      <div class="nav-menu">
        <ul>
          <li><a href="{{ '/' | relative_url }}">Home</a></li>
          <li><a href="{{ '/about/' | relative_url }}">About</a></li>
          <li><a href="{{ '/projects/' | relative_url }}">Projects</a></li>
          <li><a href="{{ '/blog/' | relative_url }}">Blog</a></li>
          <li><a href="{{ '/contact/' | relative_url }}">Contact</a></li>
        </ul>
      </div>
    </nav>
  </div>
</header>
```

### 5.6 `_includes/footer.html`

```html
<footer class="site-footer">
  <div class="wrapper">
    <div class="footer-content">
      <p>&copy; {{ site.time | date: "%Y" }} {{ site.author.name }}</p>
      <div class="social-links">
        {% if site.author.github %}
          <a href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener">
            <svg class="icon"><use xlink:href="#github"></use></svg>
          </a>
        {% endif %}
        {% if site.author.twitter %}
          <a href="https://twitter.com/{{ site.author.twitter }}" target="_blank" rel="noopener">
            <svg class="icon"><use xlink:href="#twitter"></use></svg>
          </a>
        {% endif %}
        {% if site.author.linkedin %}
          <a href="https://linkedin.com/in/{{ site.author.linkedin }}" target="_blank" rel="noopener">
            <svg class="icon"><use xlink:href="#linkedin"></use></svg>
          </a>
        {% endif %}
        <a href="{{ '/feed.xml' | relative_url }}"><svg class="icon"><use xlink:href="#rss"></use></svg></a>
      </div>
    </div>
  </div>
</footer>
```

---

## 6. Styling (SCSS)

### 6.1 `assets/css/main.scss`

```scss
---
# Front matter tells Jekyll to process this file
---
@import "base";
@import "layout";
@import "syntax-highlighting";
```

### 6.2 `_sass/_base.scss`

```scss
// Variables
$primary-color: #2c3e50;
$accent-color: #3498db;
$text-color: #333;
$text-light: #666;
$bg-color: #fff;
$border-color: #e1e4e8;
$font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
$code-font: "SF Mono", "Fira Code", "Fira Mono", Menlo, Consolas, monospace;
$max-width: 800px;
$spacing-unit: 1.5rem;

// Reset & Base
*, *::before, *::after { box-sizing: border-box; }
html { font-size: 16px; scroll-behavior: smooth; }
body {
  font-family: $font-family;
  color: $text-color;
  background: $bg-color;
  line-height: 1.7;
  margin: 0;
  -webkit-font-smoothing: antialiased;
}
img { max-width: 100%; height: auto; display: block; }
a { color: $accent-color; text-decoration: none; &:hover { text-decoration: underline; } }

// Typography
h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  line-height: 1.3;
  margin-top: 2rem;
  margin-bottom: 1rem;
  color: $primary-color;
}
h1 { font-size: 2.5rem; }
h2 { font-size: 2rem; border-bottom: 1px solid $border-color; padding-bottom: 0.5rem; }
h3 { font-size: 1.5rem; }
p { margin-bottom: 1rem; }
code, pre { font-family: $code-font; font-size: 0.9em; }
code { background: #f6f8fa; padding: 0.2em 0.4em; border-radius: 3px; }
pre { background: #f6f8fa; padding: 1rem; overflow: auto; border-radius: 6px; code { background: none; padding: 0; } }
blockquote { border-left: 4px solid $accent-color; padding-left: 1rem; margin: 1.5rem 0; color: $text-light; font-style: italic; }
hr { border: none; border-top: 1px solid $border-color; margin: 3rem 0; }
table { width: 100%; border-collapse: collapse; margin: 1.5rem 0; th, td { border: 1px solid $border-color; padding: 0.75rem; text-align: left; } th { background: #f6f8fa; } }
```

### 6.3 `_sass/_layout.scss`

```scss
.wrapper { max-width: $max-width; margin: 0 auto; padding: 0 $spacing-unit; }

// Header
.site-header {
  border-bottom: 1px solid $border-color;
  padding: 1rem 0;
  position: sticky; top: 0; background: $bg-color; z-index: 100;
  .wrapper { display: flex; justify-content: space-between; align-items: center; }
  .site-title { font-weight: 700; font-size: 1.25rem; color: $primary-color; }
  .nav-menu ul { display: flex; list-style: none; gap: 2rem; margin: 0; padding: 0; }
  .nav-menu a { color: $text-color; font-weight: 500; &:hover { color: $accent-color; } }
  .nav-trigger { display: none; }
  @media (max-width: 600px) {
    .nav-trigger { display: block; }
    .nav-menu { position: absolute; top: 100%; left: 0; right: 0; background: $bg-color; border-bottom: 1px solid $border-color; padding: 1rem; display: none; }
    .nav-menu ul { flex-direction: column; gap: 1rem; }
    .nav-trigger:checked ~ .nav-menu { display: block; }
  }
}

// Main Content
.main-content { padding: 3rem 0; }

// Homepage Hero
.hero { text-align: center; padding: 4rem 0; }
.hero h1 { font-size: 3rem; margin-bottom: 1rem; }
.hero .tagline { font-size: 1.25rem; color: $text-light; max-width: 600px; margin: 0 auto 2rem; }
.hero .cta { display: inline-block; background: $accent-color; color: white; padding: 0.75rem 1.5rem; border-radius: 4px; font-weight: 600; &:hover { background: darken($accent-color, 10%); text-decoration: none; } }

// Post List
.post-list { list-style: none; padding: 0; }
.post-list-item { padding: 2rem 0; border-bottom: 1px solid $border-color; &:last-child { border-bottom: none; } }
.post-list-date { font-size: 0.875rem; color: $text-light; margin-bottom: 0.25rem; }
.post-list-title { margin: 0 0 0.5rem; font-size: 1.5rem; a:hover { text-decoration: none; } }
.post-list-excerpt { color: $text-light; margin: 0; }

// Post Meta
.post-meta { font-size: 0.875rem; color: $text-light; margin-bottom: 1.5rem; }
.post-tags { margin-top: 0.5rem; .tag { display: inline-block; background: #e1e4e8; padding: 0.125rem 0.5rem; border-radius: 3px; font-size: 0.75rem; margin-right: 0.5rem; } }

// Pagination
.pagination { display: flex; justify-content: center; gap: 0.5rem; margin: 3rem 0; }
.pagination a, .pagination span { padding: 0.5rem 1rem; border: 1px solid $border-color; border-radius: 4px; }
.pagination .current { background: $primary-color; color: white; border-color: $primary-color; }

// Projects Grid
.projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 2rem; }
.project-card { border: 1px solid $border-color; border-radius: 8px; padding: 1.5rem; transition: transform 0.2s, box-shadow 0.2s; &:hover { transform: translateY(-4px); box-shadow: 0 8px 24px rgba(0,0,0,0.1); } }
.project-card h3 { margin-top: 0; }
.project-card .tech-stack { font-size: 0.875rem; color: $text-light; margin: 0.5rem 0; }
.project-card .links a { margin-right: 1rem; font-size: 0.875rem; }

// Footer
.site-footer { border-top: 1px solid $border-color; padding: 2rem 0; margin-top: 4rem; }
.footer-content { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
.social-links { display: flex; gap: 1rem; }
.social-links a { color: $text-light; &:hover { color: $accent-color; } }
.icon { width: 20px; height: 20px; }
```

### 6.4 `_sass/_syntax-highlighting.scss`

```scss
// Rouge syntax highlighting theme (GitHub-like)
.highlight { background: #f6f8fa; border-radius: 6px; padding: 1rem; overflow: auto; }
.highlight .c { color: #6a737d; } // Comment
.highlight .err { color: #cb2431; } // Error
.highlight .k { color: #d73a49; } // Keyword
.highlight .o { color: #d73a49; } // Operator
.highlight .cm { color: #6a737d; } // Comment.Multiline
.highlight .cp { color: #6a737d; } // Comment.Preproc
.highlight .c1 { color: #6a737d; } // Comment.Single
.highlight .cs { color: #6a737d; font-weight: bold; } // Comment.Special
.highlight .gd { color: #cb2431; } // Generic.Deleted
.highlight .ge { font-style: italic; } // Generic.Emph
.highlight .gr { color: #cb2431; } // Generic.Error
.highlight .gh { color: #24292e; font-weight: bold; } // Generic.Heading
.highlight .gi { color: #22863a; } // Generic.Inserted
.highlight .go { color: #24292e; } // Generic.Output
.highlight .gp { color: #24292e; } // Generic.Prompt
.highlight .gs { font-weight: bold; } // Generic.Strong
.highlight .gu { color: #6a737d; font-weight: bold; } // Generic.Subheading
.highlight .gt { color: #cb2431; font-weight: bold; } // Generic.Traceback
.highlight .kc { color: #d73a49; } // Keyword.Constant
.highlight .kd { color: #d73a49; } // Keyword.Declaration
.highlight .kn { color: #d73a49; } // Keyword.Namespace
.highlight .kp { color: #d73a49; } // Keyword.Pseudo
.highlight .kr { color: #d73a49; } // Keyword.Reserved
.highlight .kt { color: #d73a49; } // Keyword.Type
.highlight .m { color: #005cc5; } // Literal.Number
.highlight .s { color: #032f62; } // Literal.String
.highlight .na { color: #005cc5; } // Name.Attribute
.highlight .nb { color: #005cc5; } // Name.Builtin
.highlight .nc { color: #6f42c1; } // Name.Class
.highlight .no { color: #005cc5; } // Name.Constant
.highlight .nd { color: #d73a49; } // Name.Decorator
.highlight .ni { color: #24292e; } // Name.Entity
.highlight .ne { color: #cb2431; font-weight: bold; } // Name.Exception
.highlight .nf { color: #6f42c1; } // Name.Function
.highlight .nl { color: #24292e; } // Name.Label
.highlight .nn { color: #24292e; } // Name.Namespace
.highlight .nx { color: #24292e; } // Name.Other
.highlight .py { color: #24292e; } // Name.Property
.highlight .nt { color: #22863a; } // Name.Tag
.highlight .nv { color: #005cc5; } // Name.Variable
.highlight .ow { color: #d73a49; } // Operator.Word
.highlight .w { color: #24292e; } // Text.Whitespace
.highlight .mb { color: #005cc5; } // Literal.Number.Bin
.highlight .mf { color: #005cc5; } // Literal.Number.Float
.highlight .mh { color: #005cc5; } // Literal.Number.Hex
.highlight .mi { color: #005cc5; } // Literal.Number.Integer
.highlight .mo { color: #005cc5; } // Literal.Number.Oct
.highlight .sa { color: #032f62; } // Literal.String.Affix
.highlight .sb { color: #032f62; } // Literal.String.Backtick
.highlight .sc { color: #032f62; } // Literal.String.Char
.highlight .dl { color: #032f62; } // Literal.String.Delimiter
.highlight .sd { color: #032f62; } // Literal.String.Doc
.highlight .s2 { color: #032f62; } // Literal.String.Double
.highlight .se { color: #22863a; } // Literal.String.Escape
.highlight .sh { color: #032f62; } // Literal.String.Heredoc
.highlight .si { color: #22863a; } // Literal.String.Interpol
.highlight .sx { color: #032f62; } // Literal.String.Other
.highlight .sr { color: #22863a; } // Literal.String.Regex
.highlight .s1 { color: #032f62; } // Literal.String.Single
.highlight .ss { color: #032f62; } // Literal.String.Symbol
.highlight .bp { color: #005cc5; } // Name.Builtin.Pseudo
.highlight .vc { color: #005cc5; } // Name.Variable.Class
.highlight .vg { color: #005cc5; } // Name.Variable.Global
.highlight .vi { color: #005cc5; } // Name.Variable.Instance
.highlight .il { color: #005cc5; } // Literal.Number.Integer.Long
```

---

## 7. Content Pages

### 7.1 `index.md` — Portfolio Homepage

```markdown
---
layout: default
title: "Your Name"
description: "Software Engineer | Writer | Creator"
---

<div class="hero">
  <h1>Hi, I'm {{ site.author.name }}</h1>
  <p class="tagline">{{ site.description }}</p>
  <a href="{{ '/projects/' | relative_url }}" class="cta">View My Work</a>
</div>

<div class="wrapper">
  <section class="recent-posts">
    <h2>Latest Writing</h2>
    {% if site.posts.size > 0 %}
      <ul class="post-list">
        {% for post in site.posts limit:3 %}
          <li class="post-list-item">
            <time class="post-list-date" datetime="{{ post.date | date_to_xmlschema }}">
              {{ post.date | date: "%B %d, %Y" }}
            </time>
            <h3 class="post-list-title">
              <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
            </h3>
            {% if post.excerpt %}
              <p class="post-list-excerpt">{{ post.excerpt | strip_html | truncatewords: 30 }}</p>
            {% endif %}
          </li>
        {% endfor %}
      </ul>
      <p style="text-align: center;"><a href="{{ '/blog/' | relative_url }}">View all posts →</a></p>
    {% else %}
      <p>No posts yet. Check back soon!</p>
    {% endif %}
  </section>

  <section class="featured-projects">
    <h2>Featured Projects</h2>
    {% assign featured = site.projects | where: "featured", true | slice: 0, 3 %}
    {% if featured.size > 0 %}
      <div class="projects-grid">
        {% for project in featured %}
          <article class="project-card">
            <h3>{{ project.title }}</h3>
            <p>{{ project.description }}</p>
            {% if project.tech %}
              <p class="tech-stack">{{ project.tech | join: ", " }}</p>
            {% endif %}
            <div class="links">
              {% if project.github %}
                <a href="{{ project.github }}" target="_blank" rel="noopener">Code</a>
              {% endif %}
              {% if project.demo %}
                <a href="{{ project.demo }}" target="_blank" rel="noopener">Demo</a>
              {% endif %}
            </div>
          </article>
        {% endfor %}
      </div>
    {% else %}
      <p>Add projects to <code>_projects/</code> with <code>featured: true</code> to show them here.</p>
    {% endif %}
  </section>
</div>
```

### 7.2 `about.md`

```markdown
---
layout: page
title: "About"
subtitle: "Get to know me"
permalink: /about/
---

## About Me

Write your bio here. Markdown supported.

### Background

- **Current Role:** Your Title at Company
- **Location:** City, Country
- **Focus:** Web development, open source, technical writing

### Skills

**Languages:** JavaScript, TypeScript, Python, Go, Rust
**Frameworks:** React, Next.js, Node.js, Django
**Tools:** Git, Docker, Kubernetes, AWS, CI/CD

### Values

- Clean, maintainable code
- Open source contribution
- Continuous learning
- Developer experience

---

*Last updated: {{ site.time | date: "%B %Y" }}*
```

### 7.3 `projects.md` — Portfolio Projects Index

```markdown
---
layout: page
title: "Projects"
subtitle: "Things I've built"
permalink: /projects/
---

<div class="projects-grid">
  {% for project in site.projects %}
    <article class="project-card">
      <h3>{{ project.title }}</h3>
      <p>{{ project.description }}</p>
      {% if project.tech %}
        <p class="tech-stack">{{ project.tech | join: ", " }}</p>
      {% endif %}
      <div class="links">
        {% if project.github %}
          <a href="{{ project.github }}" target="_blank" rel="noopener">Code</a>
        {% endif %}
        {% if project.demo %}
          <a href="{{ project.demo }}" target="_blank" rel="noopener">Live Demo</a>
        {% endif %}
        {% if project.url %}
          <a href="{{ project.url }}" target="_blank" rel="noopener">Website</a>
        {% endif %}
      </div>
    </article>
  {% endfor %}
</div>

{% if site.projects.size == 0 %}
  <p style="text-align: center; color: #666;">No projects yet. Create markdown files in <code>_projects/</code> to add them.</p>
{% endif %}
```

### 7.4 `contact.md`

```markdown
---
layout: page
title: "Contact"
subtitle: "Let's talk"
permalink: /contact/
---

## Get In Touch

I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.

### Email

**{{ site.author.email }}** — Best for project inquiries and collaborations.

### Social

- **GitHub:** [@{{ site.author.github }}](https://github.com/{{ site.author.github }})
- **Twitter:** [@{{ site.author.twitter }}](https://twitter.com/{{ site.author.twitter }})
- **LinkedIn:** [{{ site.author.linkedin }}](https://linkedin.com/in/{{ site.author.linkedin }})

### Availability

{% if site.author.available %}
🟢 **Open for freelance/consulting work**
{% else %}
🔴 **Currently at capacity**
{% endif %}

---

*I try to respond within 48 hours. If you don't hear back, feel free to follow up!*
```

### 7.5 `blog.md` — Blog Index with Pagination

```markdown
---
layout: default
title: "Blog"
subtitle: "Thoughts on code, design, and life"
permalink: /blog/
pagination:
  enabled: true
  collection: posts
  per_page: 10
  permalink: /blog/page/:num/
  title: "Blog - Page :num"
---

<div class="wrapper">
  <header class="page-header">
    <h1 class="page-title">{{ page.title }}</h1>
    <p class="page-subtitle">{{ page.subtitle }}</p>
  </header>

  <ul class="post-list">
    {% for post in paginator.posts %}
      <li class="post-list-item">
        <time class="post-list-date" datetime="{{ post.date | date_to_xmlschema }}">
          {{ post.date | date: "%B %d, %Y" }}
        </time>
        <h3 class="post-list-title">
          <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
        </h3>
        {% if post.excerpt %}
          <p class="post-list-excerpt">{{ post.excerpt | strip_html | truncatewords: 40 }}</p>
        {% endif %}
        {% if post.tags %}
          <div class="post-tags">
            {% for tag in post.tags %}
              <span class="tag">{{ tag }}</span>
            {% endfor %}
          </div>
        {% endif %}
      </li>
    {% endfor %}
  </ul>

  {% if paginator.total_pages > 1 %}
    <nav class="pagination" aria-label="Pagination">
      {% if paginator.previous_page %}
        <a href="{{ paginator.previous_page_path | relative_url }}" class="prev">← Newer</a>
      {% else %}
        <span class="prev disabled">← Newer</span>
      {% endif %}

      {% for page_num in (1..paginator.total_pages) %}
        {% if page_num == paginator.page %}
          <span class="current">{{ page_num }}</span>
        {% elsif page_num == 1 %}
          <a href="{{ '/blog/' | relative_url }}">{{ page_num }}</a>
        {% else %}
          <a href="{{ site.baseurl }}/blog/page/{{ page_num }}/">{{ page_num }}</a>
        {% endif %}
      {% endfor %}

      {% if paginator.next_page %}
        <a href="{{ paginator.next_page_path | relative_url }}" class="next">Older →</a>
      {% else %}
        <span class="next disabled">Older →</span>
      {% endif %}
    </nav>
  {% endif %}
</div>
```

---

## 8. Creating Content

### 8.1 Blog Posts → `_posts/`

**Naming convention:** `YYYY-MM-DD-title-slug.md`

**Example:** `_posts/2026-12-23-building-a-cli-tool.md`

```markdown
---
layout: post
title: "Building a CLI Tool in Go"
date: 2026-12-23 10:00:00 -0500
author: "Your Name"
description: "A deep dive into building command-line interfaces with Go's standard library and Cobra."
tags: [go, cli, tutorial, open-source]
image: /images/cli-tool-cover.jpg
---

## Introduction

Writing CLI tools in Go is a joy. The standard library gives you `flag`, but for anything serious you'll want **Cobra**.

## Getting Started

```go
package main

import (
    "fmt"
    "github.com/spf13/cobra"
)

func main() {
    var rootCmd = &cobra.Command{
        Use:   "mytool",
        Short: "A brief description",
        Run: func(cmd *cobra.Command, args []string) {
            fmt.Println("Hello from mytool!")
        },
    }
    rootCmd.Execute()
}
```

## Adding Subcommands

```go
var versionCmd = &cobra.Command{
    Use:   "version",
    Short: "Print version",
    Run: func(cmd *cobra.Command, args []string) {
        fmt.Println("v1.0.0")
    },
}

func init() {
    rootCmd.AddCommand(versionCmd)
}
```

## Conclusion

Cobra handles flags, help text, and subcommand routing automatically. Your users get a professional CLI experience with minimal code.

---

*Enjoyed this post? [Subscribe to the RSS feed](/feed.xml) or [follow me on Twitter](https://twitter.com/{{ site.author.twitter }}).*
```

### 8.2 Project Pages → `_projects/`

Create a `_projects` folder (collection) and add markdown files:

**Example:** `_projects/portfolio-site.md`

```markdown
---
title: "Portfolio Site"
description: "A fast, accessible personal site built with Jekyll and GitHub Pages."
tech: [Jekyll, SCSS, GitHub Actions]
github: "https://github.com/username/username.github.io"
demo: "https://username.github.io"
featured: true
---

This site demonstrates a complete portfolio + blog setup using Jekyll on GitHub Pages.
Features include: dark mode, syntax highlighting, RSS feed, SEO tags, and pagination.
```

---

## 9. Local Development

### 9.1 Install Dependencies

```bash
bundle install
```

### 9.2 Run Dev Server

```bash
bundle exec jekyll serve --livereload
```

Visit `http://localhost:4000`

### 9.3 Common Commands

| Command | Purpose |
|---------|---------|
| `bundle exec jekyll serve` | Build + serve locally |
| `bundle exec jekyll serve --livereload` | Auto-refresh on changes |
| `bundle exec jekyll build` | Build to `_site/` only |
| `bundle exec jekyll doctor` | Check for config issues |
| `bundle exec jekyll compose --post "New Post Title"` | Scaffold new post (jekyll-compose) |

---

## 10. Deploy to GitHub Pages

### 10.1 Push to Main

```bash
git add .
git commit -m "Initial portfolio + blog setup"
git push origin main
```

### 10.2 Enable GitHub Pages

1. Go to repo **Settings** → **Pages**
2. **Source:** Deploy from a branch
3. **Branch:** `main` / `(root)`
4. Click **Save**
5. Wait 1-2 minutes → your site is live at `https://username.github.io`

> **No GitHub Actions workflow needed** — GitHub Pages detects Jekyll automatically and builds on every push to `main`.

### 10.3 Custom Domain (Optional)

1. In repo Settings → Pages → **Custom domain**, enter `yourdomain.com`
2. At your DNS provider, add:
   - `A` records for `@` pointing to GitHub Pages IPs:
     ```
     185.199.108.153
     185.199.109.153
     185.199.110.153
     185.199.111.153
     ```
   - `CNAME` for `www` pointing to `username.github.io`
3. Check **Enforce HTTPS** (may take 24h to provision cert)

---

## 11. Advanced Features

### 11.1 RSS Feed (Auto-generated)

`jekyll-feed` plugin creates `/feed.xml` automatically. Link it in footer.

### 11.2 Sitemap (Auto-generated)

`jekyll-sitemap` creates `/sitemap.xml` for search engines.

### 11.3 SEO Tags (Auto-generated)

`jekyll-seo-tag` adds Open Graph, Twitter Cards, JSON-LD structured data.

### 11.4 Search (Client-side)

Add [Pagefind](https://pagefind.app/) or [Algolia DocSearch] for full-text search without backend.

### 11.5 Analytics

Add to `_includes/head.html`:

```html
<!-- Plausible (privacy-friendly) -->
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>

<!-- Or Google Analytics -->
<!-- <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script> -->
```

### 11.6 Dark Mode

Add to `main.scss`:

```scss
@media (prefers-color-scheme: dark) {
  :root {
    --text-color: #e1e4e8;
    --bg-color: #0d1117;
    --border-color: #30363d;
    --code-bg: #161b22;
  }
  body { color: var(--text-color); background: var(--bg-color); }
  code { background: var(--code-bg); }
  pre { background: var(--code-bg); }
  .project-card { background: #161b22; border-color: var(--border-color); }
}
```

---

## 12. Content Workflow

### 12.1 New Blog Post

```bash
# Option 1: Manual
touch _posts/2026-12-24-my-new-post.md

# Option 2: Jekyll Compose (if installed)
bundle exec jekyll compose --post "My New Post Title"
```

Edit the file, add front matter, write content in Markdown.

### 12.2 New Project

```bash
touch _projects/my-new-project.md
```

Add front matter with `featured: true` to show on homepage.

### 12.3 Preview Locally

```bash
bundle exec jekyll serve --livereload
```

### 12.4 Deploy

```bash
git add .
git commit -m "Add: new post about X"
git push origin main
```

**That's it.** GitHub Pages builds and deploys automatically.

---

## 13. Troubleshooting

| Issue | Fix |
|-------|-----|
| Site not updating | Check Actions tab for build errors; ensure push was to `main` |
| CSS not loading | Verify `baseurl: ""` in `_config.yml`; check `main.css` path |
| Posts not showing | Filename must match `YYYY-MM-DD-title.md`; date must be past |
| Pagination broken | Use `jekyll-paginate-v2` config exactly as shown; `blog.md` needs `pagination:` front matter |
| Local server fails | `bundle exec jekyll doctor`; ensure Ruby ≥ 2.7; delete `Gemfile.lock` and re-run `bundle install` |
| Custom domain 404 | DNS propagation (up to 24h); verify A records + CNAME; check "Enforce HTTPS" |

---

## 14. File Checklist

Before first deploy, verify you have:

- [ ] `_config.yml` with your info
- [ ] `Gemfile` + `Gemfile.lock` (run `bundle install`)
- [ ] `_layouts/default.html`, `page.html`, `post.html`
- [ ] `_includes/head.html`, `header.html`, `footer.html`
- [ ] `assets/css/main.scss` + `_sass/*.scss`
- [ ] `index.md`, `about.md`, `projects.md`, `contact.md`, `blog.md`
- [ ] At least one post in `_posts/`
- [ ] At least one project in `_projects/`
- [ ] `.gitignore` excludes `_site/`, `.jekyll-cache/`, `vendor/`
- [ ] `images/avatar.jpg` (or update config)

---

## 15. Resources

- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [Jekyll Documentation](https://jekyllrb.com/docs/)
- [Jekyll Themes](https://jekyllthemes.io/) — if you want a pre-built theme
- [Rouge Highlighter](https://rouge.jneen.net/) — syntax themes
- [Shields.io](https://shields.io/) — badges for README/projects

---

## 16. Quick Reference: Front Matter Cheatsheet

### Post (`_posts/YYYY-MM-DD-title.md`)

```yaml
---
layout: post
title: "Post Title"
date: 2026-12-23 10:00:00 -0500
author: "Your Name"
description: "One-sentence summary for SEO/social"
tags: [tag1, tag2, tag3]
image: /images/cover.jpg
---
```

### Project (`_projects/project-slug.md`)

```yaml
---
title: "Project Name"
description: "Short description for cards"
tech: [React, TypeScript, Node.js]
github: "https://github.com/user/repo"
demo: "https://demo.url"
url: "https://project-site.com"
featured: true
---
```

### Page (`about.md`, `contact.md`, etc.)

```yaml
---
layout: page
title: "Page Title"
subtitle: "Optional subtitle"
permalink: /custom-url/
---
```

---

**Happy publishing!** 🎉

Your portfolio + blog is now a git repo. Write in Markdown, push to GitHub, and your site updates automatically — no build pipelines, no servers, no costs.