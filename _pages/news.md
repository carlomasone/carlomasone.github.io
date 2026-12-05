---
layout: page
title: News
description: Research announcements and academic updates.
permalink: /news/
---

{% assign news_items = site.news | sort: 'date' | reverse %}
{% if news_items.size > 0 %}
  <ol class="cm-news-archive" role="list">
    {% for item in news_items %}
      <li>
        <article class="cm-news-archive-entry" id="{{ item.url | slugify }}">
          <time datetime="{{ item.date | date_to_xmlschema }}">{{ item.date | date: '%b %-d, %Y' }}</time>
          <h2 class="cm-news-title">{{ item.title | escape }}</h2>
          {% include site-news-details.liquid item=item %}
        </article>
      </li>
    {% endfor %}
  </ol>
{% endif %}
