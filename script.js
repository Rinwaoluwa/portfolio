// ---------- Task planner ----------
const taskForm = document.getElementById('taskForm');
if (taskForm) {
  const input = document.getElementById('taskInput');
  const list = document.getElementById('taskList');
  const count = document.getElementById('count');
  const KEY = 'portfolio.planner.tasks';             // namespaced: every site on the same host shares localStorage
  let tasks = [];                                   // array of {id, text, done}
  try {                                             // keep only well-formed tasks, whatever is in storage
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(saved)) tasks = saved.filter(function (t) { return t && typeof t.text === 'string'; })
      .map(function (t, i) { return { id: t.id || Date.now() + i, text: t.text, done: !!t.done }; });
  } catch (e) { tasks = []; }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch (e) {} }

  function render() {                               // rebuilds the list from the array
    list.innerHTML = '';
    tasks.forEach(function (task) {
      const li = document.createElement('li');
      if (task.done) li.classList.add('done');
      const box = document.createElement('input');
      box.type = 'checkbox'; box.checked = task.done; box.dataset.id = task.id;
      box.setAttribute('aria-label', 'Mark "' + task.text + '" as completed');
      box.addEventListener('change', function () { toggleTask(task.id); });
      const span = document.createElement('span'); span.textContent = task.text;
      const del = document.createElement('button');
      del.className = 'del'; del.textContent = 'Delete';
      del.addEventListener('click', function () { li.classList.add('leaving'); setTimeout(function () { deleteTask(task.id); }, 280); });
      li.append(box, span, del); list.appendChild(li);
    });
    const left = tasks.filter(function (t) { return !t.done; }).length;
    count.textContent = tasks.length ? left + ' of ' + tasks.length + ' tasks left' : 'No tasks yet. Add your first one above.';
  }
  function addTask(text) { tasks.push({ id: Date.now() + Math.random(), text: text, done: false }); save(); render(); }
  // render() rebuilds the list, so put keyboard focus back where the person was working
  function toggleTask(id) {
    tasks = tasks.map(function (t) { return t.id === id ? { id: t.id, text: t.text, done: !t.done } : t; }); save(); render();
    const box = Array.prototype.find.call(list.querySelectorAll('input[type=checkbox]'), function (b) { return b.dataset.id === String(id); });
    if (box) box.focus();
  }
  function deleteTask(id) {
    const at = tasks.findIndex(function (t) { return t.id === id; });
    tasks = tasks.filter(function (t) { return t.id !== id; }); save(); render();
    const dels = list.querySelectorAll('.del');     // next task's Delete, else the previous one, else the input
    (dels[at] || dels[at - 1] || input).focus();
  }

  taskForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const text = input.value.trim();
    if (text === '') { input.value = ''; return; }
    addTask(text); input.value = ''; input.focus();
  });
  render();
}

// ---------- Contact form: validate, then hand the message to the visitor's email app ----------
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  const TO = 'peterodejobi9@gmail.com';
  function showError(field, msg) {
    document.getElementById(field.id + 'Err').textContent = msg;
    field.classList.toggle('bad', msg !== '');
    field.setAttribute('aria-invalid', msg !== '' ? 'true' : 'false');
    return msg === '';
  }
  function isValidEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }
  function isValidPhone(v) { return /^\+?[\d\s().-]{7,20}$/.test(v) && (v.match(/\d/g) || []).length >= 7; }

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name'), email = document.getElementById('email'),
          phone = document.getElementById('phone'), message = document.getElementById('message');
    const n = name.value.trim(), em = email.value.trim(), ph = phone.value.trim(), msg = message.value.trim();
    const results = [
      showError(name, n === '' ? 'Enter your name.' : ''),
      showError(email, em === '' ? 'Enter your email address.' :
                       !isValidEmail(em) ? 'Enter a valid email, like name@example.com.' : ''),
      showError(phone, ph !== '' && !isValidPhone(ph) ? 'Enter a phone number, like +1 780 555 0100, or leave this empty.' : ''),
      showError(message, msg === '' ? 'Write a message.' : '')
    ];
    const result = document.getElementById('result');
    result.textContent = '';
    if (!results.every(Boolean)) {
      contactForm.classList.remove('shake'); void contactForm.offsetWidth; contactForm.classList.add('shake');
      const firstBad = contactForm.querySelector('.bad'); if (firstBad) firstBad.focus();
      return;
    }
    // No server behind this page, so the message goes out through the visitor's own email app.
    const body = msg + '\n\n' + n + '\n' + em + (ph ? '\n' + ph : '');
    const ok = document.createElement('p');
    ok.className = 'ok';
    ok.textContent = 'Thanks, ' + n + '. Your email app should open with the message ready to send. If it does not, write to ' + TO + '.';
    result.appendChild(ok);
    location.href = 'mailto:' + TO + '?subject=' + encodeURIComponent('Message from ' + n + ' via your portfolio') + '&body=' + encodeURIComponent(body);
  });
}
