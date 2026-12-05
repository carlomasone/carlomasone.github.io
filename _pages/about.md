---
layout: page
title: About Me
permalink: /about/
description: Biography, academic experience, and education.
---

<section id="introduction" class="cm-about-intro" aria-labelledby="intro-heading">
  <div id="short-bio">
    <h2 id="intro-heading">{{ site.first_name }} {{ site.last_name }}</h2>
    <p>
      I am an {{ site.position }} in the Department of Control and Computer Engineering at <a href="https://www.polito.it/">{{ site.institution }}</a>.
      I am a principal investigator in <a href="https://vandal.polito.it/">VANDAL Lab</a> and a member of <a href="https://ellis.eu/members/members-list">ELLIS</a>.
    </p>
    <p>
      My research asks how machines can understand three-dimensional environments and anticipate how they change.
      I study visual localization and scene understanding, including how to match camera images to 3D maps.
      I also develop models that learn across images, depth, and language, and study how continuous neural networks can represent signals at different resolutions.
    </p>
    <p>
      I earned my PhD in Systems Engineering from the University of Stuttgart, working at the <a href="https://www.kyb.tuebingen.mpg.de/en">Max Planck Institute for Biological Cybernetics</a> in Tübingen on planning and control for robots that work with people.
      At <a href="https://www.italdesign.it/">Italdesign</a>, I worked on motion planning and perception for autonomous and assisted vehicles, including <a href="https://www.italdesign.it/project/pop-up-next/">Pop.Up Next</a> and <a href="https://www.italdesign.it/project/wheem-i/">WheeM-i</a>.
    </p>
  </div>
  {% include site-profile.liquid %}
</section>

<section class="cm-about-section" id="experience" aria-labelledby="experience-heading">
  <h2 id="experience-heading">Academic Experience</h2>
  {% assign academic_work = site.data.resume.work | where: 'category', 'academic' | sort: 'startDate' | reverse %}
  {% include site-timeline.liquid entries=academic_work heading='position' detail='name' date_format='%m/%Y' %}
</section>

<section class="cm-about-section" id="industrial-experience" aria-labelledby="industrial-experience-heading">
  <h2 id="industrial-experience-heading">Industrial Experience</h2>
  {% assign industrial_work = site.data.resume.work | where: 'category', 'industrial' | sort: 'startDate' | reverse %}
  {% include site-timeline.liquid entries=industrial_work heading='position' detail='name' date_format='%m/%Y' %}
</section>

<section class="cm-about-section" id="habilitation" aria-labelledby="habilitation-heading">
  <h2 id="habilitation-heading">National Scientific Habilitation</h2>
  {% assign habilitations = site.data.resume.habilitation | sort: 'startDate' | reverse %}
  {% include site-timeline.liquid entries=habilitations heading='name' detail='summary' date_format='%m/%Y' %}
</section>

<section class="cm-about-section" id="education" aria-labelledby="education-heading">
  <h2 id="education-heading">Education</h2>
  {% assign studies = site.data.resume.education | where_exp: 'study', "study.studyType != 'Summer School' and study.studyType != 'High school'" | sort: 'startDate' | reverse %}
  {% include site-timeline.liquid entries=studies heading='studyType' field='area' detail='institution' additional_detail='score' date_format='%m/%Y' %}
  {% assign summer_schools = site.data.resume.education | where: 'studyType', 'Summer School' | sort: 'startDate' | reverse %}
  {% include site-timeline.liquid entries=summer_schools heading='studyType' field='area' detail='institution' date_format='%m/%Y' %}
</section>

<section class="cm-about-section" id="projects-and-grants" aria-labelledby="projects-and-grants-heading">
  <h2 id="projects-and-grants-heading">Projects and Grants</h2>
  {% for group in site.data.projects_and_grants %}
    <h3>{{ group.title | escape }}</h3>
    {% if group.programs.size > 0 %}
      <ul class="cm-entry-list cm-timeline">
        {% for program in group.programs %}
          <li>
            <span class="cm-venue">various</span>
            <div>
              <h4>{{ program.entries.size }}x {{ program.name | escape }}</h4>
              <ul class="cm-timeline-details">
                {% for grant in program.entries %}
                  <li>
                    <span class="cm-grant-date">[{{ grant.startDate | date: '%m/%Y' }}–{{ grant.endDate | date: '%m/%Y' }}]</span>
                    <strong>{{ grant.title | escape }}</strong> · {{ grant.detail | escape }}
                  </li>
                {% endfor %}
              </ul>
            </div>
          </li>
        {% endfor %}
      </ul>
    {% endif %}
    {% include site-timeline.liquid entries=group.entries heading='title' detail='detail' heading_tag='h4' date_format='%m/%Y' %}
  {% endfor %}
</section>

<section class="cm-about-section" id="recognition" aria-labelledby="recognition-heading">
  <h2 id="recognition-heading">Awards and distinctions</h2>
  {% assign awards = site.data.resume['honors and awards'] %}
  {% assign award_groups = 'Reviewer Recognition|Paper Distinctions|Other Distinctions' | split: '|' %}
  {% for group in award_groups %}
    {% assign group_awards = awards | where: 'category', group %}
    {% if group == 'Reviewer Recognition' %}
      {% assign group_awards = group_awards | group_by: 'awarder' %}
    {% endif %}
    <h3>{{ group | escape }}</h3>
    {% if group == 'Paper Distinctions' %}
      {% include site-paper-distinctions.liquid entries=group_awards %}
    {% else %}
      {% include site-timeline.liquid entries=group_awards heading='title' detail='awarder' additional_detail='summary' heading_tag='h4' %}
    {% endif %}
  {% endfor %}
</section>

<section class="cm-about-section" id="service-and-organization" aria-labelledby="service-and-organization-heading">
  <h2 id="service-and-organization-heading">Service and Organization</h2>
  {% for group in site.data.service_and_organization %}
    <h3>{{ group.title | escape }}</h3>
    {% include site-timeline.liquid entries=group.entries heading='title' detail='detail' heading_tag='h4' %}
  {% endfor %}
</section>
