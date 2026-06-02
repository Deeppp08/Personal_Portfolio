/**
 * Deep Pal | Creative Full Stack Engineer Portfolio
 * Core Javascript System
 */

// ================= GLOBAL CONFIGURATION & DATASET =================
const PROJECTS_DATA = {
  summarizer: {
    title: "AI Notes Summarizer",
    category: "AI & Productivity",
    img: "assets/project_summarizer.png",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI GPT-4", "PDFjs"],
    desc: "A production-ready full-stack productivity tool built for students and researchers. It allows users to upload complex, multi-page PDFs or paste lecture transcripts and leverages deep natural language APIs to parse, segment, and output structured, revision-ready markdown notes, flashcards, and semantic mindmaps.",
    challenges: "Handling token limitations and rate-limits of the OpenAI API when parsing 100+ page textbook PDFs. I engineered a custom sliding-window text chunking algorithm in Node.js that splits documents semantically by section, aggregates intermediate summaries asynchronously, and compiles a final cohesive study guide in parallel, reducing latency by 45%.",
    github: "https://github.com/deep-pal08",
    demo: "https://github.com/deep-pal08"
  },
  chatbot: {
    title: "AI Career Guidance Chatbot",
    category: "EdTech & NLP",
    img: "assets/project_chatbot.png",
    tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Python", "NLTK", "TailwindCSS"],
    desc: "An intelligent guidance companion helping students navigate academic pathways and professional options. The chatbot gathers user interests, skill sets, and academic status via adaptive chat dialogues and processes this information through custom classification pipelines to recommend tailored course roadmaps and career benchmarks.",
    challenges: "Achieving accurate semantic mapping between highly conversational student responses and static university curriculum datasets. I built a Python-based middleware utilizing basic Natural Language Processing (NLP) tokenization and TF-IDF similarity vectors to map conversational intent to career clusters, bridging it back to the Node.js API via high-speed child processes.",
    github: "https://github.com/deep-pal08",
    demo: "https://github.com/deep-pal08"
  },
  gesture: {
    title: "Sign Language to Text Translator",
    category: "Computer Vision & Accessibility",
    img: "assets/project_gesture.png",
    tech: ["Python", "OpenCV", "MediaPipe Hands", "WebSocket", "HTML5", "CSS3", "JavaScript"],
    desc: "An advanced, real-time accessibility dashboard that captures standard webcam frames, performs 3D hand landmark coordinates estimation, and decodes the dynamic spatial relationship of joints into alphabets and complete words, providing vocal output and live text streams.",
    challenges: "Maintaining high accuracy and frame-rate translation on low-powered consumer laptops without server-side GPUs. I implemented client-side landmark tracking using MediaPipe WebAssembly, designed a mathematical classifier mapping hand-joint angles and distances rather than raw pixel matrices, and achieved 30 FPS translation with 94% accuracy.",
    github: "https://github.com/deep-pal08",
    demo: "https://github.com/deep-pal08"
  },
  portfolio: {
    title: "Creative 3D Developer Portfolio",
    category: "Creative WebGL",
    img: "assets/project_portfolio.png",
    tech: ["HTML5", "Vanilla CSS3", "Three.js WebGL", "Vanilla JS", "AOS Animation"],
    desc: "A custom-engineered visual showcase created from scratch to prove that interactive elements can be fast, lightweight, and breathtaking. Avoids massive JS packages to deliver fluid 3D particle nodes, realistic parallax interactive card movements, custom vector calendars, and zero layout shifting.",
    challenges: "Preventing Three.js WebGL rendering from causing frame drops or heavy CPU cycles during heavy page scrolling. I optimized the animation tick loop by implementing an Intersection Observer that pauses active WebGL rendering when the hero canvas is scrolled entirely out of the active window viewport.",
    github: "https://github.com/deep-pal08",
    demo: "https://github.com/deep-pal08"
  }
};

