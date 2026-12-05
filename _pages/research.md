---
layout: page
title: Research
permalink: /research/
description: My research focuses on visual and spatial intelligence, continuous neural networks, and learning representations across modalities.
other_research:
  - id: machine-learning
    legacy_anchor: learning
    title: Other Machine Learning research
    description: Anomaly prediction, federated learning, Edge AI, and model interpretability.
    url: /research/other-machine-learning/
  - id: robotics
    legacy_anchor: past
    title: Robotics
    description: Shared UAV control, cooperative aerial transport, motion simulation, and robust control.
    url: /research/robotics/
---

<div class="cm-research-index">
  {% for direction in site.data.research_directions %}
    <section class="cm-research-feature" id="{{ direction.id }}" aria-labelledby="{{ direction.id }}-title">
      <div class="cm-feature-image">
        <img {% if direction.image_fit == 'contain' %}class="cm-research-image-contain"{% endif %} src="{{ direction.image | relative_url }}" width="{{ direction.image_width }}" height="{{ direction.image_height }}" loading="lazy" decoding="async" alt="{{ direction.image_alt | escape }}">
      </div>
      <div>
        <h2 id="{{ direction.id }}-title">{{ direction.title }}</h2>
        <p>{{ direction.description }}</p>
        {% if direction.detail_url %}
          <a class="cm-home-link" href="{{ direction.detail_url | relative_url }}" aria-label="Read more about {{ direction.title | escape }}">Read more</a>
        {% else %}
          {% assign projects = site.research | where: 'category', direction.category | sort: 'importance' %}
          {% if projects.size > 0 or direction.related_links %}
            <ul class="cm-project-links" aria-label="{{ direction.title }} related work">
              {% for project in projects %}
                <li><a href="{{ project.url | relative_url }}">{{ project.title }}</a></li>
              {% endfor %}
              {% for link in direction.related_links %}
                <li><a href="{{ link.url | relative_url }}">{{ link.title }}</a></li>
              {% endfor %}
            </ul>
          {% endif %}
        {% endif %}
      </div>
    </section>
  {% endfor %}
</div>

<section class="cm-section cm-research-other" aria-labelledby="other-research-title">
  <h2 id="other-research-title">Other research</h2>
  <ul class="cm-research-other-list">
    {% for group in page.other_research %}
      <li id="{{ group.id }}">
        <span id="{{ group.legacy_anchor }}" class="cm-legacy-anchor"></span>
        <h3>{{ group.title | escape }}</h3>
        <p>{{ group.description | escape }}</p>
        <a class="cm-home-link" href="{{ group.url | relative_url }}" aria-label="Read more about {{ group.title | escape }}">Read more</a>
      </li>
    {% endfor %}
  </ul>
</section>
