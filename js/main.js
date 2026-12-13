const copyEmailBtn = document.getElementById("copy-email-btn");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    const originalText = copyEmailBtn.textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Email Copied!";
    } catch {
      copyEmailBtn.textContent = email;
    }

    setTimeout(() => {
      copyEmailBtn.textContent = originalText;
    }, 2000);
  });
}

const sections = document.querySelectorAll("section[id], footer[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const currentId = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        const isMatch = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", isMatch);
      });
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px",
  },
);

sections.forEach((section) => observer.observe(section));
