(function () {
  const IDENT = '5496453987535';
  const PASS  = '95094365';
  const CODE  = '59229';

  let pwd = '';
  let code = '';
  let step = 1;

  const card    = document.getElementById('authCard');
  const pwdDots = document.getElementById('pwdDots');
  const msg1    = document.getElementById('msg1');
  const msg2    = document.getElementById('msg2');
  const boxes   = document.getElementById('boxes');

  for (let i = 0; i < 5; i++) {
    const b = document.createElement('div');
    b.className = 'cbox';
    b.innerHTML = '<span class="pip"></span>';
    boxes.appendChild(b);
  }

  function buildKeypad(id, onKey) {
    const el = document.getElementById(id);
    ['1','2','3','4','5','6','7','8','9','C','0','OK'].forEach(function (k) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = k === 'C' ? 'Effacer' : k === 'OK' ? '↵' : k;
      b.className = 'key' + (k === 'C' ? ' fn' : '') + (k === 'OK' ? ' go' : '');
      b.addEventListener('click', function () { onKey(k); });
      el.appendChild(b);
    });
  }

  function renderPwd() {
    pwdDots.textContent = pwd.length ? '•'.repeat(pwd.length) : 'Clavier sécurisé';
    pwdDots.classList.toggle('empty', !pwd.length);
  }

  function renderCode() {
    Array.from(boxes.children).forEach(function (b, i) {
      b.classList.toggle('filled', i < code.length);
      b.classList.toggle('active', i === code.length);
    });
  }

  function shake() {
    card.classList.remove('shake');
    void card.offsetWidth;
    card.classList.add('shake');
  }

  function fail(el, text) {
    el.className = 'msg err';
    el.textContent = text;
    shake();
  }

  function clearMsg(el) { el.className = 'msg'; el.textContent = ''; }

  function goStep2() {
    step = 2;
    document.getElementById('s1').classList.replace('on', 'done');
    document.getElementById('s2').classList.add('on');
    document.getElementById('pane1').hidden = true;
    document.getElementById('pane2').hidden = false;
    renderCode();
  }

  function submitStep1() {
    const ident = document.getElementById('ident').value.trim();
    if (ident !== IDENT) return fail(msg1, 'Identifiant inconnu. Vérifiez le numéro saisi.');
    if (pwd.length < 8)  return fail(msg1, 'Le mot de passe comporte 8 chiffres.');
    if (pwd !== PASS) {
      pwd = ''; renderPwd();
      return fail(msg1, 'Mot de passe incorrect. Réessayez.');
    }
    msg1.className = 'msg ok';
    msg1.textContent = 'Identifiant reconnu — étape 2 sur 2.';
    setTimeout(goStep2, 420);
  }

  function submitStep2() {
    if (code.length < 5) return fail(msg2, 'Le code secret comporte 5 chiffres.');
    if (code !== CODE) {
      code = ''; renderCode();
      return fail(msg2, 'Code secret incorrect.');
    }
    msg2.className = 'msg ok';
    msg2.textContent = 'Authentification validée. Redirection…';
    setTimeout(function () { window.location.href = 'mescompte.html'; }, 700);
  }

  buildKeypad('kp1', function (k) {
    if (k === 'C')  { pwd = pwd.slice(0, -1); renderPwd(); return; }
    if (k === 'OK') { submitStep1(); return; }
    if (pwd.length < 8) { pwd += k; renderPwd(); }
    clearMsg(msg1);
  });

  buildKeypad('kp2', function (k) {
    if (k === 'C')  { code = code.slice(0, -1); renderCode(); return; }
    if (k === 'OK') { submitStep2(); return; }
    if (code.length < 5) { code += k; renderCode(); }
    clearMsg(msg2);
    if (code.length === 5) setTimeout(submitStep2, 220);
  });

  document.getElementById('clearPwd').addEventListener('click', function () {
    pwd = ''; renderPwd();
  });

  document.getElementById('backStep').addEventListener('click', function (e) {
    e.preventDefault();
    step = 1; code = '';
    document.getElementById('s2').classList.remove('on');
    document.getElementById('s1').classList.remove('done');
    document.getElementById('s1').classList.add('on');
    document.getElementById('pane2').hidden = true;
    document.getElementById('pane1').hidden = false;
    clearMsg(msg2);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { step === 1 ? submitStep1() : submitStep2(); }
  });

  renderPwd();
  renderCode();
})();