/**
 * UA Portal Design - Dataset Creation Module
 * JavaScript functionality for dataset creation pages
 */

(function(window, document, $) {
    'use strict';

    // Initialize dataset creation functionality
    $(document).ready(function() {
        if (isDatasetCreatePage()) {
            initializeDatasetCreation();
        }
    });

    /**
     * Check if current page is dataset creation page
     */
    function isDatasetCreatePage() {
        return document.querySelector('.dataset-create-layout') !== null;
    }

    /**
     * Initialize dataset creation functionality
     */
    function initializeDatasetCreation() {
        initializeFormValidation();
        initializeCharacterCounters();
        initializeStageNavigation();
        initializeFormAutoSave();
        initializeFieldHelpers();
    }

    /**
     * Initialize form validation
     */
    function initializeFormValidation() {
        const form = document.querySelector('.dataset-form-wrapper form');
        if (!form) return;

        // Real-time validation for description field
        const descriptionField = form.querySelector('#field-notes');
        if (descriptionField) {
            descriptionField.addEventListener('input', function() {
                validateDescriptionField(this);
            });

            descriptionField.addEventListener('blur', function() {
                validateDescriptionField(this);
            });
        }

        // Validation for collection basis field (ID uses hyphen in template)
        const collectionBasisField = form.querySelector('#field-collection-basis') || form.querySelector('[name="collection_basis"]');
        if (collectionBasisField) {
            collectionBasisField.addEventListener('input', function() {
                validateCollectionBasisField(this);
            });
        }

        // Form submission validation
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showValidationErrors();
            }
        });
    }

    /**
     * Validate description field
     */
    function validateDescriptionField(field) {
        const value = field.value.trim();
        const minLength = 10;
        const maxLength = 4000;
        
        clearFieldError(field);

        if (value.length === 0) {
            showFieldError(field, "Опис є обов'язковим полем");
            return false;
        }

        if (value.length < minLength) {
            showFieldError(field, `Мінімальна довжина опису: ${minLength} символів`);
            return false;
        }

        if (value.length > maxLength) {
            showFieldError(field, `Максимальна довжина опису: ${maxLength} символів`);
            return false;
        }

        showFieldSuccess(field);
        return true;
    }

    /**
     * Validate collection basis field
     */
    function validateCollectionBasisField(field) {
        const value = field.value.trim();
        const minLength = 50;
        const maxLength = 500;
        
        clearFieldError(field);

        if (value.length > 0) {
            if (value.length < minLength) {
                showFieldError(field, `Мінімальна довжина: ${minLength} символів`);
                return false;
            }

            if (value.length > maxLength) {
                showFieldError(field, `Максимальна довжина: ${maxLength} символів`);
                return false;
            }
        }

        showFieldSuccess(field);
        return true;
    }

    /**
     * Validate entire form
     */
    function validateForm(form) {
        let isValid = true;
        
        // Validate title
        const titleField = form.querySelector('#field-title');
        if (titleField && !titleField.value.trim()) {
            showFieldError(titleField, "Назва є обов'язковим полем");
            isValid = false;
        }

        // Validate description
        const descriptionField = form.querySelector('#field-notes');
        if (descriptionField && !validateDescriptionField(descriptionField)) {
            isValid = false;
        }

        // Validate collection basis if present
        const collectionBasisField = form.querySelector('#field-collection-basis') || form.querySelector('[name="collection_basis"]');
        if (collectionBasisField && !validateCollectionBasisField(collectionBasisField)) {
            isValid = false;
        }

        return isValid;
    }

    /**
     * Show field error
     */
    function showFieldError(field, message) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        
        let errorElement = field.parentNode.querySelector('.invalid-feedback');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'invalid-feedback';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }

    /**
     * Show field success
     */
    function showFieldSuccess(field) {
        field.classList.add('is-valid');
        field.classList.remove('is-invalid');
        
        const errorElement = field.parentNode.querySelector('.invalid-feedback');
        if (errorElement) {
            errorElement.remove();
        }
    }

    /**
     * Clear field error
     */
    function clearFieldError(field) {
        field.classList.remove('is-invalid', 'is-valid');
        
        const errorElement = field.parentNode.querySelector('.invalid-feedback');
        if (errorElement) {
            errorElement.remove();
        }
    }

    /**
     * Show validation errors summary
     */
    function showValidationErrors() {
        const errorFields = document.querySelectorAll('.is-invalid');
        if (errorFields.length > 0) {
            errorFields[0].focus();
            
            if (window.UAPortal && window.UAPortal.utils) {
                window.UAPortal.utils.showNotification(
                    'Будь ласка, виправте помилки у формі перед збереженням.',
                    'danger'
                );
            }
        }
    }

    /**
     * Initialize character counters
     */
    function initializeCharacterCounters() {
        const fieldsWithCounters = [
            { selector: '#field-notes', min: 10, max: 4000 },
            { selector: '#field-collection-basis', min: 50, max: 500 },
            { selector: '#field-tags', min: 3, max: 100 }
        ];

        fieldsWithCounters.forEach(config => {
            const field = document.querySelector(config.selector);
            if (field) {
                addCharacterCounter(field, config.min, config.max);
            }
        });
    }

    /**
     * Add character counter to field
     */
    function addCharacterCounter(field, min, max) {
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        field.parentNode.appendChild(counter);

        function updateCounter() {
            const length = field.value.length;
            counter.textContent = `${length}/${max} символів`;
            
            counter.classList.remove('warning', 'error');
            
            if (length > max) {
                counter.classList.add('error');
            } else if (length > max * 0.9) {
                counter.classList.add('warning');
            }
        }

        field.addEventListener('input', updateCounter);
        updateCounter();
    }

    /**
     * Initialize stage navigation
     */
    function initializeStageNavigation() {
        const stageButtons = document.querySelectorAll('.step-title.btn-link');
        
        stageButtons.forEach(button => {
            button.addEventListener('click', function(e) {
                const form = document.querySelector('.dataset-form-wrapper form');
                if (form && !validateForm(form)) {
                    e.preventDefault();
                    showValidationErrors();
                }
            });
        });
    }

    /**
     * Initialize form auto-save
     */
    function initializeFormAutoSave() {
        const form = document.querySelector('.dataset-form-wrapper form');
        if (!form) return;

        let autoSaveTimeout;
        const autoSaveDelay = 5000; // 5 seconds

        const fields = form.querySelectorAll('input, textarea, select');
        fields.forEach(field => {
            field.addEventListener('input', function() {
                clearTimeout(autoSaveTimeout);
                autoSaveTimeout = setTimeout(() => {
                    autoSaveForm(form);
                }, autoSaveDelay);
            });
        });
    }

    /**
     * Auto-save form data
     */
    function autoSaveForm(form) {
        const formData = new FormData(form);
        const data = {};
        
        for (const [key, value] of formData.entries()) {
            data[key] = value;
        }

        // Save to localStorage as backup
        localStorage.setItem('ua_dataset_draft', JSON.stringify({
            data: data,
            timestamp: new Date().toISOString()
        }));

        console.log('Form auto-saved to localStorage');
    }

    /**
     * Initialize field helpers
     */
    function initializeFieldHelpers() {
        // Add placeholder text for better UX
        const titleField = document.querySelector('#field-title');
        if (titleField && !titleField.placeholder) {
            titleField.placeholder = 'Введіть назву набору даних...';
        }

        const descriptionField = document.querySelector('#field-notes');
        if (descriptionField && !descriptionField.placeholder) {
            descriptionField.placeholder = 'Опишіть набір даних, його призначення та зміст...';
        }

        // Add help text for complex fields
        addFieldHelpText();
    }

    /**
     * Add help text to fields
     */
    function addFieldHelpText() {
        const helpTexts = {
            '#field-notes': 'Надайте детальний опис набору даних. Мінімум 10 символів, максимум 4000.',
            '#field-collection-basis': 'Вкажіть підставу для збору даних та їх призначення (50-500 символів).',
            '#field-tags': 'Введіть ключові слова через кому для полегшення пошуку.'
        };

        Object.entries(helpTexts).forEach(([selector, text]) => {
            const field = document.querySelector(selector);
            if (field && !field.parentNode.querySelector('.form-text')) {
                const helpElement = document.createElement('div');
                helpElement.className = 'form-text';
                helpElement.textContent = text;
                field.parentNode.appendChild(helpElement);
            }
        });
    }

    /**
     * Restore form data from localStorage if available
     */
    function restoreFormData() {
        const savedData = localStorage.getItem('ua_dataset_draft');
        if (savedData) {
            try {
                const parsed = JSON.parse(savedData);
                const form = document.querySelector('.dataset-form-wrapper form');
                
                if (form && confirm('Знайдено збережені дані форми. Відновити їх?')) {
                    Object.entries(parsed.data).forEach(([key, value]) => {
                        const field = form.querySelector(`[name="${key}"]`);
                        if (field) {
                            field.value = value;
                        }
                    });
                    
                    // Clear saved data after restoration
                    localStorage.removeItem('ua_dataset_draft');
                }
            } catch (e) {
                console.error('Error restoring form data:', e);
            }
        }
    }

    // Initialize data restoration
    restoreFormData();

})(window, document, jQuery);
