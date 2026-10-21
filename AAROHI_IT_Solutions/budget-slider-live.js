(() => {
  'use strict';

  // Kept in its own file so unrelated site JavaScript cannot prevent the budget
  // value from updating while the range control is moved.
  function initBudgetSlider() {
    const slider = document.getElementById('quote-budget-range');
    const priceLabel = document.getElementById('quote-budget-value');
    if (!slider || !priceLabel) return;

    const formatRupees = value => `₹${Number(value).toLocaleString('en-IN')}`;

    function updateBudgetDisplay() {
      const value = Number(slider.value);
      const min = Number(slider.min || 0);
      const max = Number(slider.max || 100);
      const progress = max > min
        ? Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100))
        : 0;

      priceLabel.textContent = formatRupees(value);
      slider.style.setProperty('--range-progress', `${progress}%`);
      slider.setAttribute('aria-valuetext', formatRupees(value));
    }

    // input fires continuously during pointer/touch dragging; the other events
    // cover keyboard adjustments and final value changes as well.
    slider.addEventListener('input', updateBudgetDisplay);
    slider.addEventListener('change', updateBudgetDisplay);
    slider.addEventListener('keyup', updateBudgetDisplay);
    slider.addEventListener('pointerup', updateBudgetDisplay);
    slider.addEventListener('touchend', updateBudgetDisplay, { passive: true });
    updateBudgetDisplay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBudgetSlider, { once: true });
  } else {
    initBudgetSlider();
  }
})();
