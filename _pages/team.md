---
layout: page
title: Team
permalink: /team/
description: Current collaborators, former doctoral researchers, and master’s theses I have supervised or co-supervised.
---

{% assign roster = site.data.team %}
<section aria-labelledby="current-collaborators">
  <h2 id="current-collaborators">Current Collaborators</h2>
  <section class="cm-team-subsection" aria-labelledby="phd-students">
    <h3 id="phd-students">PhD students</h3>
    {% include site-team.liquid people=roster.phd_students %}
  </section>
  <section class="cm-team-subsection" aria-labelledby="research-assistants">
    <h3 id="research-assistants">Research Assistants</h3>
    {% if roster.research_assistants.size > 0 %}
      {% include site-team.liquid people=roster.research_assistants %}
    {% endif %}
  </section>
</section>
<section class="cm-section" aria-labelledby="alumni">
  <h2 id="alumni">Alumni</h2>
  {% include site-team.liquid people=roster.alumni %}
</section>
<section class="cm-section" aria-labelledby="msc-theses">
  <h2 id="msc-theses">Theses</h2>
  <p>I have supervised or co-supervised more than 30 MSc theses at Politecnico di Torino.</p>
  <ul class="cm-team-theses" role="list">
    {% for student_name in roster.theses %}
      <li>{{ student_name | escape }}</li>
    {% endfor %}
  </ul>
</section>
