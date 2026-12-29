// Before/after sliders for the image-comparison and mesh-comparison shortcodes.
document.querySelectorAll(".mh-compare-frame").forEach((frame) => {
  const slider = frame.querySelector("input");
  const update = () => frame.style.setProperty("--pos", slider.value + "%");
  slider.addEventListener("input", update);
  update();

  // Rotating one mesh rotates the other
  const viewers = [...frame.querySelectorAll("model-viewer")];
  viewers.forEach((source, i) => {
    const target = viewers[1 - i];
    source.addEventListener("camera-change", (event) => {
      if (event.detail.source !== "user-interaction") return;
      target.cameraTarget = source.getCameraTarget().toString();
      target.cameraOrbit = source.getCameraOrbit().toString();
      target.fieldOfView = source.getFieldOfView() + "deg";
      target.jumpCameraToGoal();
    });
  });

  // The 3D viewer comes from Google, so it is only loaded after a click. The
  // preview stays until both models are ready.
  const load = frame.querySelector("[data-viewer]");
  load?.addEventListener("click", () => {
    const text = load.querySelector(".mh-compare-load-text");
    load.disabled = true;
    text.textContent = "Loading …";
    const fail = () => {
      load.disabled = false;
      text.textContent = "Could not load the 3D viewer. Try again";
    };
    let waiting = viewers.length;
    viewers.forEach((viewer) => {
      viewer.addEventListener("load", () => {
        if (--waiting) return;
        load.remove();
        slider.focus({ preventScroll: true });
      }, { once: true });
      viewer.addEventListener("error", fail, { once: true });
    });
    const script = document.createElement("script");
    script.type = "module";
    script.src = load.dataset.viewer;
    script.addEventListener("error", fail);
    document.head.append(script);
  });
});
