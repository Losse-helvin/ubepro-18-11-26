/* Multi-select UI and validation for step 4 of the security form. */
(function () {
  'use strict';

  function initMaterialSelection() {
    var step = document.querySelector('[data-answer="step-4"]');
    if (!step) return;

    var inputs = Array.prototype.slice.call(
      step.querySelectorAll('input[type="checkbox"][name^="reponse_4_"]')
    );
    var error = step.querySelector('.material-choice-error');
    if (!inputs.length) return;

    function syncChoice(input) {
      var card = input.closest('label');
      if (card) card.classList.toggle('is-selected', input.checked);
      input.removeAttribute('aria-invalid');
    }

    inputs.forEach(syncChoice);

    step.addEventListener('change', function (event) {
      var input = event.target;
      if (inputs.indexOf(input) === -1) return;
      syncChoice(input);
      if (error && inputs.some(function (choice) { return choice.checked; })) {
        error.hidden = true;
        inputs.forEach(function (choice) { choice.removeAttribute('aria-invalid'); });
      }
    });

    // Stop Formly's delegated next-step handler until at least one option is selected.
    document.addEventListener('click', function (event) {
      var target = event.target;
      var next = target && target.closest ? target.closest('[data-form="next-btn"]') : null;
      if (!next || !step.contains(next)) return;

      var hasSelection = inputs.some(function (input) { return input.checked; });
      if (hasSelection) {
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
    document.addEventListener('DOMContentLoaded', initMaterialSelection);
  } else {
    initMaterialSelection();
  }
})();
