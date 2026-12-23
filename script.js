const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// Interactive Studio Preview Tabs
const tabButtons = document.querySelectorAll(".sb-item[data-tab]");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-tab");

    tabButtons.forEach((b) => b.classList.remove("active"));
    tabPanels.forEach((p) => p.classList.remove("active"));

    btn.classList.add("active");
    const panel = document.getElementById(`tab-${target}`);
    if (panel) panel.classList.add("active");
  });
});

// Highlight active nav link smoothly on scroll / click
const sectionLinks = document.querySelectorAll('.nav-links a[href^="#"]');
const trackedSections = Array.from(sectionLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (trackedSections.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        document.querySelectorAll(".nav-links a").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
  );
  trackedSections.forEach((sec) => observer.observe(sec));
}

// Prevent duplicate downloads on rapid clicks
const downloadLinks = document.querySelectorAll('a[download="Ultimate-AI-Setup-1.0.0.exe"]');
const downloadStatus = document.getElementById("downloadStatus");
let downloadLocked = false;

downloadLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    if (downloadLocked) {
      e.preventDefault();
      return;
    }
    downloadLocked = true;
    if (downloadStatus) {
      downloadStatus.textContent = "Download started...";
    }
    setTimeout(() => {
      downloadLocked = false;
      if (downloadStatus) {
        downloadStatus.textContent = "";
      }
    }, 3000);
  });
});
