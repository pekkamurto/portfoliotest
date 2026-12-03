function toggleMobileMenu() {
    const wrapper = document.getElementById('mobileMenuWrapper');
    const button = document.getElementById('mobileMenuBtn');
    const isOpen = wrapper.classList.toggle('open');

    button.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    button.textContent = isOpen ? 'Close' : 'Menu';
}

function toggleDarkMode() {
    const isDark = document.documentElement.classList.toggle('dark');
    const button = document.getElementById('darkModeToggle');

    button.setAttribute('aria-checked', isDark ? 'true' : 'false');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

(function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
        document.getElementById('darkModeToggle').setAttribute('aria-checked', 'true');
    }
})();