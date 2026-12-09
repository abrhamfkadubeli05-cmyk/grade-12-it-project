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
      title: "Maintain computer hardware and cooling",
      description: "Watch a CPU cooling fan rotate, move air through the case and reveal how careful dust removal helps maintain cooling.",
      mark: "CPU", face: "COOLING FAN", tags: ["ROTATE", "AIRFLOW", "CLEAN"],
      detail: [
        "CPU fan: the motor rotates the blades to move air across the heat sink and help remove heat from the processor.",
        "Airflow: the fan moves air through the computer case; blocked vents and dust can reduce cooling performance.",
        "Maintenance: shut down and unplug the computer before cleaning. Use suitable compressed air carefully and prevent the fan from overspinning."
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
    if (topic === "hardware") return '<div class="it3d-fan-unit" aria-label="Animated CPU cooling fan"><div class="it3d-fan-housing"><div class="it3d-fan-blades"><i></i><i></i><i></i><i></i></div><b class="it3d-fan-hub"></b></div><span class="it3d-fan-label">CPU COOLING FAN</span></div><span class="it3d-airflow air-one"></span><span class="it3d-airflow air-two"></span><span class="it3d-airflow air-three"></span><span class="it3d-dust dust-one"></span><span class="it3d-dust dust-two"></span><span class="it3d-dust dust-three"></span><span class="it3d-token t2">AIRFLOW</span><span class="it3d-token t3">DUST CONTROL</span>';
    return '<span class="it3d-token t1">CPU</span><span class="it3d-token t2">NETWORK</span><span class="it3d-token t3">STORAGE</span>';
  }

  function sceneHtml(topic) {
    const info = topics[topic];
    const modelMarkup = topic === "hardware" ? "" : '<div class="it3d-cube">' +
            '<div class="it3d-face front"><small>' + info.face + '</small><span class="it3d-mark">' + info.mark + '</span><i class="it3d-face-line"></i><i class="it3d-face-line short"></i></div>' +
            '<div class="it3d-face back"><small>UNIT 05</small><b>GRADE 12</b><i class="it3d-face-line"></i></div>' +
            '<div class="it3d-face right"><small>MAINTAIN</small><b>01</b></div>' +
            '<div class="it3d-face left"><small>CHECK</small><b>02</b></div>' +
            '<div class="it3d-face top"><small>INFORMATION</small><b>TECHNOLOGY</b></div>' +
            '<div class="it3d-face bottom"><small>LEARN · TEST · VERIFY</small></div>' +
          '</div>';
    return '<section class="it3d-panel" id="lesson3D" aria-label="Interactive 3D model for this lesson">' +
      '<div class="it3d-stage" id="it3dStage" tabindex="0" aria-label="Drag to rotate the 3D model">' +
        '<div class="it3d-grid"></div><div class="it3d-ring"></div><div class="it3d-ring ring-two"></div><div class="it3d-floor"></div>' +
        '<div class="it3d-object" id="it3dObject">' + decorations(topic) +
          modelMarkup +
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
    const questionButtons = Array.from({ length: 30 }, (_, index) =>
      '<button class="question-number' + (index === 0 ? ' active' : '') + '" type="button" data-question="' + (index + 1) + '" onclick="goToQuestion(' + (index + 1) + ')" aria-label="Open question ' + (index + 1) + '">' + (index + 1) + '</button>'
    ).join("");
    return '<button type="button" class="ai-tutor-launch" id="aiTutorLaunch" aria-expanded="false"><span class="a-plus-mark">A<sup>+</sup></span><span>A⁺7.2</span></button>' +
      '<section class="ai-tutor-window open" id="aiTutorWindow" aria-label="A plus 7.2 AI assistant" aria-hidden="false">' +
      '<header class="ai-tutor-header">' +
        '<div class="ai-tutor-brand"><div class="ai-tutor-avatar"><span class="a-plus-mark">A<sup>+</sup></span></div><div><b>A⁺7.2 <em class="ai-recommended">Recommended</em></b><small>Your IT Learning Assistant</small></div></div>' +
        '<div class="ai-tutor-head-actions"><button class="ai-head-btn" id="aiTutorNew" type="button" title="New chat" aria-label="New chat">＋</button><button class="ai-head-btn" id="aiTutorHistoryToggle" type="button" title="Chat history" aria-label="Chat history">◷</button><button class="ai-head-btn" id="aiTutorExpand" type="button" title="Expand chat" aria-label="Expand chat">⤢</button><button class="ai-tutor-close" id="aiTutorClose" type="button" aria-label="Close assistant">×</button></div>' +
      '</header>' +
      '<button class="ai-about-lesson" id="aiTutorAbout" type="button"><span>ⓘ</span> About This Lesson <b>›</b></button>' +
      '<div class="ai-model-picker"><div class="ai-model-heading">Choose AI Model</div><div class="ai-model-grid">' +
        '<button class="ai-model-option selected" type="button" data-ai-model="aplus" aria-pressed="true"><b>A⁺7.2</b><small>Recommended</small></button>' +
        '<button class="ai-model-option" type="button" data-ai-model="gpt" aria-pressed="false"><b>◎ GPT-4o</b><small>OpenAI · not connected</small></button>' +
        '<button class="ai-model-option" type="button" data-ai-model="claude" aria-pressed="false"><b>✳ Claude</b><small>Anthropic · not connected</small></button>' +
        '<button class="ai-model-option" type="button" data-ai-model="gemini" aria-pressed="false"><b>✦ Gemini</b><small>Google · not connected</small></button>' +
      '</div></div>' +
      '<div class="ai-history-panel" id="aiTutorHistory" hidden><div class="ai-history-title">Recent conversations</div><div id="aiTutorHistoryList"></div></div>' +
      '<div class="ai-tutor-messages" id="aiTutorMessages"><div class="ai-msg assistant"><div class="ai-msg-text">Hello! I’m A⁺7.2. I know the lessons and learning materials on this website, and you can also ask me about other subjects. What would you like to explore?</div></div></div>' +
      '<div class="ai-tutor-chips"><button type="button" data-prompt="Explain the current slide in simple words.">Explain this slide</button><button type="button" data-prompt="Give me a practical example of this topic.">Give an example</button></div>' +
      '<div class="ai-tutor-voicebar"><span id="aiTutorVoiceStatus">Voice ready</span><label class="ai-auto-voice"><input type="checkbox" id="aiTutorAutoVoice"> Auto-read</label></div>' +
      '<div class="ai-image-preview" id="aiTutorImagePreview" hidden><img id="aiTutorPreviewImage" alt="Selected attachment"><button type="button" id="aiTutorRemoveImage" aria-label="Remove image">×</button></div>' +
      '<div class="ai-tutor-compose"><input id="aiTutorFile" type="file" accept="image/png,image/jpeg,image/webp" hidden><button type="button" class="ai-compose-tool" id="aiTutorAttach" title="Attach an image" aria-label="Attach an image">＋</button><textarea id="aiTutorInput" rows="1" maxlength="3000" placeholder="Ask A⁺7.2 anything..." aria-label="Ask A plus 7.2"></textarea><button type="button" class="ai-compose-tool ai-mic-btn" id="aiTutorMic" title="Speak your question" aria-label="Speak your question">🎙</button><button type="button" class="ai-tutor-send" id="aiTutorSend" aria-label="Send message">↑</button></div>' +
      '<div class="ai-tutor-status" id="aiTutorStatus">A⁺7.2 is active. Other model providers are displayed but are not connected.</div>' +
      '<section class="question-nav-widget" aria-label="Question navigator"><header><b>☷ Question Navigator</b><span id="questionNavCount">1 / 30</span></header><div class="question-number-grid">' + questionButtons + '</div></section>' +
      '</section>';
  }

  const chatHistory = [];
  let pendingImageData = "";
  let lastQuestion = "";
  let lastImageData = "";
  let autoVoice = false;
  let activeRecognition = null;
  let speaking = false;
  let lastAnswerButton = null;
  const historyStorageKey = "aplus72-chat-history-v1";

  function addChatMessage(role, content, imageData) {
    const host = document.getElementById("aiTutorMessages");
    const bubble = document.createElement("div");
    bubble.className = "ai-msg " + role;
    const text = document.createElement("div");
    text.className = "ai-msg-text";
    text.textContent = content;
    bubble.appendChild(text);
    if (imageData) {
      const image = document.createElement("img");
      image.className = "ai-msg-image";
      image.src = imageData;
      image.alt = "Image attached to the question";
      bubble.appendChild(image);
    }
    if (role === "assistant" && content && content !== "Thinking…") {
      const actions = document.createElement("div");
      actions.className = "ai-msg-actions";
      const listen = document.createElement("button");
      listen.type = "button";
      listen.textContent = "🔊 Listen";
      listen.addEventListener("click", () => {
        if (speaking) {
          window.speechSynthesis?.cancel();
          speaking = false;
          listen.textContent = "🔊 Listen";
        } else {
          speakAnswer(content, listen);
        }
      });
      const copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = "Copy";
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(content);
          copy.textContent = "Copied";
          setTimeout(() => { copy.textContent = "Copy"; }, 1400);
        } catch (_) {
          document.getElementById("aiTutorStatus").textContent = "Copy is unavailable in this browser.";
        }
      });
      const regenerate = document.createElement("button");
      regenerate.type = "button";
      regenerate.textContent = "Regenerate";
      regenerate.addEventListener("click", () => regenerateAnswer());
      actions.append(listen, copy, regenerate);
      bubble.appendChild(actions);
    }
    host.appendChild(bubble);
    host.scrollTop = host.scrollHeight;
    return bubble;
  }

  function speakAnswer(text, button) {
    if (!("speechSynthesis" in window)) {
      document.getElementById("aiTutorVoiceStatus").textContent = "Spoken answers are not supported by this browser.";
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(String(text || ""));
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onstart = () => {
      speaking = true;
      if (button) button.textContent = "■ Stop";
      document.getElementById("aiTutorVoiceStatus").textContent = "A⁺7.2 is speaking…";
    };
    utterance.onend = utterance.onerror = () => {
      speaking = false;
      if (button) button.textContent = "🔊 Listen";
      document.getElementById("aiTutorVoiceStatus").textContent = "Voice ready when you are";
    };
    window.speechSynthesis.speak(utterance);
  }

  function saveConversation() {
    if (!chatHistory.length) return;
    try {
      const stored = JSON.parse(localStorage.getItem(historyStorageKey) || "[]");
      const firstQuestion = chatHistory.find(item => item.role === "user")?.content || "New conversation";
      const record = { id: Date.now(), title: firstQuestion.slice(0, 58), messages: chatHistory.slice(-30), updatedAt: new Date().toISOString() };
      stored.unshift(record);
      localStorage.setItem(historyStorageKey, JSON.stringify(stored.slice(0, 20)));
    } catch (_) {}
  }

  function renderHistory() {
    const host = document.getElementById("aiTutorHistoryList");
    if (!host) return;
    let records = [];
    try { records = JSON.parse(localStorage.getItem(historyStorageKey) || "[]"); } catch (_) {}
    host.replaceChildren();
    if (!records.length) {
      const empty = document.createElement("p");
      empty.className = "ai-history-empty";
      empty.textContent = "Your saved conversations will appear here.";
      host.appendChild(empty);
      return;
    }
    records.forEach(record => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ai-history-item";
      button.textContent = record.title || "Conversation";
      button.addEventListener("click", () => {
        chatHistory.splice(0, chatHistory.length, ...(record.messages || []));
        document.getElementById("aiTutorMessages").replaceChildren();
        chatHistory.forEach(message => addChatMessage(message.role, message.content));
        document.getElementById("aiTutorHistory").hidden = true;
        document.getElementById("aiTutorStatus").textContent = "Conversation restored.";
      });
      host.appendChild(button);
    });
  }

  function flattenKnowledge(value, prefix, out) {
    if (value == null) return;
    if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
      out.push(prefix + ": " + String(value));
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => flattenKnowledge(item, prefix + " " + (index + 1), out));
    } else if (typeof value === "object") {
      Object.keys(value).forEach(key => {
        if (key === "image" || key === "video" || key === "youtube") {
          if (value[key]) out.push(prefix + " " + key + ": " + value[key]);
        } else flattenKnowledge(value[key], prefix + " " + key, out);
      });
    }
  }

  function websiteKnowledgeFor(question) {
    const base = window.APLUS_KNOWLEDGE_BASE;
    if (!base || !Array.isArray(base.slides)) return "";
    const words = String(question || "").toLowerCase().match(/[a-z0-9]{3,}/g) || [];
    const current = currentLessonContext();
    const docs = base.slides.map(item => {
      const out = [];
      flattenKnowledge(item.content, "Content", out);
      if (item.explanation) out.push("Slide explanation: " + item.explanation);
      const text = "Section: " + item.group + "\nSlide " + item.slideNumber + ": " + item.title + "\n" + (item.lead || "") + "\n" + out.join("\n");
      const lower = text.toLowerCase();
      const score = words.reduce((sum, word) => sum + (lower.includes(word) ? 1 : 0), 0) + (item.title === current.title ? 4 : 0);
      return { score, text };
    }).sort((a, b) => b.score - a.score);
    const assessment = "ASSESSMENT AND QUIZ CONTENT:\n" + JSON.stringify(base.assessment || {});
    const members = "GROUP PRESENTATION INFORMATION:\n" + JSON.stringify(base.groupMembers || []);
    const selected = docs.filter((doc, index) => doc.score > 0 || index < 2).slice(0, 5).map(doc => doc.text);
    return (selected.join("\n\n---\n\n") + "\n\n" + assessment + "\n\n" + members).slice(0, 10500);
  }

  function currentLessonContext() {
    const text = Array.from(slide.querySelectorAll(".section-kicker,h2,.lead,.teaching-explanation,.info-card,.content-card,.callout,.step,.quiz,.reference"))
      .map(el => el.innerText || el.textContent || "").join("\n");
    return {
      section: slide.querySelector(".section-kicker")?.textContent?.trim() || "Unit 5",
      title: slide.querySelector("h2")?.textContent?.trim() || "Unit 5 overview",
      content: text.slice(0, 3600)
    };
  }

  async function askTutor(question, imageData, isRegenerate) {
    const input = document.getElementById("aiTutorInput");
    const send = document.getElementById("aiTutorSend");
    const status = document.getElementById("aiTutorStatus");
    const clean = String(question || "").trim();
    if ((!clean && !imageData) || send.disabled) return;
    if (!isRegenerate) {
      chatHistory.push({ role: "user", content: clean || "Please explain the attached image." });
      addChatMessage("user", clean || "Please explain the attached image.", imageData);
      lastQuestion = clean || "Please explain the attached image.";
      lastImageData = imageData || "";
    } else {
      chatHistory.push({ role: "user", content: clean });
    }
    input.value = "";
    pendingImageData = "";
    document.getElementById("aiTutorImagePreview").hidden = true;
    send.disabled = true;
    send.textContent = "…";
    status.textContent = "A⁺7.2 is thinking…";
    const pending = addChatMessage("assistant", "Thinking…");
    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: chatHistory.slice(-10),
          lessonContext: currentLessonContext(),
          knowledgeContext: websiteKnowledgeFor(clean),
          imageData: imageData || ""
        })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        let errorText = result.error || "A⁺7.2 could not answer right now.";
        if (response.status === 503) errorText = "The A⁺7.2 interface is ready, but the AI connection needs an AI_GATEWAY_API_KEY in Vercel Environment Variables before it can answer.";
        throw new Error(errorText);
      }
      const answer = String(result.answer || "I could not generate an answer. Please try again.");
      pending.querySelector(".ai-msg-text").textContent = answer;
      pending.classList.remove("pending");
      const actions = document.createElement("div");
      actions.className = "ai-msg-actions";
      const listen = document.createElement("button");
      listen.type = "button";
      listen.textContent = "🔊 Listen";
      listen.addEventListener("click", () => {
        if (speaking) { window.speechSynthesis?.cancel(); speaking = false; listen.textContent = "🔊 Listen"; }
        else speakAnswer(answer, listen);
      });
      const copy = document.createElement("button");
      copy.type = "button";
      copy.textContent = "Copy";
      copy.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(answer); copy.textContent = "Copied"; setTimeout(() => copy.textContent = "Copy", 1400); }
        catch (_) { status.textContent = "Copy is unavailable in this browser."; }
      });
      const again = document.createElement("button");
      again.type = "button";
      again.textContent = "Regenerate";
      again.addEventListener("click", regenerateAnswer);
      actions.append(listen, copy, again);
      pending.appendChild(actions);
      chatHistory.push({ role: "assistant", content: answer });
      saveConversation();
      status.textContent = "A⁺7.2 · Website-aware and ready for any subject.";
      if (autoVoice) speakAnswer(answer, listen);
    } catch (error) {
      pending.querySelector(".ai-msg-text").textContent = error.message || "Connection error. Please try again.";
      status.textContent = "AI connection needs attention.";
    } finally {
      send.disabled = false;
      send.textContent = "↑";
      input.focus();
    }
  }

  function regenerateAnswer() {
    if (!lastQuestion) return;
    const last = chatHistory[chatHistory.length - 1];
    if (last && last.role === "assistant") chatHistory.pop();
    if (last && last.role === "user") chatHistory.pop();
    askTutor(lastQuestion, lastImageData, true);
  }

  function startVoiceInput() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const status = document.getElementById("aiTutorVoiceStatus");
    if (!Recognition) {
      status.textContent = "Voice input is not supported in this browser. You can still type.";
      return;
    }
    if (activeRecognition) {
      activeRecognition.stop();
      activeRecognition = null;
      status.textContent = "Voice input stopped.";
      return;
    }
    const recognition = new Recognition();
    activeRecognition = recognition;
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.onstart = () => status.textContent = "Listening… speak your question.";
    recognition.onresult = event => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) transcript += event.results[i][0].transcript;
      document.getElementById("aiTutorInput").value = transcript;
    };
    recognition.onerror = () => status.textContent = "Microphone unavailable or permission denied.";
    recognition.onend = () => { activeRecognition = null; if (status.textContent === "Listening… speak your question.") status.textContent = "Voice ready when you are"; };
    recognition.start();
  }

  function initTutor() {
    if (document.getElementById("aiTutorWindow")) return;
    document.body.insertAdjacentHTML("beforeend", tutorHtml());
    const toggle = document.getElementById("aiTutorLaunch");
    const windowEl = document.getElementById("aiTutorWindow");
    toggle.style.display = "none";
    toggle.setAttribute("aria-expanded", "true");
    function closeTutor() {
      windowEl.classList.remove("open");
      windowEl.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      toggle.style.display = "flex";
      window.speechSynthesis?.cancel();
      speaking = false;
    }
    toggle.addEventListener("click", () => {
      windowEl.classList.toggle("open");
      const isOpen = windowEl.classList.contains("open");
      windowEl.setAttribute("aria-hidden", String(!isOpen));
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.style.display = isOpen ? "none" : "flex";
      if (isOpen) document.getElementById("aiTutorInput").focus();
    });
    document.getElementById("aiTutorClose").addEventListener("click", closeTutor);
    document.getElementById("aiTutorAbout").addEventListener("click", () => {
      const lessonTitle = document.getElementById("topTitle")?.textContent || "the current Grade 12 IT lesson";
      askTutor("Give me an overview of " + lessonTitle + " using the lesson content on this website.", "", false);
    });
    document.querySelectorAll("[data-ai-model]").forEach(button => {
      button.addEventListener("click", () => {
        const model = button.dataset.aiModel;
        if (model !== "aplus") {
          document.getElementById("aiTutorStatus").textContent = button.querySelector("b").textContent.trim() + " is shown as a model option, but its provider is not connected. A⁺7.2 remains the active assistant.";
          return;
        }
        document.querySelectorAll("[data-ai-model]").forEach(option => {
          option.classList.toggle("selected", option === button);
          option.setAttribute("aria-pressed", String(option === button));
        });
        document.getElementById("aiTutorStatus").textContent = "A⁺7.2 is selected and ready.";
      });
    });
    document.getElementById("aiTutorExpand").addEventListener("click", event => {
      windowEl.classList.toggle("expanded");
      const expanded = windowEl.classList.contains("expanded");
      event.currentTarget.textContent = expanded ? "⤡" : "⤢";
      event.currentTarget.title = expanded ? "Restore chat size" : "Expand chat";
    });
    document.getElementById("aiTutorNew").addEventListener("click", () => {
      saveConversation();
      chatHistory.length = 0;
      lastQuestion = "";
      lastImageData = "";
      document.getElementById("aiTutorMessages").replaceChildren();
      addChatMessage("assistant", "New conversation started. I’m A⁺7.2—ask me about this website or any other subject.");
      document.getElementById("aiTutorHistory").hidden = true;
    });
    document.getElementById("aiTutorHistoryToggle").addEventListener("click", () => {
      const panel = document.getElementById("aiTutorHistory");
      panel.hidden = !panel.hidden;
      if (!panel.hidden) renderHistory();
    });
    document.getElementById("aiTutorAutoVoice").addEventListener("change", event => {
      autoVoice = event.target.checked;
      document.getElementById("aiTutorVoiceStatus").textContent = autoVoice ? "Automatic spoken answers enabled." : "Automatic spoken answers disabled.";
    });
    document.getElementById("aiTutorMic").addEventListener("click", startVoiceInput);
    document.getElementById("aiTutorAttach").addEventListener("click", () => document.getElementById("aiTutorFile").click());
    document.getElementById("aiTutorFile").addEventListener("change", event => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (!["image/png", "image/jpeg", "image/webp"].includes(file.type) || file.size > 2.5 * 1024 * 1024) {
        document.getElementById("aiTutorStatus").textContent = "Choose a PNG, JPG or WebP image smaller than 2.5 MB.";
        event.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        pendingImageData = String(reader.result || "");
        document.getElementById("aiTutorPreviewImage").src = pendingImageData;
        document.getElementById("aiTutorImagePreview").hidden = false;
      };
      reader.readAsDataURL(file);
    });
    document.getElementById("aiTutorRemoveImage").addEventListener("click", () => {
      pendingImageData = "";
      document.getElementById("aiTutorFile").value = "";
      document.getElementById("aiTutorImagePreview").hidden = true;
    });
    document.getElementById("aiTutorSend").addEventListener("click", () => {
      askTutor(document.getElementById("aiTutorInput").value, pendingImageData, false);
    });
    document.getElementById("aiTutorInput").addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        askTutor(document.getElementById("aiTutorInput").value, pendingImageData, false);
      }
    });
    document.querySelectorAll(".ai-tutor-chips button").forEach(button => {
      button.addEventListener("click", () => askTutor(button.dataset.prompt, "", false));
    });
    window.updateQuestionNavigator?.(1);
    document.addEventListener("keydown", event => { if (event.key === "Escape") closeTutor(); });
    renderHistory();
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