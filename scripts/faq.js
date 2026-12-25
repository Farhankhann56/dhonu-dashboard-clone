// script.js

document.addEventListener('DOMContentLoaded', function() {
    let openTimeouts = new Map(); // To handle delayed height calculation

    document.addEventListener('click', function(e) {
            const item = e.target.closest('.question-item');
            if (!item) return;
            (function() {
            const wasOpen = this.classList.contains('open');
            this.classList.toggle('open');

            const column = this.closest('.faq-column') || this.closest('.faq-column-2');
            if (!column) return;

            clearTimeout(openTimeouts.get(this)); // Clear any pending timeout

            if (!wasOpen) {
                // Delay height calculation to allow CSS transition to start
                const timeout = setTimeout(() => {
                    calculateAndSetHeight(column);
                }, 10);
                openTimeouts.set(this, timeout);
            } else {
                // For closing, recalculate after a short delay to allow transition
                setTimeout(() => {
                    calculateAndSetHeight(column);
                }, 300); // Match the CSS transition duration
            }

            updateHasOpenClass(column);
            }).call(item);
    });

    function updateHasOpenClass(column) {
        const openItems = column.querySelectorAll('.question-item.open');
        if (openItems.length > 0) {
            column.classList.add('has-open');
        } else {
            column.classList.remove('has-open');
        }
    }

    function calculateAndSetHeight(column) {
        // Reset height temporarily to calculate natural height
        column.style.height = 'auto';
        const naturalHeight = column.scrollHeight;
        column.style.height = naturalHeight + 'px';

        // If no open items, revert to original height after transition
        const openItems = column.querySelectorAll('.question-item.open');
        if (openItems.length === 0) {
            const originalHeight = column.classList.contains('faq-column') ? '422px' : '300px';
            setTimeout(() => {
                column.style.height = originalHeight;
            }, 10);
        }
    }

    // Initial check
    document.querySelectorAll('.faq-column, .faq-column-2').forEach(function(column) {
        updateHasOpenClass(column);
        if (column.classList.contains('has-open')) {
            calculateAndSetHeight(column);
        }
    });
});