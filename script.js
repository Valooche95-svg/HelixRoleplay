const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));

const counters = document.querySelectorAll('[data-count]');
const animateCounter = (counter) => {
  const target = Number(counter.dataset.count);
  let value = 0;
  const increment = Math.max(1, Math.ceil(target / 60));
  const interval = setInterval(() => {
    value += increment;
    if (value >= target) {
      counter.textContent = target;
      clearInterval(interval);
    } else {
      counter.textContent = value;
    }
  }, 20);
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));
