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
});
