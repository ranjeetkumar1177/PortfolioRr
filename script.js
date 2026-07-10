const ready = (callback) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback);
  } else {
    callback();
  }
};

ready(() => {
  const visitorEl = document.getElementById("visitor-count");
  if (visitorEl) {
    const previousVisits = Number(localStorage.getItem("portfolio-visits") || 1337) + 1;
    localStorage.setItem("portfolio-visits", previousVisits);
    visitorEl.textContent = String(previousVisits).padStart(6, "0");
  }

  const terminalOutput = document.getElementById("terminal-output");
  const terminalLines = [
    "$ whoami",
    "Ranjeet Kumar",
    "$ scan --focus web-security",
    "OWASP Top 10 | IAM | CTF | Cloud Basics",
    "$ build --mode secure",
    "React + Node + MongoDB + Security Mindset",
    "$ status",
    "Ready for internships and real-world projects.",
  ];
  let terminalLine = 0;
  let terminalChar = 0;

  function terminalLoop() {
    if (!terminalOutput) return;
    if (terminalLine >= terminalLines.length) {
      setTimeout(() => {
        terminalOutput.textContent = "";
        terminalLine = 0;
        terminalChar = 0;
        terminalLoop();
      }, 2200);
      return;
    }
    const currentLine = terminalLines[terminalLine];
    terminalOutput.textContent += currentLine[terminalChar] || "";
    terminalChar += 1;
    if (terminalChar > currentLine.length) {
      terminalOutput.textContent += "\n";
      terminalLine += 1;
      terminalChar = 0;
      setTimeout(terminalLoop, 420);
    } else {
      setTimeout(terminalLoop, 34);
    }
  }
  terminalLoop();

  const menuToggle = document.querySelector(".menu-toggle");
  menuToggle?.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => document.body.classList.remove("menu-open"));
  });

  const themeToggle = document.getElementById("theme-toggle");
  themeToggle?.addEventListener("click", () => {
    document.documentElement.classList.toggle("light");
    localStorage.setItem("portfolio-theme", document.documentElement.classList.contains("light") ? "light" : "dark");
  });
  if (localStorage.getItem("portfolio-theme") === "light") {
    document.documentElement.classList.add("light");
  }

  const scrollTop = document.getElementById("scroll-top");
  window.addEventListener("scroll", () => {
    scrollTop?.classList.toggle("show", window.scrollY > 700);
  });
  scrollTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const subject = encodeURIComponent(data.get("subject") || "Portfolio contact");
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
    window.location.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
  });

  const contributionGrid = document.getElementById("contribution-grid");
  if (contributionGrid && !contributionGrid.children.length) {
    for (let index = 0; index < 126; index += 1) {
      const cell = document.createElement("span");
      const intensity = [0.08, 0.16, 0.28, 0.48, 0.72][Math.floor(Math.random() * 5)];
      cell.style.setProperty("--intensity", intensity);
      contributionGrid.appendChild(cell);
    }
  }

  document.querySelectorAll(".tilt-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = (y / rect.height - 0.5) * -8;
      const rotateY = (x / rect.width - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  setupParticles();
  setupMatrix();
});

function setupParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    particles = Array.from({ length: Math.min(95, Math.floor(window.innerWidth / 14)) }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.fillStyle = "rgba(24, 232, 255, 0.75)";
    particles.forEach((particle, index) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
      if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, 1.4, 0, Math.PI * 2);
      ctx.fill();
      for (let next = index + 1; next < particles.length; next += 1) {
        const other = particles[next];
        const distance = Math.hypot(particle.x - other.x, particle.y - other.y);
        if (distance < 120) {
          ctx.strokeStyle = `rgba(24, 232, 255, ${0.16 - distance / 900})`;
          ctx.beginPath();
          ctx.moveTo(particle.x, particle.y);
          ctx.lineTo(other.x, other.y);
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}

function setupMatrix() {
  const canvas = document.getElementById("matrix-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const chars = "01<>[]{}#$ sudo nmap ssh iam xss ctf ";
  let columns = [];
  let fontSize = 16;

  function resize() {
    canvas.width = window.innerWidth * devicePixelRatio;
    canvas.height = window.innerHeight * devicePixelRatio;
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    fontSize = window.innerWidth < 600 ? 12 : 16;
    columns = Array.from({ length: Math.ceil(window.innerWidth / fontSize) }, () => Math.random() * -100);
  }

  function draw() {
    ctx.fillStyle = "rgba(2, 7, 20, 0.12)";
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.fillStyle = "rgba(82, 255, 168, 0.72)";
    ctx.font = `${fontSize}px "Fira Code", monospace`;
    columns.forEach((y, index) => {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, index * fontSize, y * fontSize);
      if (y * fontSize > window.innerHeight && Math.random() > 0.982) columns[index] = 0;
      columns[index] += 1;
    });
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener("resize", resize);
}
