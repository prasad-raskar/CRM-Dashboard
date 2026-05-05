document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        updateThemeIcon(true);
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = body.classList.toggle('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            updateThemeIcon(isDark);
        });
    }

    function updateThemeIcon(isDark) {
        if (!themeToggle) return;
        const icon = themeToggle.querySelector('i');
        if (isDark) {
            icon.setAttribute('data-lucide', 'sun');
        } else {
            icon.setAttribute('data-lucide', 'moon');
        }
        lucide.createIcons();
    }

    // Mobile Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const sidebar = document.getElementById('sidebar');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Nav Item Click Handling (Active State)
    const navItems = document.querySelectorAll('.nav-item');
    const mainContent = document.getElementById('main-content');
    const pageTitle = document.querySelector('.page-title h1');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Remove active state from all items
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // Close mobile sidebar if open
            sidebar.classList.remove('open');
            
            // We allow the default navigation to proceed for real HTML files
        });
    });

    function updateView(view) {
        const titleMap = {
            'dashboard': 'Dashboard Overview',
            'chat': 'Team Communications',
            'leads': 'Sales Pipeline',
            'workflows': 'Automation Workflows',
            'settings': 'Account Settings'
        };

        if (titleMap[view]) {
            pageTitle.textContent = titleMap[view];
            
            // In a real app, you would fetch and inject content here.
            // For this layout demo, we'll just keep the dashboard structure visible
            // but you could add logic to hide/show different sections.
            console.log(`Switched to ${view} view`);
        }
    }

    // Keyboard shortcut for search (/)
    document.addEventListener('keydown', (e) => {
        if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
            e.preventDefault();
            document.querySelector('.search-input').focus();
        }
    });

    // Add some interactivity to stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px)';
            card.style.transition = 'transform 0.2s ease, box-shadow 0.2s ease';
            card.style.boxShadow = 'var(--shadow-lg)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0)';
            card.style.boxShadow = 'var(--shadow-subtle)';
        });
    });
});
