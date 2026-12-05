(() => {
  const spotlight = document.querySelector(".cm-spotlight");
  if (!spotlight) return;

  let frame = null;
  let pointerX;
  let pointerY;

  function hide() {
    if (frame !== null) {
      window.cancelAnimationFrame(frame);
      frame = null;
    }
    spotlight.classList.remove("cm-spotlight-active");
  }

  window.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") {
      hide();
      return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;
    if (frame !== null) return;

    frame = window.requestAnimationFrame(() => {
      spotlight.style.setProperty("--cm-spotlight-x", `${pointerX}px`);
      spotlight.style.setProperty("--cm-spotlight-y", `${pointerY}px`);
      spotlight.classList.add("cm-spotlight-active");
      frame = null;
    });
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", hide);
  window.addEventListener("pointercancel", hide);
  window.addEventListener("blur", hide);
})();
