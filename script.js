const faders = document.querySelectorAll(".fade-up");
const skills = document.querySelectorAll(".skill-progress");

const appearOptions = { threshold: 0.3 };
const appearOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => {
  appearOnScroll.observe(fader);
});

window.addEventListener("scroll", () => {
  skills.forEach((skill) => {
    const pos = skill.getBoundingClientRect().top;
    const winHeight = window.innerHeight;
    if (pos < winHeight - 50) skill.style.width = skill.dataset.progress;
  });
});
