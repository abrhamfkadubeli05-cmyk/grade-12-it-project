/* Context-sensitive interactive 3D lesson scenes and an AI study tutor. */
(() => {
  const slide = document.getElementById("slide");
  if (!slide) return;

  const topics = {
    software: {
      title: "How software becomes ready to use",
      description: "Explore a simplified installer model. Setup checks the source, copies program files and completes installation.",
      mark: "APP", face: "INSTALLER", tags: ["SETUP FILE", "VERIFY SOURCE", "READY"],
      detail: [
        "Installer: the setup program places application files and required components on the device.",
        "Verification: check the publisher and download source before running an installer.",
        "Completion: launch the application after setup and verify that it works."
      ]
    },
    troubleshoot: {
      title: "Find the cause before applying a fix",
      description: "Explore a diagnostic scene representing symptoms, testing and a verified solution. A warning does not always reveal the root cause.",
      mark: "FIX", face: "DIAGNOSTICS", tags: ["SYMPTOM", "TEST CAUSE", "VERIFY"],
      detail: [
        "Symptom: record what the user sees, such as a frozen application or error message.",
        "Test: change one variable at a time and use evidence to test a likely cause.",
        "Verify: confirm the problem is solved and document the repair."
      ]
    },
    tools: {
      title: "Keep the computer healthy",
      description: "Explore system maintenance concepts such as storage cleanup, drive optimization and system checks.",
      mark: "DISK", face: "SYSTEM TOOLS", tags: ["SCAN", "CLEAN UP", "OPTIMIZE"],
      detail: [
        "Scan: diagnostic utilities inspect storage or system files for selected problems.",
        "Cleanup: storage tools can remove selected temporary and unnecessary files.",
        "Optimize: Windows Optimize Drives applies the appropriate optimization for the drive type."
      ]
    },
    network: {
      title: "How devices communicate on a network",
      description: "Explore a router, connected computers and data links. Select network nodes to learn their roles.",
      mark: "LAN", face: "ROUTER", tags: ["COMPUTER", "ROUTER", "SERVER"],
      detail: [
        "Computer: an endpoint sends and receives data through its network adapter.",
        "Router: a router forwards packets between different networks.",
        "Server: a server provides shared resources or services to client devices."
      ]
    },
    hardware: {
      title: "Inspect and test physical connections",
      description: "Explore a network cable, modular connector and cable tester. A network fault can have a physical cause.",
      mark: "RJ45", face: "CABLE TEST", tags: ["CONNECTOR", "PIN ORDER", "TEST"],
      detail: [
        "Connector: an RJ45-style modular plug terminates a twisted-pair Ethernet cable.",
        "Wiring: the conductors must follow the selected wiring standard and correct pin order.",
        "Cable tester: testing both ends can reveal open, shorted, crossed or miswired conductors."
      ]
    },
    overview: {
      title: "Explore the computer system",
      description: "Rotate the model and select a component to connect this unit's maintenance topics to real computer hardware.",
      mark: "IT", face: "SYSTEM UNIT", tags: ["CPU", "NETWORK", "STORAGE"],
      detail: [
        "CPU: the processor executes instructions and performs calculations.",
        "Network: the network adapter connects the computer to wired or wireless networks.",
        "Storage: an SSD or hard drive stores the operating system, applications and user files."
      ]
    }
  };

  let activeTopic = "";
  let rotX = -17;
  let rotY = -25;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let autoRotate = true;
  let raf = 0;
  let previousFrame = 0;

  function detectTopic() {
    const label = (slide.querySelector(".section-kicker")?.textContent || "").toUpperCase();
    if (label.includes("5.1 SOFTWARE")) return "software";
    if (label.includes("5.2 SOFTWARE")) return "troubleshoot";
    if (label.includes("5.3 SYSTEM TOOLS")) return "tools";
    if (label.includes("5.4 NETWORK")) return "network";
    if (label.includes("5.5 HARDWARE")) return "hardware";
    if (label.includes("START")) return "overview";
    return "";
  }

  function decorations(topic) {
    if (topic === "software") return '<span class="it3d-token t1">INSTALL.EXE</span><span class="it3d-token t2">VERIFY</span><span class="it3d-token t3">APP READY</span>';
    if (topic === "troubleshoot") return '<span class="it3d-alert">!</span><span class="it3d-gear">⚙</span><span class="it3d-token t1">ERROR</span><span class="it3d-token t2">DIAGNOSE</span><span class="it3d-token t3">RESOLVED</span>';
    if (topic === "tools") return '<span class="it3d-disk"></span><span class="it3d-gear">⚙</span><span class="it3d-toolbadge">SCAN · CLEAN · OPTIMIZE</span><span class="it3d-token t2">SYSTEM CHECK</span>';
    if (topic === "network") return '<span class="it3d-link l1"></span><span class="it3d-link l2"></span><span class="it3d-link l3"></span><span class="it3d-device d1">PC 01</span><span class="it3d-device d2">PC 02</span><span class="it3d-device d3">SERVER</span><span class="it3d-device d4">WAN</span>';
    if (topic === "hardware") return '<span class="it3d-cable"></span><span class="it3d-plug"></span><span class="it3d-tester">CABLE TESTER</span>';
    return '<span class="it3d-token t1">CPU</span><span class="it3d-token t2">NETWORK</span><span class="it3d-token t3">STORAGE</span>';
  }

  function sceneHtml(topic) {
    const info = topics[topic];
    return '<section class="it3d-panel" id="lesson3D" aria-label="Interactive 3D model for this lesson">' +
      '<div class="it3d-stage" id="it3dStage" tabindex="0" aria-label="Drag to rotate the 3D model">' +
        '<div class="it3d-grid"></div><div class="it3d-ring"></div><div class="it3d-ring ring-two"></div><div class="it3d-floor"></div>' +
        '<div class="it3d-object" id="it3dObject">' + decorations(topic) +
          '<div class="it3d-cube">' +
            '<div class="it3d-face front"><small>' + info.face + '</small><span class="it3d-mark">' + info.mark + '</span><i class="it3d-face-line"></i><i class="it3d-face-line short"></i></div>' +
            '<div class="it3d-face back"><small>UNIT 05</small><b>GRADE 12</b><i class="it3d-face-line"></i></div>' +
            '<div class="it3d-face right"><small>MAINTAIN</small><b>01</b></div>' +
            '<div class="it3d-face left"><small>CHECK</small><b>02</b></div>' +
            '<div class="it3d-face top"><small>INFORMATION</small><b>TECHNOLOGY</b></div>' +
            '<div class="it3d-face bottom"><small>LEARN · TEST · VERIFY</small></div>' +
          '</div>' +
        '</div>' +
        '<button class="it3d-hotspot h1" type="button" data-node="0" aria-label="Explain point one">01</button>' +
        '<button class="it3d-hotspot h2" type="button" data-node="1" aria-label="Explain point two">02</button>' +
        '<button class="it3d-hotspot h3" type="button" data-node="2" aria-label="Explain point three">03</button>' +
      '</div>' +
      '<div class="it3d-copy"><span class="it3d-kicker">INTERACTIVE 3D LESSON · ' + topic.toUpperCase() + '</span>' +
        '<h3>' + info.title + '</h3><p>' + info.description + '</p>' +
        '<div class="it3d-detail" id="it3dDetail" aria-live="polite">Select 01, 02 or 03 to explore this model. Drag the model to rotate it.</div>' +
        '<div class="it3d-actions"><button class="primary" id="it3dRotate" type="button">Pause animation</button><button id="it3dReset" type="button">Reset view</button></div>' +
        '<span class="it3d-hint">Interactive CSS 3D model · Works without additional libraries</span></div></section>';
  }

  function setRotation() {
    const object = document.getElementById("it3dObject");
    if (object) object.style.transform = "rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
  }

  function bindScene(topic) {
    const stage = document.getElementById("it3dStage");
    const object = document.getElementById("it3dObject");
    const detail = document.getElementById("it3dDetail");
    const pause = document.getElementById("it3dRotate");
    const reset = document.getElementById("it3dReset");
    if (!stage || !object) return;
    rotX = -17;
    rotY = -25;
    autoRotate = true;
    pause.textContent = "Pause animation";
    const cube = object.querySelector(".it3d-cube");
    if (cube) cube.style.animationPlayState = "running";
    setRotation();

    stage.addEventListener("pointerdown", event => {
      if (event.target.closest(".it3d-hotspot")) return;
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      stage.setPointerCapture?.(event.pointerId);
    });
    stage.addEventListener("pointermove", event => {
      if (!dragging) return;
      rotY += (event.clientX - lastX) * .65;
      rotX = Math.max(-80, Math.min(80, rotX - (event.clientY - lastY) * .55));
      lastX = event.clientX;
      lastY = event.clientY;
      setRotation();
    });
    const stop = () => { dragging = false; };
    stage.addEventListener("pointerup", stop);
    stage.addEventListener("pointercancel", stop);
    stage.querySelectorAll(".it3d-hotspot").forEach(button => {
      button.addEventListener("click", () => {
        detail.textContent = infoText(topic, Number(button.dataset.node));
      });
    });
    pause.addEventListener("click", () => {
      autoRotate = !autoRotate;
      const cube = object.querySelector(".it3d-cube");
      if (cube) cube.style.animationPlayState = autoRotate ? "running" : "paused";
      pause.textContent = autoRotate ? "Pause animation" : "Start animation";
    });
    reset.addEventListener("click", () => {
      rotX = -17;
      rotY = -25;
      setRotation();
      detail.textContent = "View reset. Select a numbered point to explore this lesson model.";
    });
    animate();
  }

  function infoText(topic, index) { return topics[topic].detail[index] || "Explore this lesson model."; }

  function renderScene() {
    const topic = detectTopic();
    slide.dataset.topic = topic || "";
    const existing = slide.querySelector("#lesson3D");
    if (!topic) {
      existing?.remove();
      activeTopic = "";
      return;
    }
    if (topic === activeTopic && existing) return;
    activeTopic = topic;
    existing?.remove();
    const lead = slide.querySelector(".lead");
    if (!lead) return;
    lead.insertAdjacentHTML("afterend", sceneHtml(topic));
    bindScene(topic);
  }

  function animate() {
    if (raf) cancelAnimationFrame(raf);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tick = time => {
      if (autoRotate && !dragging && time - previousFrame > 34 && document.visibilityState === "visible") {
        rotY += .16;
        setRotation();
        previousFrame = time;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
  }

  function initCardTilt() {
    if (slide.dataset.tiltReady === "true") return;
    slide.dataset.tiltReady = "true";
    slide.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse") return;
      const card = event.target.closest(".info-card, .content-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      card.style.transform = "perspective(850px) rotateX(" + ((.5 - py) * 4) + "deg) rotateY(" + ((px - .5) * 4) + "deg) translateY(-2px)";
      card.style.boxShadow = "0 12px 25px #173c5b16";
    });
    slide.addEventListener("pointerout", event => {
      const card = event.target.closest?.(".info-card, .content-card");
      if (!card || card.contains(event.relatedTarget)) return;
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  }

  function tutorHtml() {
    return '<button type="button" class="ai-tutor-launch" id="aiTutorLaunch" aria-expanded="false"><span class="ai-spark">✦</span> Ask AI Tutor</button>' +
      '<section class="ai-tutor-window" id="aiTutorWindow" aria-label="Grade 12 IT AI tutor" aria-hidden="true">' +
      '<header class="ai-tutor-header"><div class="ai-tutor-brand"><div class="ai-tutor-avatar">✦</div><div><b>Grade 12 IT Tutor</b><small>Unit 5 · AI learning assistant</small></div></div><button class="ai-tutor-close" id="aiTutorClose" type="button" aria-label="Close tutor">×</button></header>' +
      '<div class="ai-tutor-messages" id="aiTutorMessages"><div class="ai-msg assistant">Hello! I can explain this Unit 5 lesson, give examples, or quiz you. What would you like to understand?</div></div>' +
      '<div class="ai-tutor-chips"><button type="button" data-prompt="Explain this slide in simpler words.">Explain this slide</button><button type="button" data-prompt="Give me a real computer maintenance example.">Give an example</button><button type="button" data-prompt="Ask me three revision questions about this topic.">Quiz me</button></div>' +
      '<form class="ai-tutor-compose" id="aiTutorForm"><textarea id="aiTutorInput" rows="1" maxlength="1200" placeholder="Ask about this lesson..." aria-label="Ask the AI tutor"></textarea><button type="submit" class="ai-tutor-send" id="aiTutorSend">Send</button></form>' +
      '<div class="ai-tutor-status" id="aiTutorStatus">AI-generated answers · Do not enter private information.</div></section>';
  }

  const chatHistory = [];
  function addChatMessage(role, content) {
    const host = document.getElementById("aiTutorMessages");
    const bubble = document.createElement("div");
    bubble.className = "ai-msg " + role;
    bubble.textContent = content;
    host.appendChild(bubble);
    host.scrollTop = host.scrollHeight;
    return bubble;
  }

  function currentLessonContext() {
    const text = Array.from(slide.querySelectorAll(".section-kicker,h2,.lead,.teaching-explanation,.info-card,.content-card,.callout,.step"))
      .map(el => el.innerText || el.textContent || "").join("\n");
    return {
      section: slide.querySelector(".section-kicker")?.textContent?.trim() || "UNIT 5",
      title: slide.querySelector("h2")?.textContent?.trim() || "Unit 5 overview",
      content: text.slice(0, 4200)
    };
  }

  async function askTutor(question) {
    const input = document.getElementById("aiTutorInput");
    const send = document.getElementById("aiTutorSend");
    const status = document.getElementById("aiTutorStatus");
    const clean = String(question || "").trim();
    if (!clean || send.disabled) return;

    chatHistory.push({ role: "user", content: clean });
    addChatMessage("user", clean);
    input.value = "";
    send.disabled = true;
    send.textContent = "...";
    status.textContent = "Thinking about your Unit 5 question...";
    const pending = addChatMessage("assistant", "Thinking…");

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory.slice(-8), lessonContext: currentLessonContext() })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        let errorText = result.error || "The AI tutor could not answer right now.";
        if (response.status === 503) {
          errorText = "The tutor is displayed, but its AI model connection is not configured yet. Add AI_GATEWAY_API_KEY in Vercel Project Settings → Environment Variables, then redeploy the preview.";
        }
        throw new Error(errorText);
      }
      const answer = String(result.answer || "I could not generate an answer. Please try again.");
      pending.textContent = answer;
      chatHistory.push({ role: "assistant", content: answer });
      status.textContent = "AI Tutor · Focused on the current lesson.";
    } catch (error) {
      pending.textContent = error.message || "Connection error. Please try again.";
      status.textContent = "AI connection needs attention.";
    } finally {
      send.disabled = false;
      send.textContent = "Send";
      input.focus();
    }
  }

  function initTutor() {
    if (document.getElementById("aiTutorLaunch")) return;
    document.body.insertAdjacentHTML("beforeend", tutorHtml());
    const toggle = document.getElementById("aiTutorLaunch");
    const windowEl = document.getElementById("aiTutorWindow");
    function closeTutor() {
      windowEl.classList.remove("open");
      windowEl.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle.addEventListener("click", () => {
      windowEl.classList.toggle("open");
      const isOpen = windowEl.classList.contains("open");
      windowEl.setAttribute("aria-hidden", String(!isOpen));
      toggle.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) document.getElementById("aiTutorInput").focus();
    });
    document.getElementById("aiTutorClose").addEventListener("click", closeTutor);
    document.getElementById("aiTutorForm").addEventListener("submit", event => {
      event.preventDefault();
      askTutor(document.getElementById("aiTutorInput").value);
    });
    document.querySelectorAll(".ai-tutor-chips button").forEach(button => {
      button.addEventListener("click", () => askTutor(button.dataset.prompt));
    });
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeTutor(); });
  }

  function refresh() {
    renderScene();
    initCardTilt();
  }

  refresh();
  initTutor();
  const observer = new MutationObserver(refresh);
  observer.observe(slide, { childList: true, subtree: true });
  window.addEventListener("beforeunload", () => {
    observer.disconnect();
    if (raf) cancelAnimationFrame(raf);
  }, { once: true });
})();