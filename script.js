// Text size controls (remembered between visits)
(function () {
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.ts-btn');

  function setSize(size) {
    root.setAttribute('data-text-size', size);
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.size === size));
    });
    try { localStorage.setItem('textSize', size); } catch (e) {}
  }

  var saved = null;
  try { saved = localStorage.getItem('textSize'); } catch (e) {}
  if (saved) setSize(saved);

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { setSize(b.dataset.size); });
  });
})();

// Call-back form: friendly validation.
// NOTE: there is no server yet. Connect this to a form service (e.g. Formspree,
// Netlify Forms) or your email to actually receive requests.
(function () {
  var form = document.getElementById('callback-form');
  if (!form) return;
  var errorBox = document.getElementById('form-error');
  var success = document.getElementById('form-success');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name;
    var phone = form.elements.phone;
    var problems = [];

    [name, phone].forEach(function (f) { f.removeAttribute('aria-invalid'); });

    if (!name.value.trim()) {
      problems.push('Please tell us your name.');
      name.setAttribute('aria-invalid', 'true');
    }
    if (phone.value.replace(/\D/g, '').length < 7) {
      problems.push('Please check your phone number. It looks a little short.');
      phone.setAttribute('aria-invalid', 'true');
    }

    if (problems.length) {
      errorBox.textContent = problems.join(' ');
      errorBox.hidden = false;
      success.hidden = true;
      (name.getAttribute('aria-invalid') ? name : phone).focus();
      return;
    }

    errorBox.hidden = true;
    success.hidden = false;
    form.reset();
    success.setAttribute('tabindex', '-1');
    success.focus();
  });
})();

document.getElementById('year').textContent = new Date().getFullYear();
