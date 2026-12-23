---
layout: default
title: "Manos Kounelakis"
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