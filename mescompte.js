(function () {
  const drawer = document.getElementById('drawer');
  const scrim = document.getElementById('scrim');
  const wrap = document.getElementById('sheetWrap');
  const body = document.getElementById('sheetBody');
  const toastEl = document.getElementById('toast');

  function toast(t) {
    toastEl.textContent = t;
    toastEl.classList.add('on');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('on'); }, 1900);
  }

  function go(v) {
    document.querySelectorAll('.view').forEach(function (s) { s.classList.remove('on'); });
    document.getElementById('v-' + v).classList.add('on');
    document.querySelectorAll('.dnav a').forEach(function (a) {
      a.classList.toggle('active', a.dataset.go === v);
    });
    drawer.classList.remove('on');
    scrim.classList.remove('on');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.getElementById('burger').addEventListener('click', function () {
    drawer.classList.add('on');
    scrim.classList.add('on');
  });

  scrim.addEventListener('click', function () {
    drawer.classList.remove('on');
    scrim.classList.remove('on');
  });

  document.addEventListener('click', function (e) {
    const g = e.target.closest('[data-go]');
    if (g) { go(g.dataset.go); return; }
    const t = e.target.closest('[data-toast]');
    if (t) { toast(t.dataset.toast); return; }
    const s = e.target.closest('[data-sheet]');
    if (s) { openSheet(s.dataset.sheet); }
  });

  document.querySelectorAll('.sw').forEach(function (b) {
    b.addEventListener('click', function () { b.classList.toggle('on'); });
  });

  const sheets = {
    blocage: {
      title: 'Compte bloqué',
      html: '<p>Le compte ne peut effectuer de demande. Veuillez le débloquer, merci.</p>',
      actions: [['Fermer', 'close'], ['Remplir un virement', 'form']]
    },
    rib: {
      title: 'Coordonnées bancaires',
      html: '<p>IBAN<br><b>HU84 1210 0011 1048 9271 3054 0010</b><br><br>BIC<br><b>BNPAFRPP273</b></p>',
      actions: [['Copier le RIB', 'toast'], ['Fermer', 'close']]
    },
    recharge: {
      title: 'Recharge',
      html: '<p>Recharger le compte depuis un compte externe.</p><div class="fld" style="margin-top:12px"><label>Montant (€)</label><input value="200,00"></div>',
      actions: [['Valider', 'toast'], ['Annuler', 'close']]
    },
    avantages: {
      title: 'Avantages Gold',
      html: '<p>Assurance voyage, accès salons, cashback chez nos partenaires.</p>',
      actions: [['Voir mes avantages', 'toast'], ['Fermer', 'close']]
    },
    payer: {
      title: 'Payer',
      html: '<p>Scanner un QR code ou payer un commerçant.</p>',
      actions: [['Scanner', 'toast'], ['Fermer', 'close']]
    },
    plafond: {
      title: 'Plafond mensuel',
      html: '<p>Paiements carte : 1 250 € utilisés sur 3 000 € ce mois-ci.</p>',
      actions: [['Modifier', 'toast'], ['Fermer', 'close']]
    },
    details: {
      title: 'Détails de la carte',
      html: '<p>Carte Gold Mastercard •••• 5421<br>Titulaire : Daniela Françoise<br>Expiration : 09/29<br>Statut : bloquée</p>',
      actions: [['Fermer', 'close']]
    },
    securite: {
      title: 'Sécurité de la carte',
      html: '<p>Verrouillage temporaire, paiement sans contact, paiements en ligne.</p>',
      actions: [['Gérer', 'toast'], ['Fermer', 'close']]
    },
    options: {
      title: 'Options',
      html: '<p>Personnaliser le code, renouveler la carte, activer le sans contact.</p>',
      actions: [['Configurer', 'toast'], ['Fermer', 'close']]
    },
    form: {
      title: 'Nouveau virement',
      html:
        '<div class="fld two"><div class="fld"><label>Nom</label><input id="fn" placeholder="Dubois"></div>' +
        '<div class="fld"><label>Prénom</label><input id="fp" placeholder="Julien"></div></div>' +
        '<div class="fld"><label>Banque</label><input id="fb" placeholder="Granit Bank"></div>' +
        '<div class="fld"><label>BIC</label><input id="fbic" placeholder="BNPAFRPP273"></div>' +
        '<div class="fld"><label>IBAN</label><input id="fib" placeholder="HU84 1210 0011 1048 9271 3054 0010"></div>' +
        '<div class="fld"><label>Motif</label><input id="fm" placeholder="Remboursement"></div>' +
        '<div class="fld"><label>Montant (solde : 274.800,00 €)</label><input id="fa" placeholder="0,00"></div>' +
        '<div class="note"><span>●</span><div><b>Compte bloqué</b>Le virement sera enregistré et exécuté après déblocage.</div></div>',
      actions: [['Valider le virement', 'submit'], ['Annuler', 'close']]
    }
  };

  function openSheet(key) {
    const s = sheets[key];
    if (!s) return;
    body.innerHTML = '<h3>' + s.title + '</h3>' + s.html +
      '<div class="btn-row">' + s.actions.map(function (a, i) {
        return '<button class="btn btn-b ' + (i === 0 ? 'btn-p' : '') + '" data-act="' + a[1] + '">' + a[0] + '</button>';
      }).join('') + '</div>';
    wrap.classList.add('on');
  }

  function closeSheet() { wrap.classList.remove('on'); }

  wrap.addEventListener('click', function (e) {
    if (e.target === wrap) return closeSheet();
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.dataset.act;
    if (act === 'close') closeSheet();
    if (act === 'toast') { closeSheet(); toast('Demande prise en compte'); }
    if (act === 'form') openSheet('form');
    if (act === 'submit') {
      const nom = document.getElementById('fn').value.trim();
      const prenom = document.getElementById('fp').value.trim();
      const iban = document.getElementById('fib').value.trim();
      const montant = document.getElementById('fa').value.trim();
      if (!nom || !prenom || !iban || !montant) { toast('Complétez tous les champs'); return; }
      closeSheet();
      toast('Virement enregistré — en attente de déblocage');
    }
  });

  document.getElementById('btnDebloquer').addEventListener('click', function () {
    document.querySelectorAll('#v-cartes .card3d').forEach(function (c) {
      const chip = c.querySelector('.cstat');
      if (chip) { chip.textContent = 'Actif'; chip.classList.replace('blk', 'act'); }
    });
    toast('Cartes débloquées');
  });
})();