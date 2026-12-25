document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Function to update button icon
    function updateIcon(isDark) {
        const icon = toggleButton.querySelector('i');
        if (isDark) {
            icon.className = 'fas fa-sun'; // Switch to sun for dark mode
        } else {
            icon.className = 'fas fa-moon'; // Moon for light mode
        }
    }

    // Load saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    if (initialTheme === 'dark') {
        htmlElement.classList.add('dark-mode');
        updateIcon(true);
    } else {
        htmlElement.classList.remove('dark-mode');
        updateIcon(false);
    }

    // Toggle on click
    toggleButton.addEventListener('click', () => {
        const isDark = htmlElement.classList.toggle('dark-mode');
        const newTheme = isDark ? 'dark' : 'light';
        
        localStorage.setItem('theme', newTheme);
        updateIcon(isDark);
    });

    // Listen for system theme changes (optional, for dynamic switching)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) { // Only if no user preference saved
            const isDark = e.matches;
            htmlElement.classList.toggle('dark-mode', isDark);
            updateIcon(isDark);
        }
    });
});