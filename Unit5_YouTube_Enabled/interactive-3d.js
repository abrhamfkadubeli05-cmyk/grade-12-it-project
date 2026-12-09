/* Interactive 3D learning lab — no external libraries; works offline. */
(() => {
  const slide = document.getElementById("slide");
  if (!slide) return;

  let sceneReady = false;
  let autoRotate = true;
  let rotationX = -18;
  let rotationY = -28;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let frame = 0;

  function setObjectRotation() {
    const object = document.getElementById("it3dObject");
    if (object) object.style.transform = `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`;
  }

  function mountScene() {
    const intro = slide.querySelector(".section-kicker");
    const lead = slide.querySelector(".lead");
    if (!intro || !lead || !intro.textContent.includes("START") || slide.querySelector(".it3d-panel")) return;

    const panel = document.createElement("section");
    panel.className = "it3d-panel";
    panel.setAttribute("aria-label", "Interactive three-dimensional computer maintenance model");
    panel.innerHTML = `
      <div class="it3d-heading">
        <strong>INTERACTIVE 3D MAINTENANCE LAB</strong>
        <span>Drag the model · Select a network node · Explore the hardware</span>
      </div>
      <div class="it3d-layout">
        <div class="it3d-stage" id="it3dStage" aria-label="Draggable 3D computer server model">
          <div class="it3d-grid"></div><div class="it3d-orbit"></div><div class="it3d-orbit orbit-two"></div>
          <div class="it3d-object it3d-floating" id="it3dObject">
            <div class="it3d-face it3d-front">
              <span class="it3d-face-label">SYSTEM UNIT</span>
              <div class="it3d-face-screen"><b>IT</b></div>
              <div class="it3d-leds"><i></i><i></i><i></i><span class="it3d-face-label">ONLINE</span></div>
            </div>
            <div class="it3d-face it3d-back"><span class="it3d-face-label">REAR I/O</span><div class="it3d-vent"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
            <div class="it3d-face it3d-right"><span class="it3d-face-label">COOLING</span><div class="it3d-vent"><i></i><i></i><i></i><i></i><i></i></div></div>
            <div class="it3d-face it3d-left"><span class="it3d-face-label">STORAGE</span><b>SSD</b></div>
            <div class="it3d-face it3d-top"><span class="it3d-face-label">PROCESSING</span></div>
            <div class="it3d-face it3d-bottom"><span class="it3d-face-label">POWER</span></div>
          </div>
          <button class="it3d-node node-a" type="button" data-detail="CPU: the processor executes instructions and performs calculations." aria-label="Learn about the processor">CPU</button>
          <button class="it3d-node node-b" type="button" data-detail="Network: the network adapter connects the computer to wired or wireless networks." aria-label="Learn about network connections">N</button>
          <button class="it3d-node node-c" type="button" data-detail="Storage: an SSD or hard drive stores the operating system, applications and user files." aria-label="Learn about storage">S</button>
        </div>
        <div class="it3d-side">
          <h3>Explore a computer system in 3D</h3>
          <p>Rotate the system unit to inspect its different sides. The model is a visual learning aid for understanding computer hardware and maintenance.</p>
          <div class="it3d-detail" id="it3dDetail" aria-live="polite">Select CPU, Network or Storage to see how each component contributes to a reliable computer system.</div>
          <div class="it3d-actions">
            <button class="primary" id="it3dRotate" type="button">Pause rotation</button>
            <button id="it3dReset" type="button">Reset view</button>
          </div>
          <span class="it3d-hint">Keyboard and touch supported. The 3D model uses local CSS and JavaScript only.</span>
        </div>
      </div>`;

    lead.after(panel);

    const stage = panel.querySelector("#it3dStage");
    const object = panel.querySelector("#it3dObject");
    const rotateButton = panel.querySelector("#it3dRotate");
    const resetButton = panel.querySelector("#it3dReset");
    const detail = panel.querySelector("#it3dDetail");

    stage.addEventListener("pointerdown", event => {
      if (event.target.closest(".it3d-node")) return;
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      stage.setPointerCapture?.(event.pointerId);
    });
    stage.addEventListener("pointermove", event => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      rotationY += dx * .65;
      rotationX = Math.max(-85, Math.min(85, rotationX - dy * .55));
      setObjectRotation();
    });
    const stopDrag = () => { dragging = false; };
    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);
    stage.querySelectorAll(".it3d-node").forEach(node => {
      node.addEventListener("click", () => { detail.textContent = node.dataset.detail; });
    });
    rotateButton.addEventListener("click", () => {
      autoRotate = !autoRotate;
      object.classList.toggle("it3d-floating", autoRotate);
      rotateButton.textContent = autoRotate ? "Pause rotation" : "Start rotation";
    });
    resetButton.addEventListener("click", () => {
      rotationX = -18;
      rotationY = -28;
      setObjectRotation();
      detail.textContent = "View reset. Select a hardware node to explore its function.";
    });
    sceneReady = true;
    setObjectRotation();
    startRotation();
  }

  function startRotation() {
    if (frame) cancelAnimationFrame(frame);
    let previous = 0;
    const tick = time => {
      if (autoRotate && !dragging && sceneReady && time - previous > 32) {
        rotationY += .22;
        setObjectRotation();
        previous = time;
      }
      frame = requestAnimationFrame(tick);
    };
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) frame = requestAnimationFrame(tick);
  }

  function addCardTilt() {
    if (slide.dataset.tiltReady === "true") return;
    slide.dataset.tiltReady = "true";
    slide.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const card = event.target.closest(".info-card, .content-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const tiltY = (x - .5) * 5;
      const tiltX = (.5 - y) * 5;
      card.style.transform = `perspective(850px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-2px)`;
      card.style.boxShadow = "0 12px 25px #173c5b16";
    });
    slide.addEventListener("pointerout", event => {
      const card = event.target.closest?.(".info-card, .content-card");
      if (!card || card.contains(event.relatedTarget)) return;
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  }

  function refresh() {
    mountScene();
    addCardTilt();
  }

  refresh();
  const observer = new MutationObserver(() => {
    sceneReady = false;
    refresh();
  });
  observer.observe(slide, { childList: true, subtree: true });
  window.addEventListener("beforeunload", () => {
    observer.disconnect();
    if (frame) cancelAnimationFrame(frame);
  }, { once: true });
})();
