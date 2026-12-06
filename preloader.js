(() => {
  const root = document.documentElement;
  const preloader = document.getElementById("designgroovePreloader");
  const percentLabel = document.getElementById("designgroovePreloaderPercent");
  const progressFill = document.getElementById("designgroovePreloaderFill");
  const pendingClass = "designgroove-preloader-pending";
  const leavingClass = "designgroove-preloader-leaving";
  const stylesheetLoaded = Array.from(document.styleSheets).some(stylesheet =>
    stylesheet.href && stylesheet.href.endsWith("/preloader.css")
  );

  if (!preloader || !root.classList.contains(pendingClass) || !stylesheetLoaded) return;

  preloader.style.removeProperty("display");

  let targetProgress = 0;
  let displayedProgress = 0;
  let animationFrame = 0;

  function renderProgress() {
    if (percentLabel) percentLabel.textContent = `${Math.round(displayedProgress)}%`;
    if (progressFill) progressFill.style.width = `${displayedProgress}%`;
  }

  function finishExit() {
    preloader.style.display = "none";
    root.classList.remove(leavingClass);
    root.classList.add("designgroove-preloader-complete");
    window.dispatchEvent(new Event("designgroove:preloaderhidden"));
  }

  function dismissPreloader() {
    root.classList.add(leavingClass);
    root.classList.remove(pendingClass);
    setTimeout(finishExit, 400);
  }

  function animateProgress() {
    animationFrame = 0;
    const diff = targetProgress - displayedProgress;
    if (Math.abs(diff) < 0.5) {
      displayedProgress = targetProgress;
      renderProgress();
      if (displayedProgress >= 100) {
        dismissPreloader();
        return;
      }
    } else {
      displayedProgress += diff * 0.12;
      renderProgress();
      animationFrame = requestAnimationFrame(animateProgress);
    }
  }

  function setTargetProgress(value) {
    targetProgress = Math.min(100, Math.max(targetProgress, value));
    if (!animationFrame) {
      animationFrame = requestAnimationFrame(animateProgress);
    }
  }

  // Fast, smooth staged progress
  setTargetProgress(20);
  setTimeout(() => setTargetProgress(55), 200);
  setTimeout(() => setTargetProgress(85), 500);
  setTimeout(() => setTargetProgress(100), 900);

  // Fallback so preloader never sticks
  setTimeout(() => {
    if (displayedProgress < 100) setTargetProgress(100);
  }, 2500);
})();
