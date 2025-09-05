/**
 * UA Portal Design JavaScript
 * Ukrainian localized design for CKAN data portal
 */

// Header user menu functionality
document.addEventListener('DOMContentLoaded', function() {
    const userToggle = document.querySelector('.user-toggle');
    const userDropdown = document.querySelector('.user-dropdown');
    
    if (userToggle && userDropdown) {
        // Toggle dropdown on click
        userToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const isExpanded = userToggle.getAttribute('aria-expanded') === 'true';
            
            if (isExpanded) {
                closeDropdown();
            } else {
                openDropdown();
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!userToggle.contains(e.target) && !userDropdown.contains(e.target)) {
                closeDropdown();
            }
        });
        
        // Close dropdown on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeDropdown();
            }
        });
        
        function openDropdown() {
            userToggle.setAttribute('aria-expanded', 'true');
            userDropdown.classList.add('show');
        }
        
        function closeDropdown() {
            userToggle.setAttribute('aria-expanded', 'false');
            userDropdown.classList.remove('show');
        }
    }
});

// Mobile navigation toggle (if needed in future)
function initMobileNav() {
    // Placeholder for mobile navigation functionality
    console.log('Mobile navigation initialized');
}

// Initialize all components
document.addEventListener('DOMContentLoaded', function() {
    initMobileNav();
});