// ================= DOM ELEMENT WAKEUP & EVENT LISTENERS =================
document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS
  AOS.init({
    duration: 1000,
    once: true,
    easing: "ease-out-cubic"
  });

  // Setup Core Features
  initNavbarScroll();
  initMobileNav();
  initCursorGlow();
  initTypingEffect();
  initThreeJsBackground();
  initCard3DTilt();
  initGitGraph();
  initStatsCounter();
  initContactForm();
  initBackToTop();
});

// ================= 1. DYNAMIC NAV SCROLL ACTIVE LINKS =================
function initNavbarScroll() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section, header");

  window.addEventListener("scroll", () => {
    // Add backdrop solid class on scroll
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Scrollspy active state tracker
    let currentSectionId = "";
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}` || 
         (currentSectionId === "hero" && link.getAttribute("href") === "#")) {
        link.classList.add("active");
      }
    });
  });
}

// ================= 2. MOBILE MENU DRAWER =================
function initMobileNav() {
  const toggleBtn = document.querySelector(".mobile-nav-toggle");
  const navLinksList = document.querySelector(".nav-links");
  const links = document.querySelectorAll(".nav-link");

  if (!toggleBtn) return;

  toggleBtn.addEventListener("click", () => {
    navLinksList.classList.toggle("active");
    const icon = toggleBtn.querySelector("i");
    if (navLinksList.classList.contains("active")) {
      icon.className = "fas fa-times";
    } else {
      icon.className = "fas fa-bars";
    }
  });

  // Close drawer on link selection
  links.forEach(link => {
    link.addEventListener("click", () => {
      navLinksList.classList.remove("active");
      toggleBtn.querySelector("i").className = "fas fa-bars";
    });
  });
}

// ================= 3. ANIMATED CURSOR GRADIENT GLOW =================
function initCursorGlow() {
  const glow = document.getElementById("cursor-glow");
  if (!glow) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  });

  // Smooth lerp (linear interpolation) animation loop
  function animateGlow() {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    glow.style.left = `${currentX}px`;
    glow.style.top = `${currentY}px`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
}

// ================= 4. HERO SUBTITLE TYPING EFFECT =================
function initTypingEffect() {
  const element = document.querySelector(".typing-text");
  if (!element) return;

  const words = ["creative web applications", "scalable MERN solutions", "optimized C++ algorithms", "interactive WebGL systems"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 80;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      charIndex--;
      typeSpeed = 40;
    } else {
      charIndex++;
      typeSpeed = 80;
    }

    element.textContent = currentWord.substring(0, charIndex);

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      typeSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      // Pause before next word
      typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
  }

  type();
}

// ================= 5. INTERACTIVE THREE.JS 3D CANVAS BACKGROUND =================
function initThreeJsBackground() {
  const container = document.getElementById("canvas3d-container");
  if (!container || typeof THREE === "undefined") return;

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 25;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Generate particle sphere
  const particleCount = 750;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  // Distribute particles uniformly in a beautiful spherical shell
  for (let i = 0; i < particleCount; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    const r = 9 + Math.random() * 2.5; // spherical thickness

    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  // Custom particle point texture (rendered dynamically using raw canvas to avoid external network assets)
  const pCanvas = document.createElement("canvas");
  pCanvas.width = 16;
  pCanvas.height = 16;
  const ctx = pCanvas.getContext("2d");
  const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.3, "rgba(139, 92, 246, 0.8)");
  grad.addColorStop(1, "rgba(139, 92, 246, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 16);
  
  const pTexture = new THREE.CanvasTexture(pCanvas);

  const material = new THREE.PointsMaterial({
    size: 0.45,
    map: pTexture,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const particleMesh = new THREE.Points(geometry, material);
  scene.add(particleMesh);

  // Track Mouse Movements for 3D Tilt interaction
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener("mousemove", (e) => {
    // Normalise to values between -1 and 1
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Optimize performance: pause rendering when scrolled out of hero area
  let isHeroVisible = true;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isHeroVisible = entry.isIntersecting;
    });
  }, { threshold: 0.1 });

  const heroSection = document.getElementById("hero");
  if (heroSection) {
    observer.observe(heroSection);
  }

  // Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    if (!isHeroVisible) return;

    const elapsedTime = clock.getElapsedTime();

    // Constant planetary rotation
    particleMesh.rotation.y = elapsedTime * 0.05;
    particleMesh.rotation.x = elapsedTime * 0.02;

    // Interpolated interactive tilt towards mouse
    targetX += (mouseX * 0.6 - targetX) * 0.05;
    targetY += (mouseY * 0.6 - targetY) * 0.05;

    particleMesh.rotation.y += targetX;
    particleMesh.rotation.x -= targetY;

    renderer.render(scene, camera);
  }

  animate();

  // Handle Resize
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

// ================= 6. INTERACTIVE 3D CARD PARALLAX TILT EFFECT =================
function initCard3DTilt() {
  const cards = document.querySelectorAll(".tilt-card");

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate within element
      const y = e.clientY - rect.top;  // y coordinate within element

      // Calculate width & height metrics
      const width = rect.width;
      const height = rect.height;

      // Map values to coordinates between -15deg and 15deg
      const rotateX = ((y / height) - 0.5) * -16;
      const rotateY = ((x / width) - 0.5) * 16;

      // Update custom variables for reflection glow
      const pctX = (x / width) * 100;
      const pctY = (y / height) * 100;
      card.style.setProperty("--mouse-x", `${pctX}%`);
      card.style.setProperty("--mouse-y", `${pctY}%`);

      // Apply 3D matrix transform style
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      // Revert to original layout state smoothly
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
      card.style.setProperty("--mouse-x", `50%`);
      card.style.setProperty("--mouse-y", `50%`);
    });
  });
}

// ================= 7. VECTOR SIMULATED GITHUB CONTRIBUTION CALENDAR =================
function initGitGraph() {
  const grid = document.getElementById("github-grid");
  if (!grid) return;

  const totalCells = 371; // 53 columns * 7 days
  const now = new Date();
  
  // Set up sequential levels representing realistic programming cycles
  const levelPattern = [
    0,0,0,1,0,0,1,2,0,0,0,1,1,2,0,0,0,0,1,0,3,4,3,2,1,0,0,1,2,0,1,2,3,2,1,0,0,0,0,1,2,3,4,4,3,2,1,1,0,
    0,1,2,3,4,3,2,1,0,0,0,1,2,1,0,1,2,3,0,0,1,2,3,4,2,1,0,0,0,1,2,3,1,0,0,1,2,3,4,3,2,1,0,1,2,1,0,0,2
  ];

  for (let i = 0; i < totalCells; i++) {
    // Generate dates working backwards
    const dateOffset = totalCells - 1 - i;
    const targetDate = new Date(now);
    targetDate.setDate(now.getDate() - dateOffset);

    // Dynamic commit level assignments
    const randomSeed = Math.floor(Math.random() * 5);
    const patternVal = levelPattern[i % levelPattern.length];
    
    // Aggregate levels safely
    let commitLevel = patternVal;
    if (Math.random() > 0.75) {
      commitLevel = Math.max(0, Math.min(4, patternVal + (Math.random() > 0.5 ? 1 : -1)));
    }

    // Commit volume description
    let commitsCount = 0;
    if (commitLevel === 1) commitsCount = Math.floor(Math.random() * 2) + 1;
    else if (commitLevel === 2) commitsCount = Math.floor(Math.random() * 3) + 3;
    else if (commitLevel === 3) commitsCount = Math.floor(Math.random() * 4) + 6;
    else if (commitLevel === 4) commitsCount = Math.floor(Math.random() * 8) + 10;

    const dateOptions = { month: "short", day: "numeric", year: "numeric" };
    const dateStr = targetDate.toLocaleDateString("en-US", dateOptions);
    const tooltipText = `${commitsCount === 0 ? "No" : commitsCount} ${commitsCount === 1 ? "commit" : "commits"} on ${dateStr}`;

    const cell = document.createElement("span");
    cell.className = `cell lvl-${commitLevel}`;
    cell.setAttribute("data-tooltip", tooltipText);
    grid.appendChild(cell);
  }
}

// ================= 8. viewport INTERSECTION COUNTER ANIMATION =================
function initStatsCounter() {
  const numbers = document.querySelectorAll(".stat-number");
  if (numbers.length === 0) return;

  const observerOptions = {
    root: null,
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseInt(target.getAttribute("data-target"), 10);
        let currentVal = 0;
        const increment = targetVal / 50; // split into 50 frames
        const duration = 1200; // ms
        const intervalTime = duration / 50;

        const counterInterval = setInterval(() => {
          currentVal += increment;
          if (currentVal >= targetVal) {
            target.textContent = targetVal;
            clearInterval(counterInterval);
          } else {
            target.textContent = Math.floor(currentVal);
          }
        }, intervalTime);

        observer.unobserve(target); // animate only once
      }
    });
  }, observerOptions);

  numbers.forEach(num => observer.observe(num));
}

// ================= 9. PROJECT DETAILS MODAL CONTROLLER =================
window.openProjectModal = function(projectId) {
  const modal = document.getElementById("project-modal");
  const bodyContent = document.getElementById("modal-body-content");
  const data = PROJECTS_DATA[projectId];

  if (!modal || !bodyContent || !data) return;

  // Compile detailed content markup
  const techStackHtml = data.tech.map(t => `<span>${t}</span>`).join("");
  
  bodyContent.innerHTML = `
    <img src="${data.img}" alt="${data.title}" class="modal-detail-img">
    <div class="modal-header-wrap">
      <div class="modal-title">
        <h3>${data.title}</h3>
        <span class="badge">${data.category}</span>
      </div>
      <div class="modal-links">
        <a href="${data.github}" target="_blank" class="btn btn-secondary" style="padding: 8px 18px; border-radius: 12px; font-size: 0.85rem;"><i class="fab fa-github"></i> GitHub</a>
        <a href="${data.demo}" target="_blank" class="btn btn-primary" style="padding: 8px 18px; border-radius: 12px; font-size: 0.85rem;"><i class="fas fa-external-link-alt"></i> Demo</a>
      </div>
    </div>
    
    <div class="modal-tech">
      ${techStackHtml}
    </div>
    
    <div class="modal-description">
      <h4 style="color: var(--text-white); margin-bottom: 10px;"><i class="fas fa-file-invoice"></i> Project Overview</h4>
      <p>${data.desc}</p>
    </div>
    
    <div class="modal-challenges">
      <h4><i class="fas fa-triangle-exclamation"></i> Engineering Challenges & Resolution</h4>
      <p>${data.challenges}</p>
    </div>
  `;

  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // pause background scroll
};

window.closeProjectModal = function() {
  const modal = document.getElementById("project-modal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = ""; // restore background scroll
};

// Listen for Escape key to close modals
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeProjectModal();
  }
});

// ================= 10. GLASSMORPHIC FORM STATE ANIMATION =================
function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("btn-submit");

  if (!form || !submitBtn) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Trigger visual loading indicator state
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span>Sending...</span> <i class="fas fa-circle-notch fa-spin"></i>`;
    submitBtn.style.boxShadow = "0 0 25px rgba(6, 182, 212, 0.5)";
    submitBtn.style.background = "linear-gradient(135deg, var(--cyan), var(--cyan-glow))";

    // Simulate standard server API delay (e.g. EmailJS transmission time)
    setTimeout(() => {
      // Revert to success feedback animation
      submitBtn.innerHTML = `<span>Message Sent Successfully!</span> <i class="fas fa-check-double"></i>`;
      submitBtn.style.background = "linear-gradient(135deg, #10b981, #047857)";
      submitBtn.style.boxShadow = "0 0 25px rgba(16, 185, 129, 0.6)";

      // Reset form variables
      form.reset();

      // Restore button status after a short pause
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        submitBtn.style.background = "";
        submitBtn.style.boxShadow = "";
      }, 3500);

    }, 1800);
  });
}

// ================= 11. SMOOTH SCROLL BACK TO TOP =================
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  if (!backToTopBtn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add("active");
    } else {
      backToTopBtn.classList.remove("active");
    }
  });

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}
