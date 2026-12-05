---
layout: default
title: Robotics
description: Research on shared control and planning, cooperative aerial transport, motion simulation, and robust robotic control.
demos:
  - title: CableRobot Simulator
    task: Cable-driven motion platform
    video: /assets/video/robotics/cablerobot.mp4
    poster: /assets/video/robotics/cablerobot.webp
    caption: The CableRobot Simulator moves a passenger platform using cables and winches.
  - title: Multi-UAV formation
    task: Shared control
    video: /assets/video/robotics/uav-formation.mp4
    poster: /assets/video/robotics/uav-formation.webp
    caption: Three UAVs maintain their relative bearings as a human operator steers and reshapes the formation.
  - title: CyberMotion Simulator
    task: Robotic motion cueing
    video: /assets/video/robotics/cybermotion.mp4
    poster: /assets/video/robotics/cybermotion.webp
    caption: The CyberMotion Simulator reproduces braking, cornering, and acceleration cues during a driving simulation.
---

<article class="cm-research-detail">
  <header class="post-header">
    <h1 class="post-title">{{ page.title | escape }}</h1>
  </header>

  {% include research-demo-player.liquid demos=page.demos %}

  <section class="cm-section cm-research-overview" id="overview" aria-labelledby="robotics-overview-heading">
    <h2 id="robotics-overview-heading">Research overview</h2>
    <p>My robotics research at the Max Planck Institute for Biological Cybernetics focused on motion planning and control for aerial robots and motion simulators. A recurring question was how to share control between a human and an autonomous system while accounting for the robot’s physical limits and responding to disturbances.</p>
  </section>

  <section class="cm-section" id="research-tasks" aria-labelledby="robotics-tasks-heading">
    <h2 id="robotics-tasks-heading">Research topics</h2>
    <div class="cm-research-tasks">
      <div id="shared-control">
        <h3>Shared control and planning of UAVs</h3>
        <p>I developed methods for operators to steer UAV formations while autonomous control maintains their relative bearings. For single UAVs, I studied how an operator could revise a planned trajectory while the planner respected obstacles and kept the path smooth. Haptic feedback helped convey constraints to the operator.</p>
      </div>
      <div id="cooperative-aerial-transportation">
        <h3>Cooperative aerial transportation</h3>
        <p>I modeled a team of quadrotors carrying a cable-suspended payload as a reconfigurable cable-driven parallel robot. This lets the team steer the payload and reshape the formation to avoid obstacles. I also studied shared control so a single operator could steer the payload.</p>
        <p><a href="https://www.youtube.com/watch?v=X1PdROVoGxA">Watch the payload-transport simulation</a></p>
      </div>
      <div id="cable-robot-simulator">
        <h3>CableRobot Simulator</h3>
        <p>I contributed to modeling, control, and tension distribution for a large-scale passenger simulator actuated by cables and winches. I also studied how cable pretension affects vibration and how that vibration propagates to the moving platform.</p>
      </div>
      <div id="cybermotion-simulator">
        <h3>CyberMotion Simulator</h3>
        <p>I worked on motion planning and cueing for a simulator built around an industrial robot arm. The work included reproducing motion sensations within the available workspace and modeling the actuated cabin added as a seventh joint.</p>
      </div>
      <div id="robust-control">
        <h3>Robust control</h3>
        <p>I applied adaptive super-twisting sliding-mode control to cable-driven parallel robots and quadrotors. The goal was to track trajectories despite modeling errors and external disturbances while reducing chattering.</p>
      </div>
    </div>
  </section>

  <section class="cm-section" id="related-publications" aria-labelledby="robotics-publications-heading">
    <h2 id="robotics-publications-heading">Related publications</h2>
    <p><a href="https://doi.org/10.18419/opus-4589">PhD dissertation · Planning and control for robotic tasks with a human-in-the-loop</a></p>
    <div class="publications">
      {% bibliography -f papers -q @*[keywords~=shared control || keywords~=aerial cable robot || keywords~=CableRobot simulator || keywords~=CyberMotion simulator || keywords~=robust control]* %}
    </div>
  </section>
</article>

<script type="module" src="{{ '/assets/js/research-demo-player.js' | relative_url | bust_file_cache }}"></script>
