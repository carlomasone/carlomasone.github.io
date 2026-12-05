const player = document.querySelector("[data-research-player]");
const video = player.querySelector("video");
const image = player.querySelector(".cm-demo-image");
const caption = player.querySelector("figcaption");
const playlist = player.querySelector("[data-demo-playlist]");
const choices = [...playlist.querySelectorAll(".cm-demo-choice")];
const canRotate = choices.length > 1;
const rotationButton = playlist.querySelector("[data-demo-rotation]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let activeIndex = 0;
let autoAdvance = canRotate && !reducedMotion.matches;
let imageTimer;

function advance() {
  if (autoAdvance) showDemo((activeIndex + 1) % choices.length);
}

function updateRotation() {
  window.clearTimeout(imageTimer);
  if (rotationButton) {
    rotationButton.textContent = autoAdvance ? "Pause rotation" : "Resume rotation";
  }
  if (autoAdvance && image && !image.hidden) {
    imageTimer = window.setTimeout(advance, 12000);
  }
}

function showDemo(index) {
  if (index !== activeIndex) {
    choices[activeIndex].setAttribute("aria-pressed", "false");
    const choice = choices[index];
    activeIndex = index;
    choice.setAttribute("aria-pressed", "true");
    caption.textContent = choice.dataset.demoCaption;

    const showImage = Boolean(choice.dataset.demoImage);
    video.hidden = showImage;
    if (image) image.hidden = !showImage;
    if (showImage) {
      video.pause();
      image.src = choice.dataset.demoImage;
      image.alt = choice.dataset.demoAlt;
    } else {
      video.poster = choice.dataset.demoPoster;
      video.src = choice.dataset.demoVideo;
      video.setAttribute("aria-label", `${choice.dataset.demoTitle} demo`);
    }
  }

  updateRotation();
  // The native controls remain available if the browser blocks autoplay.
  if (!video.hidden) video.play().catch(() => {});
}

for (const [index, choice] of choices.entries()) {
  choice.addEventListener("click", () => showDemo(index));
}

video.addEventListener("ended", advance);

rotationButton?.addEventListener("click", () => {
  autoAdvance = !autoAdvance;
  updateRotation();
  if (autoAdvance && !video.hidden && video.ended) advance();
});

reducedMotion.addEventListener("change", () => {
  autoAdvance = canRotate && !reducedMotion.matches;
  if (reducedMotion.matches) video.pause();
  updateRotation();
});

playlist.hidden = !canRotate;
if (autoAdvance) showDemo(activeIndex);
else updateRotation();
