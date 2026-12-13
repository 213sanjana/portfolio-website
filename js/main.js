(function () {
  "use strict";

  const themeToggle = document.getElementById("themeToggle");
  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeToggle) {
      themeToggle.textContent = theme === "dark" ? "Light" : "Dark blue";
      themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark blue theme");
    }
    try { localStorage.setItem("portfolio-theme", theme); } catch (_) {}
  }
  let savedTheme = "light";
  try { savedTheme = localStorage.getItem("portfolio-theme") || "light"; } catch (_) {}
  setTheme(savedTheme === "dark" ? "dark" : "light");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  }

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  function setNav(open) {
    navLinks.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  navToggle.addEventListener("click", () => {
    setNav(!navLinks.classList.contains("open"));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNav(false));
  });

  const navAnchors = [...navLinks.querySelectorAll('a[href^="#"]')];
  const sections = [...document.querySelectorAll("main section[id]")];
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navAnchors.forEach((anchor) => {
        const on = anchor.getAttribute("href") === `#${visible.target.id}`;
        anchor.classList.toggle("active", on);
        if (on) anchor.setAttribute("aria-current", "true");
        else anchor.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-18% 0px -55% 0px", threshold: [0.15, 0.4] }
  );
  sections.forEach((section) => sectionObserver.observe(section));

  let lastFocus = null;
  const pageRoots = () => document.querySelectorAll("body > header, main, body > footer");

  function openModal(id, trigger) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = trigger || document.activeElement;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    modal.classList.add("open");
    document.body.classList.add("lock");
    pageRoots().forEach((el) => {
      el.inert = true;
    });
    const closeButton = modal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.querySelectorAll("video").forEach(video => video.pause());
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    modal.classList.remove("open");
    document.body.classList.remove("lock");
    pageRoots().forEach((el) => {
      el.inert = false;
    });
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  const PROJECTS = {
    rlNavigation: {
      title: "Reinforcement Learning-Based Robot Navigation",
      subtitle: "AUTONOMOUS ROBOTICS · REINFORCEMENT LEARNING · ROS 2",
      overview: ["A robotics project focused on developing and evaluating reinforcement learning-based navigation for a simulated Clearpath Jackal J100 using ROS 2 Humble and Gazebo Fortress. GridWorld is used to develop PPO, DQN, Q-learning, behavioral cloning, and A*, then a PPO policy drives the Jackal from a 40-dimensional LiDAR and state observation with continuous linear and angular velocity commands."],
      features: [
        { icon: "gear", text: "Multiple Reinforcement Learning Algorithms", description: "Q-Learning, DQN, Double DQN, behavioral cloning, PPO, and curriculum PPO, compared with A*." },
        { icon: "image", text: "40-Dimensional LiDAR Observation Interface", description: "36 LiDAR sectors plus goal distance, heading, and velocity." },
        { icon: "gear", text: "ROS 2 and Gazebo integration", description: "Jackal bringup and evaluation on ROS 2 Humble and Gazebo Fortress." },
        { icon: "phone", text: "Multi-Environment Navigation", description: "Warehouse, obstacle, aisle, café, ground, and open Gazebo worlds." },
        { icon: "lock", text: "Motion control and safety", description: "Collision detection, episode termination, and live-authorization before velocity commands." },
        { icon: "gear", text: "Classical and learning-based path planning", description: "A* in GridWorld plus a separate Nav2 café demonstration." }
      ],
      tech: [],
      techGroups: [
        { title: "Programming & ML", items: ["Python", "PyTorch", "Stable-Baselines3", "Gymnasium"] },
        { title: "Robotics & Simulation", items: ["ROS 2 Humble", "Gazebo Fortress", "Clearpath Jackal J100"] },
        { title: "Algorithms & Perception", items: ["PPO", "DQN", "Double DQN", "Q-Learning", "A*", "LiDAR"] }
      ],
      video: "", images: ["", "", "", ""], github: "https://github.com/213sanjana/Reinforcement-Learning-Based-Robot-Navigation", demo: "", award: null
    },
    liftassist: {
      title: "LiftAssist",
      subtitle: "An Assistive Mechatronic System for Load Handling and Transporting Goods.",
      overview: ["LiftAssist is a compact, semi-automated mechatronic prototype that helps workers lift and transport milk cans and vegetable crates. It combines powered mobility, adjustable gripping and lifting for small-scale agricultural, dairy, and industrial settings."],
      features: [
        { icon: "gear", text: "Powered Mobility" },
        { icon: "lock", text: "Adjustable Gripping" },
        { icon: "phone", text: "Vertical Lifting" },
        { icon: "image", text: "Strong supporting structure" }
      ],
      tech: ["Raspberry Pi", "Python", "TB6600", "HX711", "Firebase"],
      video: "Video/liftassist-demo1.mp4", poster: "images/liftassist-video-thumbnail.jpg", images: ["images/liftassist-1.jpg", "images/liftassist-2.PNG", "", "images/liftassist-3.jpg"], github: false, demo: "",
      report: "documents/LiftAssist_Report.pdf",
      award: {
        title: "LiftAssist received the Overall Best Project Award at Ignited Innovators of India",
        program: "i2i Project Competition, hosted by COEP in association with EATON",
        certificate: "",
        certificateUrl: "documents/i2i_Sanjana_Certificate.pdf",
        linkText: "Read news coverage",
        linkUrl: "https://timesofindia.indiatimes.com/city/pune/homegrown-innovations-shine-in-coeps-i2i-programme-12-finalists-from-rural-colleges-felicated/articleshow/118793647.cms"
      }
    },
    amr: {
      title: "AMR – Autonomous Mobile Robot",
      subtitle: "AUTONOMOUS ROBOTICS · ROS 2 · SLAM · MOBILE ROBOT DEVELOPMENT",
      overview: ["Designed and developed an Autonomous Mobile Robot (AMR), covering the complete development workflow from CAD design and simulation to physical hardware implementation. The project integrated ROS 2, Navigation2, SLAM, Gazebo and RViz for robot modelling, mapping, localization and autonomous navigation. Computer vision using OpenCV and embedded hardware concepts were also incorporated into the development process. The project progressed from simulation to physical hardware deployment, demonstrating the integration of robotics software, mechanical design and embedded systems."],
      features: [
        { icon: "gear", text: "Robot CAD Design", description: "Mechanical design and robot development using Fusion 360." },
        { icon: "image", text: "Robot Visualization", description: "Robot modelling and visualization using ROS 2 and RViz." },
        { icon: "image", text: "SLAM Mapping", description: "Environment mapping and localization." },
        { icon: "phone", text: "Autonomous Navigation", description: "Path planning and navigation using Nav2." },
        { icon: "image", text: "Computer Vision", description: "Image processing and vision-based development using OpenCV." },
        { icon: "lock", text: "Autonomous Docking", description: "Automated docking functionality for the mobile robot." }
      ],
      tech: [],
      techGroups: [
        { title: "Robotics & Middleware", items: ["ROS2", "Nav2", "SLAM", "Rviz"] },
        { title: "Simulation & Visualization", items: ["Gazebo", "Rviz"] },
        { title: "Computer Vision & Embedded Systems", items: ["OpenCV", "Hardware Integration"] },
        { title: "Design & Development Tools", items: ["Fusion 360", "Docker", "Github"] }
      ],
      video: "", images: ["", "", "", ""], github: "", demo: "", award: null
    }
  };

  const ICONS = {
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="1.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 9"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5.5v13l11-6.5z"/></svg>',
    cert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 9h8M8 12h5"/><path d="M9 16l-1 5 4-2 4 2-1-5"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>'
  };

  const projectModal = document.getElementById("projectModal");
  const modalBox = document.getElementById("modalBox");
  let mediaItems = [];
  let mediaIndex = 0;
  let currentProject = null;
  const el = id => document.getElementById(id);
  const mk = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const withIcon = name => {
    const template = document.createElement("template");
    template.innerHTML = ICONS[name];
    return template.content.firstElementChild;
  };

  function renderStage() {
    const item = mediaItems[mediaIndex];
    const stage = el("mStageInner");
    stage.replaceChildren();
    const activeCard = mk("div", "m-carousel-active");
    for (const offset of [-1, 1]) {
      const adjacentIndex = (mediaIndex + offset + mediaItems.length) % mediaItems.length;
      const adjacent = mediaItems[adjacentIndex];
      const preview = mk("div", `m-carousel-preview ${offset < 0 ? "is-previous" : "is-next"}`);
      preview.setAttribute("aria-hidden", "true");
      const previewSrc = adjacent.type === "video" ? currentProject.poster : adjacent.src;
      if (previewSrc) {
        const image = mk("img"); image.src = previewSrc; image.alt = ""; preview.append(image);
      } else {
        const placeholder = mk("div", "m-placeholder");
        placeholder.append(withIcon(adjacent.type === "video" ? "play" : "image"));
        preview.append(placeholder);
      }
      stage.append(preview);
    }
    stage.append(activeCard);
    el("mCounter").textContent = `${mediaIndex + 1} / ${mediaItems.length}`;
    if (item.type === "video") {
      if (item.src) {
        const video = mk("video");
        video.controls = true;
        video.preload = "metadata";
        if (currentProject.poster) video.poster = currentProject.poster;
        video.src = item.src;
        activeCard.append(video);
      } else {
        const placeholder = mk("div", "m-placeholder");
        const play = mk("div", "m-play");
        play.append(withIcon("play"));
        placeholder.append(play, mk("span", "", "Demo video"));
        activeCard.append(placeholder);
      }
    } else if (item.src) {
      const image = mk("img");
      image.src = item.src;
      image.alt = `${currentProject.title} — image ${item.n}`;
      image.addEventListener("click", () => goTo(mediaIndex + 1));
      activeCard.append(image);
    } else {
      const placeholder = mk("div", "m-placeholder");
      placeholder.append(withIcon("image"), mk("span", "", `Image ${item.n} placeholder`));
      activeCard.append(placeholder);
    }
    for (const offset of [-1, 1]) {
      const arrow = mk("button", `m-carousel-arrow ${offset < 0 ? "is-previous" : "is-next"}`, offset < 0 ? "‹" : "›");
      arrow.type = "button";
      arrow.setAttribute("aria-label", offset < 0 ? "Previous image or video" : "Next image or video");
      arrow.addEventListener("click", () => {
        goTo(mediaIndex + offset);
        stage.querySelector(`.m-carousel-arrow.${offset < 0 ? "is-previous" : "is-next"}`).focus();
      });
      stage.append(arrow);
    }
    el("mThumbs").querySelectorAll(".m-thumb").forEach((thumb, index) => thumb.classList.toggle("active", index === mediaIndex));
  }

  function goTo(index) {
    if (!mediaItems.length) return;
    const video = el("mStageInner").querySelector("video");
    if (video) video.pause();
    const direction = index >= mediaIndex ? 1 : -1;
    mediaIndex = (index + mediaItems.length) % mediaItems.length;
    renderStage();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const stage = el("mStageInner");
      stage.querySelector(".m-carousel-active").animate([
        { transform: `translateX(${direction * 65}%) scale(.88)`, opacity: 0 },
        { transform: "translateX(0) scale(1)", opacity: 1 }
      ], { duration: 420, easing: "cubic-bezier(.22,.61,.36,1)" });
      stage.querySelectorAll(".m-carousel-preview").forEach(preview => {
        preview.animate([
          { transform: `translateX(${direction * 35}%)`, opacity: 0 },
          { transform: "translateX(0)", opacity: .4 }
        ], { duration: 420, easing: "cubic-bezier(.22,.61,.36,1)" });
      });
    }
  }

  function fillModal(project) {
    currentProject = project;
    projectModal.classList.toggle("is-liftassist", project === PROJECTS.liftassist);
    projectModal.classList.toggle("is-rl-navigation", project === PROJECTS.rlNavigation);
    projectModal.classList.toggle("is-amr", project === PROJECTS.amr);
    el("mTitle").textContent = project.title;
    el("mSubtitle").textContent = project.subtitle || "";
    el("mOverview").previousElementSibling.textContent = "Overview";
    el("mOverview").replaceChildren(...project.overview.map(text => mk("p", "", text)));
    el("mFeatures").replaceChildren(...project.features.map(feature => {
      const item = mk("li");
      if (feature.description) {
        const copy = mk("div", "m-feature-copy");
        copy.append(mk("strong", "", feature.text), mk("p", "", feature.description));
        item.append(withIcon(feature.icon), copy);
      } else item.append(withIcon(feature.icon), mk("span", "", feature.text));
      return item;
    }));
    if (project.techGroups) {
      el("mTech").replaceChildren(...project.techGroups.map(group => {
        const section = mk("div", "m-tech-group");
        const tags = mk("div", "m-tech-group-tags");
        tags.append(...group.items.map(text => mk("span", "tag", text)));
        section.append(mk("div", "m-tech-group-title", group.title), tags);
        return section;
      }));
    } else {
      el("mTech").replaceChildren(...project.tech.map(text => mk("span", "tag", text)));
    }
    const reportLink = el("mReportLink");
    reportLink.hidden = !project.report;
    if (project.report) reportLink.href = project.report;

    const links = el("mLinks");
    links.replaceChildren();
    if (project.github !== false) {
      const github = mk("a", "m-icon-btn");
      github.append(withIcon("github"));
      github.href = project.github || "#";
      github.setAttribute("aria-label", "GitHub repository");
      github.target = "_blank";
      github.rel = "noopener";
      links.append(github);
    }
    if (project.demo) {
      const demo = mk("a", "m-icon-btn");
      demo.append(withIcon("ext"));
      demo.href = project.demo;
      demo.setAttribute("aria-label", "View project");
      demo.target = "_blank";
      demo.rel = "noopener noreferrer";
      links.append(demo);
    }

    mediaItems = project.images.map((src, index) => ({ type: "image", src, n: index + 1 })).concat([{ type: "video", src: project.video }]);
    mediaIndex = 0;
    const thumbs = el("mThumbs");
    thumbs.replaceChildren();
    mediaItems.forEach((item, index) => {
      const button = mk("button", "m-thumb");
      button.type = "button";
      if (item.type === "video") {
        button.setAttribute("aria-label", "Show demo video");
        if (project.poster) {
          const image = mk("img"); image.src = project.poster; image.alt = ""; image.loading = "lazy"; button.append(image);
        } else button.append(withIcon("play"));
      } else {
        button.setAttribute("aria-label", `Show image ${item.n}`);
        if (item.src) {
          const image = mk("img"); image.src = item.src; image.alt = ""; image.loading = "lazy"; button.append(image);
        } else button.append(withIcon("image"));
      }
      button.addEventListener("click", () => goTo(index));
      thumbs.append(button);
    });
    renderStage();

    const award = el("mAward");
    if (project.award) {
      award.hidden = false;
      el("mAwardTitle").textContent = project.award.title;
      el("mAwardSub").textContent = project.award.program || "";
      const certificate = el("mCert");
      certificate.replaceChildren();
      if (project.award.certificate) {
        const image = mk("img"); image.src = project.award.certificate; image.alt = "Certificate"; certificate.append(image);
      } else {
        certificate.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3h8v6a4 4 0 0 1-8 0V3zM8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4M12 13v5m-4 3h8m-7-3h6v3"/></svg>';
        certificate.setAttribute("role", "img");
        certificate.setAttribute("aria-label", "Trophy");
      }
      const awardLink = el("mAwardLink");
      awardLink.replaceChildren();
      if (project.award.linkText) {
        awardLink.href = project.award.linkUrl || "#";
        awardLink.hidden = false;
        awardLink.append(withIcon("ext"), document.createTextNode(project.award.linkText));
      } else awardLink.hidden = true;
      const certificateLink = el("mCertificateLink");
      certificateLink.hidden = !project.award.certificateUrl;
      if (project.award.certificateUrl) certificateLink.href = project.award.certificateUrl;
    } else award.hidden = true;
  }

  function fitPanel(panel) {
    const content = panel.querySelector(".m-left-content");
    content.style.zoom = "1";
    const style = getComputedStyle(panel);
    const outcome = panel.querySelector(".m-development-outcome");
    const available = panel.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom) - (outcome?.offsetHeight ? outcome.offsetHeight + 16 : 0);
    const fits = () => content.getBoundingClientRect().height <= available - 2;
    if (fits()) return 1;
    let low = .1, high = 1;
    for (let step = 0; step < 12; step++) {
      const candidate = (low + high) / 2;
      content.style.zoom = String(candidate);
      if (fits()) low = candidate; else high = candidate;
    }
    content.style.zoom = String(low);
    return low;
  }

  function fitProjectContent() {
    if (!projectModal.classList.contains("open")) return;
    const panel = projectModal.querySelector(".modal-left");
    const content = panel.querySelector(".m-left-content");
    content.style.zoom = "1";
    if (window.innerWidth <= 820) return;
    const ownScale = fitPanel(panel);
    if (!projectModal.classList.contains("is-rl-navigation") && !projectModal.classList.contains("is-amr")) return;
    // Measure LiftAssist at this exact viewport, even if it hasn't been opened.
    const reference = projectModal.cloneNode(true);
    reference.classList.remove("is-rl-navigation", "is-amr");
    reference.classList.add("is-liftassist");
    reference.style.visibility = "hidden";
    reference.style.pointerEvents = "none";
    reference.setAttribute("aria-hidden", "true");
    reference.inert = true;
    const project = PROJECTS.liftassist;
    reference.querySelector("#mTitle").textContent = project.title;
    reference.querySelector("#mSubtitle").textContent = project.subtitle;
    reference.querySelector("#mOverview").replaceChildren(...project.overview.map(text => mk("p", "", text)));
    reference.querySelector("#mFeatures").replaceChildren(...project.features.map(feature => {
      const item = mk("li"); item.append(withIcon(feature.icon), mk("span", "", feature.text)); return item;
    }));
    reference.querySelector("#mTech").replaceChildren(...project.tech.map(text => mk("span", "tag", text)));
    reference.querySelector("#mReportLink").hidden = false;
    document.body.append(reference);
    try {
      const sharedScale = fitPanel(reference.querySelector(".modal-left"));
      content.style.zoom = String(Math.min(ownScale, sharedScale));
    } finally { reference.remove(); }
  }
  new ResizeObserver(() => requestAnimationFrame(fitProjectContent)).observe(modalBox);
  window.addEventListener("resize", () => requestAnimationFrame(fitProjectContent));

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const project = PROJECTS[button.dataset.project];
      if (!project) return;
      fillModal(project);
      openModal("projectModal", button);
      requestAnimationFrame(fitProjectContent);
      modalBox.focus();
      projectModal.querySelector(".modal-left").scrollTop = 0;
      projectModal.querySelector(".modal-right").scrollTop = 0;
    });
  });

  el("mAwardSectionLink").addEventListener("click", event => {
    event.preventDefault();
    closeModal(projectModal);
    const section = el("liftassist-award");
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
    section.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
    history.replaceState(null, "", "#liftassist-award");
  });

  projectModal.addEventListener("click", event => {
    if (event.target === projectModal) closeModal(projectModal);
  });
  document.addEventListener("keydown", event => {
    if (!projectModal.classList.contains("open")) return;
    if (event.key === "ArrowRight") goTo(mediaIndex + 1);
    if (event.key === "ArrowLeft") goTo(mediaIndex - 1);
  });

  const developmentSlides = [...el("developmentSlides").querySelectorAll("figure")];
  let developmentIndex = 0;
  function showDevelopmentSlide(offset = 0) {
    developmentSlides[developmentIndex].querySelectorAll("video").forEach(video => video.pause());
    developmentIndex = (developmentIndex + offset + developmentSlides.length) % developmentSlides.length;
    developmentSlides.forEach((slide, index) => { slide.hidden = index !== developmentIndex; });
    el("developmentCounter").textContent = `${developmentIndex + 1} / ${developmentSlides.length}`;
    if (offset && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      developmentSlides[developmentIndex].animate([
        { transform: `translateX(${offset * 25}px)`, opacity: 0 },
        { transform: "translateX(0)", opacity: 1 }
      ], { duration: 250, easing: "ease-out" });
    }
  }
  el("developmentPrevious").addEventListener("click", () => showDevelopmentSlide(-1));
  el("developmentNext").addEventListener("click", () => showDevelopmentSlide(1));
  showDevelopmentSlide();

  const awardImages = [
    { src: "images/liftassist-3.jpg", alt: "LiftAssist award image 1" },
    { src: "images/liftassist-1.jpg", alt: "LiftAssist prototype" },
    { src: "images/liftassist-6.jpg", alt: "LiftAssist award image 2" },
    { src: "images/liftassist-4.jpeg", alt: "LiftAssist award image 3" },
    { src: "images/liftassist-5.jpg", alt: "LiftAssist award image 4" },
    { src: "images/liftassist-i2i-certificate.jpg", alt: "i2i Best Project award certificate" }
  ];
  let awardImageIndex = 0;
  function renderAwardCarousel(direction = 0) {
    const stage = el("awardCarousel");
    stage.replaceChildren();
    for (const offset of [-1, 0, 1]) {
      const item = awardImages[(awardImageIndex + offset + awardImages.length) % awardImages.length];
      const card = mk("div", offset === 0 ? "m-carousel-active" : `m-carousel-preview ${offset < 0 ? "is-previous" : "is-next"}`);
      if (item.src) {
        const image = mk("img"); image.src = item.src; image.alt = offset === 0 ? item.alt : "";
        card.append(image);
      } else {
        const placeholder = mk("div", "award-image-placeholder");
        placeholder.append(withIcon("image"), mk("span", "", item.alt));
        card.append(placeholder);
      }
      if (offset !== 0) card.setAttribute("aria-hidden", "true");
      stage.append(card);
    }
    for (const offset of [-1, 1]) {
      const button = mk("button", `m-carousel-arrow ${offset < 0 ? "is-previous" : "is-next"}`, offset < 0 ? "‹" : "›");
      button.type = "button";
      button.setAttribute("aria-label", offset < 0 ? "Previous award image" : "Next award image");
      button.addEventListener("click", () => {
        awardImageIndex = (awardImageIndex + offset + awardImages.length) % awardImages.length;
        renderAwardCarousel(offset);
        stage.querySelector(`.m-carousel-arrow.${offset < 0 ? "is-previous" : "is-next"}`).focus();
      });
      stage.append(button);
    }
    el("awardThumbnails").querySelectorAll("button").forEach((button, index) => {
      button.classList.toggle("active", index === awardImageIndex);
      button.setAttribute("aria-current", index === awardImageIndex ? "true" : "false");
    });
    el("awardCarouselCaption").textContent = `${awardImageIndex + 1} / ${awardImages.length} · ${awardImages[awardImageIndex].alt}`;
    if (direction && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.querySelector(".m-carousel-active").animate([
        { transform: `translateX(${direction * 65}%) scale(.88)`, opacity: 0 },
        { transform: "translateX(0) scale(1)", opacity: 1 }
      ], { duration: 420, easing: "cubic-bezier(.22,.61,.36,1)" });
    }
  }
  awardImages.forEach((item, index) => {
    const button = mk("button", "award-thumb");
    button.type = "button";
    button.setAttribute("aria-label", `Show ${item.alt}`);
    if (item.src) {
      const image = mk("img"); image.src = item.src; image.alt = ""; button.append(image);
    } else button.append(withIcon("image"));
    button.addEventListener("click", () => {
      const direction = index >= awardImageIndex ? 1 : -1;
      awardImageIndex = index;
      renderAwardCarousel(direction);
    });
    el("awardThumbnails").append(button);
  });
  renderAwardCarousel();
  document.addEventListener("keydown", event => {
    if (!el("awardModal").classList.contains("open")) return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    awardImageIndex = (awardImageIndex + direction + awardImages.length) % awardImages.length;
    renderAwardCarousel(direction);
  });

  el("awardViewProject").addEventListener("click", () => {
    closeModal(el("awardModal"));
    window.location.href = "liftassist.html";
  });

  document.querySelectorAll("[data-open-modal]").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.openModal, button));
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.closest(".modal")));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const open = document.querySelector(".modal:not([hidden])");
    if (open) {
      closeModal(open);
      return;
    }
    setNav(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") return;
    const modal = document.querySelector(".modal:not([hidden])");
    if (!modal) return;
    const items = [...modal.querySelectorAll('button, a[href], input, select, textarea, [tabindex="0"]')].filter(el => !el.disabled && !el.hidden && el.offsetParent !== null);
    const first = items[0], last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modalBox)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  window.matchMedia("(min-width: 881px)").addEventListener("change", () => setNav(false));

  const canvas = document.getElementById("robotCanvas");
  const poseReadout = document.getElementById("poseReadout");
  if (!canvas || !canvas.getContext) return;

  const ctx = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const outer = [
    [0.28, 0.28],
    [3.82, 0.28],
    [3.82, 3.82],
    [0.28, 3.82],
  ];
  const box = { x: 1.58, y: 1.5, w: 0.95, h: 0.95 };
  const waypoints = [
    { x: 0.85, y: 0.82 },
    { x: 3.05, y: 0.9 },
    { x: 3.12, y: 3.15 },
    { x: 0.9, y: 3.12 },
  ];
  const robot = { x: 1.24, y: 0.88, theta: (42 * Math.PI) / 180 };
  let waypointIndex = 1;
  let goal = null;
  const trail = [];
  let view = { w: 300, h: 300 };
  let lastTime = performance.now();
  let frameId = 0;
  let running = true;

  function insideBox(x, y) {
    return x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h;
  }

  function inBounds(x, y) {
    return x > 0.42 && x < 3.68 && y > 0.42 && y < 3.68 && !insideBox(x, y);
  }

  function mapMetrics(width, height) {
    const pad = 16;
    const min = 0;
    const max = 4.1;
    const span = max - min;
    const scale = Math.min(width - pad * 2, height - pad * 2) / span;
    return {
      min,
      max,
      scale,
      originX: (width - scale * span) / 2,
      originY: (height - scale * span) / 2,
    };
  }

  function worldToScreen(x, y, metrics) {
    return [
      metrics.originX + (x - metrics.min) * metrics.scale,
      metrics.originY + (metrics.max - y) * metrics.scale,
    ];
  }

  function screenToWorld(px, py, metrics) {
    return [
      metrics.min + (px - metrics.originX) / metrics.scale,
      metrics.max - (py - metrics.originY) / metrics.scale,
    ];
  }

  function rayDistance(originX, originY, angle, maxRange) {
    const dx = Math.cos(angle);
    const dy = Math.sin(angle);
    const segments = [
      [0.28, 0.28, 3.82, 0.28],
      [3.82, 0.28, 3.82, 3.82],
      [3.82, 3.82, 0.28, 3.82],
      [0.28, 3.82, 0.28, 0.28],
      [box.x, box.y, box.x + box.w, box.y],
      [box.x + box.w, box.y, box.x + box.w, box.y + box.h],
      [box.x + box.w, box.y + box.h, box.x, box.y + box.h],
      [box.x, box.y + box.h, box.x, box.y],
    ];
    let best = maxRange;
    segments.forEach(([x1, y1, x2, y2]) => {
      const rx = x2 - x1;
      const ry = y2 - y1;
      const denom = dx * ry - dy * rx;
      if (Math.abs(denom) < 1e-8) return;
      const t = ((x1 - originX) * ry - (y1 - originY) * rx) / denom;
      const u = ((x1 - originX) * dy - (y1 - originY) * dx) / denom;
      if (t > 0.04 && u >= 0 && u <= 1 && t < best) best = t;
    });
    return best;
  }

  function updatePose() {
    if (!poseReadout) return;
    const degrees = ((robot.theta * 180) / Math.PI + 360) % 360;
    poseReadout.textContent = `POSE: (X: ${robot.x.toFixed(2)}m, Y: ${robot.y.toFixed(2)}m, θ: ${degrees.toFixed(0)}°)`;
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    view = { w: Math.max(1, rect.width), h: Math.max(1, rect.height) };
    canvas.width = Math.floor(view.w * dpr);
    canvas.height = Math.floor(view.h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (reduceMotion) draw();
  }

  function step(dt) {
    const target = goal || waypoints[waypointIndex];
    const dx = target.x - robot.x;
    const dy = target.y - robot.y;
    const distance = Math.hypot(dx, dy);
    let turn = Math.atan2(dy, dx) - robot.theta;
    while (turn > Math.PI) turn -= Math.PI * 2;
    while (turn < -Math.PI) turn += Math.PI * 2;
    const turnStep = Math.max(-1.7 * dt, Math.min(1.7 * dt, turn));
    robot.theta += turnStep;

    if (distance < 0.09) {
      if (goal) goal = null;
      else waypointIndex = (waypointIndex + 1) % waypoints.length;
    } else if (Math.abs(turn) < 0.65) {
      const speed = 0.58 * dt;
      const nextX = robot.x + Math.cos(robot.theta) * speed;
      const nextY = robot.y + Math.sin(robot.theta) * speed;
      if (inBounds(nextX, nextY)) {
        robot.x = nextX;
        robot.y = nextY;
      } else {
        robot.theta += 1.5 * dt;
      }
    }

    const previous = trail[trail.length - 1];
    if (!previous || Math.hypot(robot.x - previous.x, robot.y - previous.y) > 0.035) {
      trail.push({ x: robot.x, y: robot.y });
      if (trail.length > 150) trail.shift();
    }
    updatePose();
  }

  function draw() {
    const { w, h } = view;
    if (w < 2 || h < 2) return;
    const metrics = mapMetrics(w, h);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#09090b";
    ctx.fillRect(0, 0, w, h);

    ctx.lineWidth = 1;
    ctx.strokeStyle = "#27272a";
    for (let mark = 0; mark <= 4; mark += 0.5) {
      const [x1, y1] = worldToScreen(mark, 0.15, metrics);
      const [x2, y2] = worldToScreen(mark, 3.95, metrics);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      const [ax, ay] = worldToScreen(0.15, mark, metrics);
      const [bx, by] = worldToScreen(3.95, mark, metrics);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    }

    ctx.beginPath();
    outer.forEach(([x, y], index) => {
      const [sx, sy] = worldToScreen(x, y, metrics);
      if (index === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    });
    ctx.closePath();
    ctx.strokeStyle = "#71717a";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    const [left, top] = worldToScreen(box.x, box.y + box.h, metrics);
    const [right, bottom] = worldToScreen(box.x + box.w, box.y, metrics);
    ctx.fillStyle = "#1c1c22";
    ctx.fillRect(left, top, right - left, bottom - top);
    ctx.strokeStyle = "#a1a1aa";
    ctx.strokeRect(left, top, right - left, bottom - top);

    for (let i = 1; i < trail.length; i += 1) {
      const [x1, y1] = worldToScreen(trail[i - 1].x, trail[i - 1].y, metrics);
      const [x2, y2] = worldToScreen(trail[i].x, trail[i].y, metrics);
      ctx.strokeStyle = `rgba(45, 107, 255, ${0.15 + (i / trail.length) * 0.7})`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }

    const rays = 72;
    const maxRange = 2.2;
    for (let i = 0; i < rays; i += 1) {
      const angle = (i / rays) * Math.PI * 2;
      const distance = rayDistance(robot.x, robot.y, angle, maxRange);
      const [x1, y1] = worldToScreen(robot.x, robot.y, metrics);
      const [x2, y2] = worldToScreen(
        robot.x + Math.cos(angle) * distance,
        robot.y + Math.sin(angle) * distance,
        metrics
      );
      ctx.strokeStyle = "rgba(34, 211, 238, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      if (distance < maxRange - 0.02) {
        ctx.fillStyle = "#67e8f9";
        ctx.beginPath();
        ctx.arc(x2, y2, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const [rx, ry] = worldToScreen(robot.x, robot.y, metrics);
    ctx.save();
    ctx.translate(rx, ry);
    ctx.rotate(-robot.theta);
    ctx.fillStyle = "#2d6bff";
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.lineTo(-7, 5.5);
    ctx.lineTo(-7, -5.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(14, 165, 183, 0.85)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, 13, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    if (goal) {
      const [gx, gy] = worldToScreen(goal.x, goal.y, metrics);
      ctx.strokeStyle = "#2d6bff";
      ctx.lineWidth = 1.4;
      ctx.strokeRect(gx - 5, gy - 5, 10, 10);
    }
  }

  function setGoal(event) {
    const rect = canvas.getBoundingClientRect();
    const metrics = mapMetrics(rect.width, rect.height);
    const [x, y] = screenToWorld(event.clientX - rect.left, event.clientY - rect.top, metrics);
    if (!inBounds(x, y)) return;
    if (reduceMotion) {
      robot.x = x;
      robot.y = y;
      updatePose();
      draw();
      return;
    }
    goal = { x, y };
  }

  canvas.addEventListener("pointerdown", setGoal);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();
  updatePose();
  draw();

  function frame(now) {
    if (!running) return;
    const dt = Math.min(0.032, (now - lastTime) / 1000);
    lastTime = now;
    step(dt);
    draw();
    frameId = requestAnimationFrame(frame);
  }

  if (!reduceMotion) {
    frameId = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(frameId);
      } else if (!running) {
        running = true;
        lastTime = performance.now();
        frameId = requestAnimationFrame(frame);
      }
    });
  }
})();
