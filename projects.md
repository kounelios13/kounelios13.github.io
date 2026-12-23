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