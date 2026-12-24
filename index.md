---
layout: default
---
<div class="wrapper">
  <section class="hero">
    <h1>I build tools that keep working when the network doesn’t.</h1>
    <p class="lede">I’m Manos Kounelakis, a senior software engineer in Greece. Lately that has meant a PDF app that can’t go online, a browser extension that replays an API with no backend, and a modem that sends files as sound.</p>
  </section>

  {% include signal-player.html caption="“Hi, I’m Manos. This page can talk.” as sent by my acoustic modem. The diagonal is the chirp a receiver locks onto; the dashes are data, six tones at a time." %}

  <section class="home-section" aria-labelledby="home-projects">
    <h2 id="home-projects">Projects</h2>
    {% assign featured = site.projects | where: "featured", true | sort: "order" %}
    {% include project-list.html projects=featured %}
    <p class="more"><a href="{{ '/projects/' | relative_url }}">All projects</a></p>
  </section>

  <section class="home-section" aria-labelledby="home-writing">
    <h2 id="home-writing">Writing</h2>
    {% assign recent = site.posts | slice: 0, 5 %}
    {% include post-list.html posts=recent %}
    <p class="more"><a href="{{ '/blog/' | relative_url }}">All posts</a></p>
  </section>
</div>
