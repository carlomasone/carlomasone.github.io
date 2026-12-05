---
layout: default
title: Multi-modal intelligence
description: Research on learning and combining representations across language, images, video, and geometry.
demos:
  - title: SAMWISE
    task: Text-guided video segmentation
    video: /assets/video/multi-modal-intelligence/samwise.mp4
    poster: /assets/video/multi-modal-intelligence/samwise.webp
    caption: Four text prompts guide SAMWISE to segment and track different targets in the same video.
  - title: PrAda
    task: Few-shot visual adaptation
    image: /assets/img/research/multi-modal-intelligence/prada-method.png
    alt: PrAda architecture showing how its class prototypes and text embeddings contribute to the final segmentation.
    caption: PrAda combines visual prototypes learned from a few examples with text-based scores to adapt segmentation to new domains.
  - title: SAGE
    task: Semantics and geometry
    image: /assets/img/publication_preview/Dogru-2027-sage.png
    alt: SAGE architecture with a shared vision backbone and three prediction heads for semantic segmentation, surface normals, and depth.
    caption: SAGE predicts semantic segmentation, surface normals, and depth from a single RGB image.
  - title: IDDA
    task: Aligned appearance and depth
    image: /assets/img/research/fine_grained_visual/idda_modalities.jpg
    alt: The same simulated street shown as a color image, a semantic segmentation mask, and a grayscale depth map.
    caption: IDDA provides aligned RGB images, depth maps, and semantic labels for simulated driving scenes.
---

<article class="cm-research-detail">
  <header class="post-header">
    <h1 class="post-title">{{ page.title | escape }}</h1>
  </header>

  {% include research-demo-player.liquid demos=page.demos %}

  <section class="cm-section cm-research-overview" id="overview" aria-labelledby="multimodal-overview-heading">
    <h2 id="multimodal-overview-heading">Research overview</h2>
    <p>Images and video capture how a scene looks and changes. Language can specify what matters for a task, while depth and 3D representations describe how the scene is laid out. We study how to learn representations that align these signals and preserve the details each one contributes.</p>
    <p>These representations let us ask questions across modalities, such as which object in a video matches a description or where a photograph fits into a 3D map. We also study how models can transfer what they learn to unfamiliar environments and tasks with only a few examples.</p>
  </section>

  <section class="cm-section" id="research-tasks" aria-labelledby="multimodal-tasks-heading">
    <h2 id="multimodal-tasks-heading">Research tasks</h2>
    <div class="cm-research-tasks">
      <div>
        <h3>Vision and language</h3>
        <p>We use natural-language descriptions to identify objects in images and track them through video. We also study how to adapt text-prompted segmentation models to specialized environments using a handful of visual examples.</p>
      </div>
      <div>
        <h3>Appearance and geometry</h3>
        <p>We relate camera images to 3D representations for visual localization and learn shared features for predicting scene semantics, depth, and surface normals.</p>
      </div>
      <div>
        <h3>Multi-modal datasets</h3>
        <p>We use aligned observations and annotations to study what different signals contribute. In simulated driving scenes, for example, we can compare appearance, depth, and semantic labels across weather conditions and viewpoints.</p>
      </div>
      <div>
        <h3>Interpretable video understanding</h3>
        <p>We study how road video, driver gaze, and language can help explain why a driver is likely to take an upcoming action.</p>
      </div>
    </div>
  </section>

  <section class="cm-section" id="related-publications" aria-labelledby="multimodal-publications-heading">
    <h2 id="multimodal-publications-heading">Related publications</h2>
    <div class="publications">
      {% bibliography -f papers -q @*[keywords~=multi-modal intelligence]* %}
    </div>
  </section>
</article>

<script type="module" src="{{ '/assets/js/research-demo-player.js' | relative_url | bust_file_cache }}"></script>
