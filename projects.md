---
layout: default
title: "Projects"
description: "Apps, extensions, libraries and one upstream contribution. Each page links to the source and a longer write-up."
permalink: /projects/
---
<div class="wrapper">
  <header class="page-header">
    <h1>{{ page.title }}</h1>
    <p class="lede">{{ page.description | smartify }}</p>
  </header>
  {% assign all = site.projects | sort: "order" %}
  {% include project-list.html projects=all heading="h2" %}
</div>
