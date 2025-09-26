const cards = document.querySelectorAll('.portfolio-card');

const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, index) => {
    if(entry.isIntersecting){
      setTimeout(() => {
        entry.target.classList.add('fade-in');
      }, index * 300); // stagger animation
    }
  });
}, { threshold: 0.3 });

cards.forEach(card => observer.observe(card));
