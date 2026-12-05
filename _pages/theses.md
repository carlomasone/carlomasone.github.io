---
layout: page
title: Theses
permalink: /theses/
description: Master thesis available.
nav_section: /team/
nav: false
---

The list may not be updated swiftly, so please contact me for questions and to see if there are other opportunities.

{% assign active_theses = site.theses | where: 'category', 'active' | sort: 'importance' %}
{% if active_theses.size > 0 %}
  <div class="projects">
    <h2 class="category" id="active">active</h2>
    <div class="row row-cols-1 row-cols-md-3">
      {% for project in active_theses %}
        {% include projects.liquid %}
      {% endfor %}
    </div>
  </div>
{% endif %}
