---
layout: default
title: Visual and spatial understanding
description: Research on visual localization, image correspondence, dense scene understanding, and how scenes change over time.
demos:
  - title: MeshVPR
    task: Visual localization
    video: /assets/video/spatial-understanding/meshvpr.mp4
    poster: /assets/video/spatial-understanding/meshvpr.webp
    caption: MeshVPR locates a street-level photograph by matching it against views rendered from a 3D city mesh.
  - title: MARCO
    task: Image correspondence
    video: /assets/video/spatial-understanding/marco.mp4
    poster: /assets/video/spatial-understanding/marco.webp
    caption: MARCO learns dense semantic correspondences across object instances from a handful of annotated keypoints.
  - title: INSID3
    task: Dense prediction
    video: /assets/video/spatial-understanding/insid3.mp4
    poster: /assets/video/spatial-understanding/insid3.webp
    caption: INSID3 segments the same concept in new images using one or a few annotated examples.
  - title: LExUS
    task: 3D LiDAR segmentation
    video: /assets/video/spatial-understanding/lexus.mp4
    poster: /assets/video/spatial-understanding/lexus.webp
    caption: LExUS segments unfamiliar objects in 3D LiDAR scans of driving scenes.
---

<article class="cm-research-detail">
  <header class="post-header">
    <h1 class="post-title">{{ page.title | escape }}</h1>
  </header>

  {% include research-demo-player.liquid demos=page.demos %}

  <section class="cm-section cm-research-overview" id="overview" aria-labelledby="visual-overview-heading">
    <h2 id="visual-overview-heading">Research overview</h2>
    <p>To operate autonomously, an embodied agent needs to know where it is, relate what it sees to a shared three-dimensional space, and understand what is around it. We develop methods that turn images, video, and other sensor observations into the spatial and semantic information agents need to navigate. We are also interested in world models that build on this understanding to predict how a scene might evolve and help agents reason about the consequences of their actions.</p>
    <p>We study how to make these methods work under changes in viewpoint, illumination, weather, and environment. We also work on making them efficient enough for applications ranging from robot navigation in cities to geolocating astronaut photography.</p>
  </section>

  <section class="cm-section" id="research-tasks" aria-labelledby="visual-tasks-heading">
    <h2 id="visual-tasks-heading">Research tasks</h2>
    <div class="cm-research-tasks">
      <div id="visual-localization">
        <h3>Visual localization</h3>
        <p>We work on recognizing places from images, refining camera pose, and matching observations to 3D maps. We use both single views and sequences to improve localization when the scene looks different from the reference.</p>
      </div>
      <div>
        <h3>Image matching and correspondence</h3>
        <p>We study how to match the same physical point across views and how to find corresponding parts across different instances of an object. This includes scale-free keypoints and dense semantic correspondences learned from sparse annotations.</p>
      </div>
      <div id="dense-scene-understanding">
        <h3>Dense scene understanding</h3>
        <p>We develop models for semantic and instance segmentation, depth and surface normal estimation, and identifying unfamiliar objects. We also study how models can adapt to new domains and use visual or text prompts to segment new concepts.</p>
      </div>
      <div>
        <h3>Scene changes over time</h3>
        <p>We study how motion and earlier frames can help models track objects and produce consistent predictions in video. We also investigate how to forecast which parts of a 3D scene may become occupied as objects move.</p>
      </div>
    </div>
  </section>

  <section class="cm-section" id="related-publications" aria-labelledby="visual-publications-heading">
    <h2 id="visual-publications-heading">Related publications</h2>
    <div class="publications">
      {% bibliography -f papers -q @*[keywords~=spatial intelligence]* %}
    </div>
  </section>
</article>

<script type="module" src="{{ '/assets/js/research-demo-player.js' | relative_url | bust_file_cache }}"></script>
