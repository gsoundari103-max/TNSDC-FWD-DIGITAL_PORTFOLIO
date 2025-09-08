// ===== Portfolio Script =====
document.addEventListener("DOMContentLoaded", () => {
  // Show current year in footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // ===== Theme Toggle =====
  const themeToggle = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "light") {
    document.body.classList.add("light");
    themeToggle.textContent = "🌙";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light")) {
      localStorage.setItem("theme", "light");
      themeToggle.textContent = "🌙";
    } else {
      localStorage.setItem("theme", "dark");
      themeToggle.textContent = "☀️";
    }
  });

  // ===== Projects Data =====
  const projects = [
    { title: "Portfolio Website", desc: "Responsive portfolio built with HTML, CSS, and JS." },
    { title: "Todo App", desc: "A simple task manager with localStorage." },
    { title: "Image Gallery", desc: "Interactive gallery with hover effects." }
  ];

  const projectList = document.getElementById("projectList");

  projects.forEach(p => {
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.desc}</p>
      <button onclick="alert('Opening ${p.title}...')">View</button>
    `;
    projectList.appendChild(card);
  });

  // ===== Contact Form =====
  const contactForm = document.getElementById("contactForm");
  const formMsg = document.getElementById("formMsg");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formMsg.textContent = "Sending...";

    setTimeout(() => {
      formMsg.textContent = "✅ Message sent successfully (demo only)";
      contactForm.reset();
    }, 1000);
  });
});