/**
 * UA Portal Design - Main JavaScript
 * Core functionality for the Ukrainian portal design
 */

(function(window, document, $) {
    'use strict';

    // Initialize on DOM ready
    $(document).ready(function() {
        initializePortal();
    });

    /**
     * Initialize main portal functionality
     */
    function initializePortal() {
        initializeHeader();
        initializeDropdowns();
        initializeAccessibility();
    }

    /**
     * Initialize header functionality
     */
    function initializeHeader() {
        // User menu dropdown
        const userToggle = document.querySelector('.user-toggle');
        const userDropdown = document.querySelector('.user-dropdown');

        if (userToggle && userDropdown) {
            userToggle.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                const isExpanded = userToggle.getAttribute('aria-expanded') === 'true';
                userToggle.setAttribute('aria-expanded', !isExpanded);
                userDropdown.classList.toggle('show');
            });

            // Close dropdown when clicking outside
            document.addEventListener('click', function(e) {
                if (!userToggle.contains(e.target) && !userDropdown.contains(e.target)) {
                    userToggle.setAttribute('aria-expanded', 'false');
                    userDropdown.classList.remove('show');
                }
            });

            // Close dropdown on escape key
            document.addEventListener('keydown', function(e) {
                if (e.key === 'Escape' && userDropdown.classList.contains('show')) {
                    userToggle.setAttribute('aria-expanded', 'false');
                    userDropdown.classList.remove('show');
                    userToggle.focus();
                }
            });
        }

        // Mobile navigation toggle (if needed in future)
        initializeMobileNav();
    }

    /**
     * Initialize mobile navigation
     */
    function initializeMobileNav() {
        // Placeholder for mobile navigation functionality
        // Can be expanded when mobile menu is implemented
    }

    /**
     * Initialize dropdown functionality
     */
    function initializeDropdowns() {
        // Generic dropdown handling for select elements
        $('select.form-control').each(function() {
            const $select = $(this);
            
            // Add custom styling classes if needed
            $select.on('focus', function() {
                $(this).addClass('focused');
            }).on('blur', function() {
                $(this).removeClass('focused');
            });
        });
    }

    /**
     * Initialize accessibility features
     */
    function initializeAccessibility() {
        // Skip navigation link
        const skipLink = document.createElement('a');
        skipLink.href = '#main-content';
        skipLink.className = 'skip-link';
        skipLink.textContent = 'Перейти до основного контенту';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: #000;
            color: #fff;
            padding: 8px 16px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1000;
            transition: top 0.3s;
        `;

        skipLink.addEventListener('focus', function() {
            this.style.top = '6px';
        });

        skipLink.addEventListener('blur', function() {
            this.style.top = '-40px';
        });

        document.body.insertBefore(skipLink, document.body.firstChild);

        // Add focus management for modals and dropdowns
        initializeFocusManagement();
    }

    /**
     * Initialize focus management
     */
    function initializeFocusManagement() {
        // Trap focus within modals when open
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                const modal = document.querySelector('.modal.show');
                if (modal) {
                    trapFocus(e, modal);
                }
            }
        });
    }

    /**
     * Trap focus within a container
     */
    function trapFocus(e, container) {
        const focusableElements = container.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }

    /**
     * Utility function to show notifications
     */
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show`;
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Закрити"></button>
        `;

        const container = document.querySelector('.flash-messages') || document.querySelector('main');
        if (container) {
            container.insertBefore(notification, container.firstChild);
            
            // Auto-hide after 5 seconds
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 150);
            }, 5000);
        }
    }

    /**
     * Utility function to format file sizes
     */
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Б';
        
        const k = 1024;
        const sizes = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    // Export utility functions for use in other modules
    window.UAPortal = window.UAPortal || {};
    window.UAPortal.utils = {
        showNotification: showNotification,
        formatFileSize: formatFileSize,
        trapFocus: trapFocus
    };

})(window, document, jQuery);
