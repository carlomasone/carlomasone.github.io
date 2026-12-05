---
layout: page
permalink: /publications/
title: Publications
description: Browse my research papers by year.
---

{% capture grouped_publications %}{% bibliography %}{% endcapture %}

<div class="publications">
  <div class="publication-toolbar">
    <p class="publication-counts">
      <span><strong>{% bibliography_count %}</strong> publications</span>
      <span><strong>{% bibliography_count --query @*[award~=\S] %}</strong> awards and distinctions</span>
    </p>
    <div class="publication-filters" hidden>
      <div class="publication-filter-field">
        <label for="publication-type">Filter by type</label>
        <select id="publication-type">
          <option value="">All types</option>
        </select>
      </div>
      <div class="publication-filter-field">
        <label for="publication-distinction">Filter by distinction</label>
        <select id="publication-distinction">
          <option value="">All papers</option>
          <option value="awarded">Awarded papers</option>
        </select>
      </div>
    </div>
  </div>
  <p class="publication-filter-status sr-only" role="status"></p>
  {% include site-publication-years.liquid bibliography=grouped_publications %}
</div>

<script src="{{ '/assets/js/publication-filter.js' | relative_url | bust_file_cache }}" type="module"></script>
