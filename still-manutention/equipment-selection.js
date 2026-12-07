/* Multi-select equipment cards for step 1 of the STILL request form. */
(function () {
  'use strict';

  function init() {
    var step = document.querySelector('[data-form="step"]');
    if (!step) return;

    var inputs = Array.prototype.slice.call(
      step.querySelectorAll('input[type="checkbox"][name^="reponse_1_"]')
    );
    var error = step.querySelector('.still-equipment-error');
    if (!inputs.length) return;

    function sync(input) {
      var card = input.closest('label');
      if (card) card.classList.toggle('is-selected', input.checked);
      input.removeAttribute('aria-invalid');
    }

    inputs.forEach(sync);
    step.addEventListener('change', function (event) {
      if (inputs.indexOf(event.target) === -1) return;
      sync(event.target);
      if (inputs.some(function (input) { return input.checked; })) {
        if (error) error.hidden = true;
        inputs.forEach(function (input) { input.removeAttribute('aria-invalid'); });
      }
    });

    // Intercept the multistep handler only when no equipment has been selected.
    document.addEventListener('click', function (event) {
      var target = event.target;
      var next = target && target.closest ? target.closest('[data-form="next-btn"]') : null;
      if (!next || !step.contains(next)) return;
      if (inputs.some(function (input) { return input.checked; })) {
        if (error) error.hidden = true;
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (error) error.hidden = false;
      inputs.forEach(function (input) { input.setAttribute('aria-invalid', 'true'); });
      inputs[0].focus();
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
