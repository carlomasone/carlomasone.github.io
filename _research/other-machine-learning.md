---
layout: default
title: Other Machine Learning research
description: Research on anomaly prediction, federated and distributed learning, edge AI, and model interpretability.
demos:
  - title: FedVPR
    task: Federated learning
    image: /assets/img/publication_preview/Dutto-2024-fedvpr.jpg
    alt: Three clients train visual place recognition models on local image databases and exchange model updates with a central server.
    caption: FedVPR trains a shared visual place recognition model while each client keeps its image collection local.
---

<article class="cm-research-detail">
  <header class="post-header">
    <h1 class="post-title">{{ page.title | escape }}</h1>
  </header>

  {% include research-demo-player.liquid demos=page.demos %}

  <section class="cm-section cm-research-overview" id="overview" aria-labelledby="other-ml-overview-heading">
    <h2 id="other-ml-overview-heading">Research overview</h2>
    <p>We study how to make learning systems reliable when they encounter unfamiliar inputs, train from data held across many devices, or run with limited computing resources. We are also interested in understanding which parts of a learned representation contribute to a model’s predictions.</p>
  </section>

  <section class="cm-section" id="research-tasks" aria-labelledby="other-ml-tasks-heading">
    <h2 id="other-ml-tasks-heading">Research topics</h2>
    <div class="cm-research-tasks">
      <div id="anomaly-prediction">
        <h3>Anomaly prediction and reliable learning</h3>
        <p>We study how models can estimate their uncertainty and detect and segment unfamiliar objects in images, video, and LiDAR. Mask2Anomaly uses whole-object masks to identify anomalies in road scenes. We also work on adaptation across domains such as changing weather, viewpoints, and sensor conditions.</p>
      </div>
      <div id="federated-learning">
        <h3>Federated and distributed learning</h3>
        <p>We study how to train shared models when clients have different data and participate intermittently. Our work includes communication-efficient momentum methods, FedVPR for collaborative image retrieval, and the parallel training of CosPlace for large-scale visual place recognition.</p>
      </div>
      <div id="edge-ai">
        <h3>Edge AI</h3>
        <p>We study how to run visual perception models on devices with limited compute and memory. Our work includes adapting real-time semantic segmentation to new domains and research on efficient 2D and 3D visual learning and sensing within FAIR’s Edge and Exascale AI programme.</p>
      </div>
      <div id="interpretability">
        <h3>Interpretability</h3>
        <p>We investigate how to understand the internal representations of learned models and explain their predictions. This includes using visual and textual concepts to make video-based driver intention predictions more interpretable.</p>
      </div>
    </div>
  </section>

  <section class="cm-section" id="related-publications" aria-labelledby="other-ml-publications-heading">
    <h2 id="other-ml-publications-heading">Related publications</h2>
    <div class="publications">
      {% bibliography -f papers -q @*[keywords~=distributed learning || keywords~=robust learning || keywords~=uncertainty || keywords~=anomaly segmentation || keywords~=edge AI || keywords~=interpretability || topic~=robust learning || keyword~=robust learning]* %}
    </div>
  </section>
</article>

<script type="module" src="{{ '/assets/js/research-demo-player.js' | relative_url | bust_file_cache }}"></script>
