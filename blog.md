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