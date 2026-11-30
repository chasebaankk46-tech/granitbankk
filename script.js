document.getElementById('menuToggle').addEventListener('click', function () {
  const nav = document.getElementById('mobileNav');
  const open = nav.classList.toggle('open');
  this.setAttribute('aria-expanded', String(open));
});

const data = [[2010,13],[2011,33],[2012,51],[2013,73],[2014,142],[2015,152],[2016,228],[2017,307],[2018,354],[2019,398],[2020,574],[2021,684],[2022,1063],[2023,1313],[2024,1673],[2025,1864]];
const max = 1864;
const bars = document.getElementById('bars');
const axis = document.getElementById('axis');

data.forEach(function (d) {
  const bar = document.createElement('div');
  bar.className = 'bar';
  bar.style.height = (d[1] / max * 100) + '%';
  bar.innerHTML = '<span>' + d[0] + ' · ' + d[1].toLocaleString('fr-FR') + '</span>';
  bars.appendChild(bar);

  const label = document.createElement('i');
  label.textContent = d[0];
  axis.appendChild(label);
});

const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('in');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });

const countObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseFloat(el.dataset.count);
    const decimals = target % 1 !== 0;
    let start = null;

    function step(now) {
      if (!start) start = now;
      const progress = Math.min((now - start) / 1100, 1);
      const value = target * (1 - Math.pow(1 - progress, 3));
      el.textContent = decimals
        ? value.toFixed(2).replace('.', ',')
        : Math.round(value).toLocaleString('fr-FR');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    countObserver.unobserve(el);
  });
}, { threshold: .5 });
document.querySelectorAll('[data-count]').forEach(function (el) { countObserver.observe(el); });