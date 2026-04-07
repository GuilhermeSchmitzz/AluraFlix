document.addEventListener('DOMContentLoaded', () => {
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        html.setAttribute('data-theme', 'light');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        if (currentTheme === 'light') {
            html.removeAttribute('data-theme');
            themeToggle.textContent = '🌙';
            localStorage.removeItem('theme');
        } else {
            html.setAttribute('data-theme', 'light');
            themeToggle.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        }
    });

    const profileLinks = document.querySelectorAll('.profile a');

    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const url = new URL(link.href, window.location.origin);
            const perfil = url.searchParams.get('perfil');
            const img = url.searchParams.get('img');

            if (perfil && img) {
                localStorage.setItem('perfilAtivoNome', perfil);
                localStorage.setItem('perfilAtivoImagem', img);
            }
        });
    });
});
