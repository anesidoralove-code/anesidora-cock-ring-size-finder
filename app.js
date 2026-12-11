/* Anesidora Cock Ring Size Finder. No external requests or measurement storage. */
(() => {
  'use strict';
  const form = document.getElementById('asr-form');
  if (!form) return;

  const softInput = document.getElementById('asr-soft');
  const erectInput = document.getElementById('asr-erect');
  const error = document.getElementById('asr-error');
  let unit = 'cm';

  const asCm = value => unit === 'in' ? value * 2.54 : value;
  const diameterMm = circumferenceCm => circumferenceCm * 10 / Math.PI;
  const display = (number, decimals = 1) => number.toFixed(decimals).replace(/\.0$/, '');
  const selected = name => form.querySelector(`input[name="${name}"]:checked`).value;

  function clearResult() {
    document.getElementById('asr-output').hidden = true;
    document.getElementById('asr-empty').hidden = false;
    error.hidden = true;
    softInput.removeAttribute('aria-invalid');
    erectInput.removeAttribute('aria-invalid');
  }

  function switchUnit(next) {
    if (next === unit) return;
    // Convert typed measurements instead of silently changing their meaning.
    [softInput, erectInput].forEach(input => {
      if (input.value.trim() === '') return;
      const numeric = Number(input.value);
      if (Number.isFinite(numeric)) input.value = String(Number((next === 'in' ? numeric / 2.54 : numeric * 2.54).toFixed(6)));
    });
    unit = next;
    document.querySelectorAll('.asr-unit').forEach(button => {
      const active = button.dataset.unit === unit;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-unit-display]').forEach(label => { label.textContent = unit; });
    softInput.placeholder = unit === 'cm' ? 'e.g. 14.5' : 'e.g. 5.7';
    erectInput.placeholder = unit === 'cm' ? 'e.g. 15' : 'e.g. 5.9';
    if (!document.getElementById('asr-output').hidden) calculate();
  }

  function fail(message, input) {
    error.textContent = message;
    error.hidden = false;
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      input.focus();
    }
    document.getElementById('asr-output').hidden = true;
    document.getElementById('asr-empty').hidden = false;
  }

  function calculate() {
    error.hidden = true;
    softInput.removeAttribute('aria-invalid');
    erectInput.removeAttribute('aria-invalid');
    const soft = Number(softInput.value);
    const erectProvided = erectInput.value.trim() !== '';
    const erect = erectProvided ? Number(erectInput.value) : null;

    if (softInput.value.trim() === '' || !Number.isFinite(soft) || soft <= 0 || asCm(soft) > 100) {
      fail('Enter a positive soft circumference in the selected unit.', softInput);
      return;
    }
    if (erectProvided && (!Number.isFinite(erect) || erect <= 0 || asCm(erect) > 100)) {
      fail('Enter a positive erect circumference, or leave this optional field blank.', erectInput);
      return;
    }

    const softCm = asCm(soft);
    const mm = diameterMm(softCm);
    const placement = selected('placement');
    const ringType = selected('ringType');

    document.getElementById('asr-placement').textContent = placement === 'base' ? 'WORN AROUND PENIS + TESTICLES' : 'WORN AROUND PENIS ONLY';
    document.getElementById('asr-diameter-mm').textContent = display(mm);
    document.getElementById('asr-diameter-in').textContent = `${display(mm / 25.4, 2)} in equivalent diameter`;
    document.getElementById('asr-circumference').textContent = `${display(softCm)} cm / ${display(softCm / 2.54, 2)} in`;

    const erectRow = document.getElementById('asr-erect-row');
    const difference = document.getElementById('asr-difference');
    erectRow.hidden = !erectProvided;
    difference.hidden = true;
    if (erectProvided) {
      const erectCm = asCm(erect);
      document.getElementById('asr-erect-diameter').textContent = `${display(diameterMm(erectCm))} mm / ${display(diameterMm(erectCm) / 25.4, 2)} in`;
      // A 10% difference is only a prompt to recheck technique, not a clinical threshold.
      if (Math.abs(erectCm - softCm) / softCm > 0.10) {
        difference.textContent = 'Your two readings differ by more than 10%. Double-check that you measured the same position and used the same string tension. Do not average them automatically.';
        difference.hidden = false;
      }
    }

    const advice = {
      stretchy: 'For a stretchy ring, check the product’s stated minimum and maximum fit or stretch range. The unstretched opening alone may not tell you how it will feel.',
      adjustable: 'For an adjustable ring, check the product’s usable opening range and how it releases. Start at a comfortable setting.',
      rigid: 'Rigid rings do not stretch. Do not choose one from this conversion alone; follow the specific maker’s sizing and removal instructions. An adjustable or stretchy ring is a simpler starting point.'
    };
    document.getElementById('asr-type-advice').textContent = advice[ringType];
    document.getElementById('asr-empty').hidden = true;
    document.getElementById('asr-output').hidden = false;
  }

  form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
  document.querySelectorAll('.asr-unit').forEach(button => button.addEventListener('click', () => switchUnit(button.dataset.unit)));
  [softInput, erectInput].forEach(input => input.addEventListener('input', clearResult));
  form.querySelectorAll('input[type="radio"]').forEach(input => input.addEventListener('change', clearResult));
})();
