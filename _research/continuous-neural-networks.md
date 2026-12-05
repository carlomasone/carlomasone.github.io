---
layout: default
title: Continuous neural networks
description: Early-stage research on implicit neural representations and coordinate networks for continuous signals.
---

<article class="cm-research-detail">
  <header class="post-header">
    <h1 class="post-title">{{ page.title | escape }}</h1>
  </header>

  <figure class="cm-demo-figure cm-single-demo">
    <video
      src="{{ '/assets/video/continuous-neural-networks/super-resolution.mp4' | relative_url }}"
      poster="{{ '/assets/video/continuous-neural-networks/super-resolution.webp' | relative_url }}"
      aria-label="Coordinate queries for image super-resolution"
      aria-describedby="continuous-demo-caption"
      preload="none"
      controls
      playsinline
    ></video>
    <figcaption class="cm-demo-caption" id="continuous-demo-caption">Coordinate queries illustrate how a 256 × 256 image can be reconstructed from a 32 × 32 input.</figcaption>
  </figure>

  <section class="cm-section cm-research-overview" id="overview" aria-labelledby="continuous-overview-heading">
    <h2 id="continuous-overview-heading">Research overview</h2>
    <p>We are beginning to explore <strong>implicit neural representations</strong>, which model signals as continuous functions. A <strong>coordinate network</strong> takes a location, such as a point in an image, and predicts the signal value there, such as its color. The same learned function can be queried between observed samples and evaluated on grids of different resolutions.</p>
  </section>

  <section class="cm-section" id="research-tasks" aria-labelledby="continuous-tasks-heading">
    <h2 id="continuous-tasks-heading">Initial research directions</h2>
    <div class="cm-research-tasks">
      <div>
        <h3>Implicit Neural Representation</h3>
        <p>We study how different activation functions affect the rate at which coordinate networks learn different frequency components and whether the choice of activation can mitigate spectral bias.</p>
      </div>
      <div>
        <h3>Signals across space and time</h3>
        <p>We want to explore how coordinate networks can represent signals from observations collected at different spatial resolutions or at irregular times.</p>
      </div>
    </div>
  </section>
</article>
