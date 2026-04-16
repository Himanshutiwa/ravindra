  const menuToggle = document.getElementById('mobile-menu');
        const navMenu = document.getElementById('navMenu');
        const servicesDropdown = document.getElementById('servicesDropdown');

        // Mobile Menu Toggle
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        // Mobile Dropdown Toggle (Click to open/close on mobile)
        servicesDropdown.addEventListener('click', (e) => {
            if(window.innerWidth <= 992) {
                servicesDropdown.classList.toggle('active');
            }
        });

        // Close menu on link click
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', (e) => {
                // Don't close if clicking the dropdown parent
                if(!link.parentElement.classList.contains('nav-item-dropdown')) {
                    navMenu.classList.remove('active');
                    document.querySelector('.menu-toggle i').classList.replace('fa-times', 'fa-bars');
                }
            });
        });