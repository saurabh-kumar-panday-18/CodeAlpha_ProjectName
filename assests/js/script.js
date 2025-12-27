//   header




// Load Header and Footer dynamically
document.addEventListener('DOMContentLoaded', () => {
    // Load Header
    fetch('components/navbar.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('navbar').innerHTML = data;

            // Ab header load hone ke baad active link highlight karo
            const currentPage = location.pathname.split('/').pop() || 'index.html';
            document.querySelectorAll('nav a').forEach(link => {
                if (link.getAttribute('href') === currentPage) {
                    link.classList.add('active');
                }
            });
        });

    // Load Footer
    fetch('components/footer.html')
        .then(response => response.text())
        .then(data => {
            document.getElementById('footer').innerHTML = data;
        });

    // Existing scroll animation code...
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));
});


    

document.addEventListener("click", function (e) {
  if (e.target.closest(".menu-toggle")) {
    document.querySelector("nav ul")?.classList.toggle("active");
  }
});

