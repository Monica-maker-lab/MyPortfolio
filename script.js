
document.addEventListener("DOMContentLoaded", () => {
    // Animation d'apparition des sections
    const elements = document.querySelectorAll(
        ".section-heading, .timeline-item, .skill-card, .project-card"
    );

    elements.forEach(element => {
        element.classList.add("reveal");
    });

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    elements.forEach(element => observer.observe(element));

    // Année automatique dans le footer
    const footer = document.querySelector("footer p");
    if (footer) {
        footer.innerHTML = `© ${new Date().getFullYear()} Monica Gloria · Portfolio`;
    }
});
