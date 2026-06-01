// Animate Skills
window.addEventListener('load', () => {
    const skills = document.querySelectorAll('.skill-card');
    skills.forEach(skill => {
        skill.classList.add('show');
    });
});

// Back to Top
const backToTop = document.getElementById('backToTop');
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
};
backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
s