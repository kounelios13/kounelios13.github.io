---
layout: default
title: "Writing"
description: "Write-ups of the projects I build: how they work, what broke, and what I'd still change."
permalink: /blog/
---
<div class="wrapper">
  <header class="page-header">
    <h1>{{ page.title }}</h1>
    <p class="lede">{{ page.description | smartify }}</p>
  </header>
  {% include post-list.html posts=site.posts heading="h2" %}
</div>
