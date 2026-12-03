const all=[...document.querySelectorAll('section[lang]')],buttons=[...document.querySelectorAll('nav button')];
function show(l){all.forEach(s=>s.hidden=s.lang!==l);buttons.forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));document.documentElement.lang=l}
buttons.forEach(b=>b.onclick=()=>show(b.dataset.l));
show(/^tr/i.test(new URLSearchParams(location.search).get('lang')||navigator.language)?'tr':'en');
