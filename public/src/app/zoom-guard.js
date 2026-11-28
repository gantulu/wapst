const ZOOM_TOLERANCE = 0.02;

export function isZoomed({ visualViewportScale, baselineDevicePixelRatio, currentDevicePixelRatio }) {
  const visualViewportZoomed = Number.isFinite(visualViewportScale) &&
    Math.abs(visualViewportScale - 1) > ZOOM_TOLERANCE;
  const devicePixelRatioZoomed = Number.isFinite(baselineDevicePixelRatio) &&
    baselineDevicePixelRatio > 0 &&
    Number.isFinite(currentDevicePixelRatio) &&
    currentDevicePixelRatio > 0 &&
    Math.abs(currentDevicePixelRatio / baselineDevicePixelRatio - 1) > ZOOM_TOLERANCE;

  return visualViewportZoomed || devicePixelRatioZoomed;
}

export function installZoomGuard() {
  const overlay = document.querySelector("#zoom-guard");
  if (!overlay) return;

  const baselineDevicePixelRatio = window.devicePixelRatio || 1;
  const show = () => {
    overlay.classList.add("is-visible");
    overlay.setAttribute("aria-hidden", "false");
  };
  const hide = () => {
    overlay.classList.remove("is-visible");
    overlay.setAttribute("aria-hidden", "true");
  };
  const check = () => {
    const zoomed = isZoomed({
      visualViewportScale: window.visualViewport?.scale,
      baselineDevicePixelRatio,
      currentDevicePixelRatio: window.devicePixelRatio || 1
    });
    if (zoomed) show();
    else hide();
  };

  document.addEventListener("wheel", event => {
    if (event.ctrlKey || event.metaKey) event.preventDefault();
  }, { passive: false });

  document.addEventListener("keydown", event => {
    if (
      (event.ctrlKey || event.metaKey) &&
      ["+", "-", "="].includes(event.key)
    ) event.preventDefault();
    // Ctrl/Cmd+0 remains available as the browser zoom recovery shortcut.
  });

  document.addEventListener("touchstart", event => {
    if (event.touches.length > 1) event.preventDefault();
  }, { passive: false });

  document.addEventListener("gesturestart", event => event.preventDefault(), { passive: false });
  document.addEventListener("gesturechange", event => event.preventDefault(), { passive: false });
  document.addEventListener("gestureend", event => event.preventDefault(), { passive: false });

  window.visualViewport?.addEventListener("resize", check);
  window.addEventListener("resize", check);
  window.addEventListener("pageshow", check);
  check();
}
