---
layout: post
title: "The Blog That Listed No Posts: Rebuilding This Site"
date: 2026-12-24 19:00:00 +0200
author: "Manos Kounelakis"
description: "This site had nine posts and a blog page that showed none of them. Two quiet configuration mistakes, and what the redesign changed."
project: portfolio-site
tags: [jekyll, github-pages, debugging, design]
---

The first version of this site had nine posts and a blog page that listed zero. The project pages had no styling at all. GitHub Pages reported a successful build anyway.

Neither problem produced an error, which is what makes them worth writing down.

## A plugin that wasn't there

The blog page looped over `paginator.posts`, an object supplied by the `jekyll-paginate-v2` plugin. The plugin was in the `Gemfile` and in `_config.yml`, and the site's own README said GitHub Pages supported it.

It doesn't. GitHub Pages builds with a [fixed list of plugins](https://pages.github.com/versions/), and that list has the older `jekyll-paginate`, not v2. Anything else is skipped without a warning.

So `paginator` didn't exist. In Liquid, looping over something that doesn't exist isn't an error. It's a loop that runs zero times. The page rendered its heading, an empty list and nothing else.

The fix was to delete things. A blog this size doesn't need pagination:

{% raw %}
```liquid
{% for post in site.posts %}
  <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
{% endfor %}
```
{% endraw %}

## A path that matched nothing

The configuration did set a layout for project pages:

```yaml
- scope:
    path: "projects"
    type: "projects"
  values:
    layout: "project"
```

The files live in `_projects`, with an underscore, so the path never matched. Without a layout, Jekyll publishes the bare content: no header, no stylesheet, not even a page title. An empty path fixes it, because the type already says which files are meant.

A third bug hid behind that one. Each project card had a "Website" link built from `project.url`. In Jekyll, that name is already taken by the page's own address, so every link led back to the page it described.

## Build it the way the host does

All of these would have been obvious with a local build that matched production. The `github-pages` gem pins the same versions GitHub uses, and `--safe` turns off everything it would refuse:

```bash
bundle exec jekyll build --safe
```

Then look at the pages. "The build passed" only tells you that the build passed.

## What the redesign changed

With the pages working, the question was what they should say. The old home page said "Software Engineer | Writer | Creator", which could be anyone.

Looking at the recent projects side by side, most of them share something: they do their work without a server. The PDF app has no internet permission. The API recorder stands in for a missing backend. The modem doesn't need a network at all. That became the headline.

The picture under it isn't decoration. It's the spectrogram of a real message encoded by the [acoustic modem](/projects/acoustic-modem/), and the button plays it. If you have the modem installed, you can decode it.

The rest follows the same idea:

- The font, the audio and the images come from this domain. There are no third-party requests and no analytics.
- Colours follow your system's light or dark setting.
- Everything works without JavaScript, including the player, which falls back to the browser's own controls.
- Each project page links to its write-up, and each write-up links back.

The [source is public](https://github.com/kounelios13/kounelios13.github.io), mistakes included.
