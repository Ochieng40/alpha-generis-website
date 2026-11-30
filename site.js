/* Alpha Generis site behaviour. Each block runs only on pages that have its elements. */
{
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const go = el => el && el.scrollIntoView({behavior: calm ? 'auto' : 'smooth', block: 'start'});
const AG = window.AG;
const store = {
  set(v){ try { sessionStorage.setItem('ag-enquiry', JSON.stringify(v)); } catch(e) {} },
  take(){ try { const v = JSON.parse(sessionStorage.getItem('ag-enquiry') || 'null'); sessionStorage.removeItem('ag-enquiry'); return v; } catch(e) { return null; } }
};
const IMG = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w||900}&q=70`;
const initials = n => n.split(' ').filter((x,i,a)=>i===0||i===a.length-1).map(x=>x[0]).join('');
const projCard = p => `<a class="pcard" href="${esc(p.url)}"><figure class="ph"><img src="${IMG(p.img,800)}" alt="" loading="lazy" width="800" height="500"><span class="chip">${esc(p.service)}</span></figure><div class="pbody"><p class="kind">${esc(p.client)} · ${esc(p.sector)}</p><h3>${esc(p.title)}</h3><p>${esc(p.line)}</p>${p.partner?`<p class="note" style="margin:0">With ${esc(p.partner)}</p>`:''}<span class="more">Read the case study</span></div></a>`;
const enquire = (type, msg) => { store.set({type, msg}); location.href = 'contact.html#form'; };

/* ---------- nav: current page, progress bar ---------- */
const page = document.body.dataset.page;
document.querySelectorAll('#links a').forEach(a => { if (a.dataset.p === page) { a.classList.add('on'); a.setAttribute('aria-current', 'page'); } });
addEventListener('scroll', () => { const h = document.documentElement; $('prog').style.width = (100 * h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) + '%'; }, {passive: true});
if ($('yr')) $('yr').textContent = new Date().getFullYear();

/* ---------- home: hero mark, "Reach". Shards assemble; a pulse travels out and lights the people it reaches; edges catch light; pointer adds depth ---------- */
if ($('hero-mark')) {
  const svg = $('hero-mark');
  const sh = [
    {p:[[5,305],[360,7],[282,233]], d:1.0, from:'-46px,-30px', r:-6},
    {p:[[5,407],[57,318],[208,276],[360,407]], d:.6, from:'-26px,40px', r:4},
    {p:[[330,163],[385,388],[277,303]], d:1.4, from:'48px,-14px', r:7}
  ];
  const CX = 196, CY = 250, R = 260;
  const IN = [[118,262],[214,176],[286,112],[178,236],[96,372],[168,344],[266,372],[300,330],[338,232],[352,318],[232,206],[142,384]];
  const OUT = [[40,190],[372,92],[18,236],[396,214],[214,452],[64,96]];
  const dist = ([x, y]) => Math.hypot(x - CX, y - CY);
  const delay = d => (0.15 + (d / R) * 2.6).toFixed(2);
  const pts = p => p.map(q => q.join(',')).join(' ');
  svg.innerHTML = `<defs><pattern id="hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)"><line x1="0" y1="0" x2="0" y2="7" stroke="rgba(200,242,122,.10)" stroke-width="1.2"/></pattern>
      <radialGradient id="rip" r=".5"><stop offset=".86" stop-color="#c8f27a" stop-opacity="0"/><stop offset=".97" stop-color="#c8f27a" stop-opacity=".3"/><stop offset="1" stop-color="#c8f27a" stop-opacity="0"/></radialGradient></defs>
    <circle class="rip" cx="${CX}" cy="${CY}" r="${R}" fill="url(#rip)"/>
    ${sh.map((s, i) => `<g class="hl" data-d="${s.d}"><g class="hs hs${i}" style="--from:${s.from};--r:${s.r}deg;--i:${i}">
        <polygon points="${pts(s.p)}" fill="rgba(47,138,107,.30)"/><polygon points="${pts(s.p)}" fill="url(#hatch)"/>
        <polygon class="edge" points="${pts(s.p)}" pathLength="1"/><polygon class="glint" points="${pts(s.p)}" pathLength="1" style="--g:${7 + i * 2.5}s"/></g></g>`).join('')}
    <g class="hl" data-d="1.8">${IN.map(d => `<circle class="hd" cx="${d[0]}" cy="${d[1]}" r="3.4" style="--t:${delay(dist(d))}s"/>`).join('')}
    ${OUT.map(d => `<circle class="ho" cx="${d[0]}" cy="${d[1]}" r="3.6" style="--t:${delay(dist(d))}s"/>`).join('')}</g>`;
  requestAnimationFrame(() => svg.classList.add('in'));
  /* pointer depth, desktop only */
  const layers = [...svg.querySelectorAll('.hl')], hero = svg.closest('.hero2');
  let tx = 0, ty = 0, cx = 0, cy = 0, raf;
  const tick = () => { cx += (tx - cx) * .07; cy += (ty - cy) * .07;
    layers.forEach(l => { const k = +l.dataset.d; l.style.transform = `translate(${(cx * 10 * k).toFixed(2)}px,${(cy * 8 * k).toFixed(2)}px)`; });
    if (Math.abs(tx - cx) > .001 || Math.abs(ty - cy) > .001) raf = requestAnimationFrame(tick); else raf = null; };
  if (hero && matchMedia('(pointer:fine)').matches && !calm) hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; if (!raf) raf = requestAnimationFrame(tick); });
  window.AG_MARK = { start() { svg.classList.remove('still'); }, stop() { svg.classList.add('still'); } };
}

/* ---------- home: "Help me choose" (one question at a time, Apple/Nike style) ---------- */
if ($('hc')) {
  const WHO = [['ngo','An NGO or implementing partner','start','now','Running or scaling a programme'],['gov','A government programme','pre','can','Delivering a public service or policy'],['donor','A donor or foundation','end','what','Funding or reviewing a portfolio']];
  const st = [['pre','Not started yet','Still being designed'],['start','Just starting','First months of delivery'],['mid','Under way','Delivering, mid-cycle'],['end','Closing','In its final phase'],['done','Finished','Delivery has ended']];
  const nd = [['can','Whether it can work','Before you commit'],['now','Where things stand now','A starting point to measure from'],['how','How delivery is going','While it is happening'],['what','What has changed','Results for the people served'],['who','What people think of it','In their own words'],['next','What to do next','Lessons for the next phase']];
  const pick = {can:'feas', now:'base', how:'proc', what:'out', who:'user', next:'learn'};
  const swap = {'what|pre':'base','what|start':'base','how|pre':'feas','can|end':'learn','can|done':'learn'};
  const flags = {
    'what|pre':'Change can only be measured against a starting point, so we would begin with a baseline now and design it to match a later endline.',
    'what|start':'It is early for outcomes. A baseline now makes the endline credible later.',
    'now|end':'A baseline can still be reconstructed from records and recall. We will be clear about its limits.',
    'now|done':'A baseline can still be reconstructed from records and recall. We will be clear about its limits.',
    'how|pre':'With no delivery yet, a feasibility study will answer more. A light process review can follow once delivery starts.',
    'can|end':'Late in the cycle, a learning review will help you decide whether to continue or redesign.',
    'can|done':'Late in the cycle, a learning review will help you decide whether to continue or redesign.'
  };
  const Q = [
    {q: 'Who are you?', o: WHO.map(w => [w[0], w[1], w[4]])},
    {q: 'Where is your programme?', o: st},
    {q: 'What do you need to know?', o: nd}
  ];
  const A = [null, null, null]; let step = 0;
  const prog = [...document.querySelectorAll('.hc-prog i')];
  const hint = i => { if (!A[0]) return null; const w = WHO.find(x => x[0] === A[0]); return i === 1 ? w[2] : i === 2 ? w[3] : null; };
  const render = () => {
    prog.forEach((p, i) => p.classList.toggle('on', i <= Math.min(step, 2) || step > 2));
    const el = $('hc');
    if (step < 3) {
      const h = hint(step);
      el.innerHTML = `<div class="hc-q" key="${step}"><p class="hc-n">Question ${step + 1} of 3</p><h3 tabindex="-1">${Q[step].q}</h3>
        <div class="hc-opts" data-n="${Q[step].o.length}">${Q[step].o.map(([k, t, d]) => `<button type="button" data-k="${k}" aria-pressed="${A[step] === k}"><span class="hc-t"><b>${t}</b>${d ? `<span class="hc-d">${d}</span>` : ''}${h === k ? '<small>Common for you</small>' : ''}</span><i class="hc-r0" aria-hidden="true"></i></button>`).join('')}</div>
        ${step ? '<button type="button" class="hc-back">Back</button>' : ''}</div>`;
    } else {
      const key = A[2] + '|' + A[1], id = swap[key] || pick[A[2]], s = AG.studies[id], fl = flags[key];
      const stage = st.find(x => x[0] === A[1])[1].toLowerCase(), need = nd.find(x => x[0] === A[2])[1].toLowerCase();
      el.innerHTML = `<div class="hc-r"><p class="hc-n">Our suggestion</p><h3 tabindex="-1">${esc(s.n)}.</h3>
        <p class="hc-why">${esc(s.w)}</p>
        <p class="hc-for">For a programme that is ${esc(stage)}, when you need to know ${esc(need)}.${fl ? ' ' + esc(fl) : ''}</p>
        <div class="hc-get">${s.get.map((g, i) => `<div><span>0${i + 1}</span><p>${esc(g)}</p></div>`).join('')}</div>
        <div class="hc-act"><button class="btn solid" type="button" id="go">Start an enquiry</button><a class="hc-link" href="services.html#${id}">Read about this study</a><button type="button" class="hc-back hc-again">Start again</button></div></div>`;
      $('go').onclick = () => enquire(s.n, `Our programme is ${stage}. We need to know ${need}.`);
    }
    const h3 = el.querySelector('h3'); if (render.moved) h3.focus({ preventScroll: true });
  };
  $('hc').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('hc-again')) { A.fill(null); step = 0; }
    else if (b.classList.contains('hc-back')) step = Math.max(0, step - 1);
    else if (b.dataset.k) {
      A[step] = b.dataset.k;
      if (step === 0) { const w = WHO.find(x => x[0] === b.dataset.k); A[1] = A[1] || null; }
      b.setAttribute('aria-pressed', 'true'); step++;
    } else return;
    render.moved = true;
    const el = $('hc'); el.classList.add('out');
    setTimeout(() => { render(); el.classList.remove('out'); }, calm ? 0 : 220);
  });
  render();
}

/* ---------- services page ---------- */
document.addEventListener('click', e => { const b = e.target.closest('[data-enq]'); if (b) enquire(AG.studies[b.dataset.enq].n, ''); });
if ($('svlineup')) {
  const tiles = [...document.querySelectorAll('.ltile')];
  const show = (k, scroll) => {
    const v = AG.studies[k];
    tiles.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.svc === k)));
    const li = xs => xs.map(x => `<li>${esc(x)}</li>`).join('');
    $('lpanel').innerHTML = `<div class="lp-head"><h3>${esc(v.n)}</h3><p>${esc(v.w)}</p></div>
      <div class="lp-cols"><div><h4>When it fits</h4><p>${esc(v.fit)}</p></div><div><h4>Methods</h4><ul>${li(v.m)}</ul></div><div><h4>You receive</h4><ul>${li(v.get)}</ul></div></div>
      <div class="lp-act"><button class="btn solid" type="button" data-enq="${k}">Start an enquiry</button>${v.ex ? `<a class="hc-link" href="${esc(v.ex.href)}">Read the case study</a>` : ''}</div>`;
    $('lpanel').classList.remove('in'); void $('lpanel').offsetWidth; $('lpanel').classList.add('in');
    if (scroll) { $('lpanel').scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); history.replaceState(null, '', '#' + k); }
  };
  tiles.forEach(t => t.addEventListener('click', () => show(t.dataset.svc, true)));
  const h = location.hash.slice(1);
  show(tiles.some(t => t.dataset.svc === h) ? h : 'user', false);
  const tg = document.querySelector('.etoggle');
  if (tg) tg.addEventListener('click', () => { const on = tg.getAttribute('aria-pressed') !== 'true'; tg.setAttribute('aria-pressed', String(on)); tg.textContent = on ? 'Hide methods' : 'Show methods'; $('egrid').classList.toggle('meth', on); });
  if (location.hash) setTimeout(() => go(document.querySelector(location.hash)), 60);
}

/* ---------- programme cycle ---------- */
if ($('track')) {
  const track = $('track'), S = AG.stages;
  track.insertAdjacentHTML('beforeend', S.map((s,i) => `<button class="stn" role="tab" id="stn-${i}" aria-controls="panel"><i>${i+1}</i>${esc(s.n)}<small>${esc(s.s)}</small></button>`).join(''));
  let cur = +(track.dataset.start || 0);
  const show = i => {
    cur = i; const s = S[i];
    track.querySelectorAll('.stn').forEach((b,j) => { b.setAttribute('aria-selected', j === i); b.tabIndex = j === i ? 0 : -1; b.classList.toggle('past', j < i); });
    const f = $('stn-0'), me = $('stn-' + i), x0 = f.offsetLeft + f.offsetWidth / 2;
    $('fill').style.left = x0 + 'px'; $('fill').style.width = (me.offsetLeft + me.offsetWidth / 2 - x0) + 'px';
    $('panel').innerHTML = `<div class="fade"><h3>${esc(s.n)}</h3><p class="q">${esc(s.q)}</p><div class="stepnav"><button type="button" id="pv" ${i?'':'disabled'}>Previous stage</button><button type="button" id="nx" ${i<S.length-1?'':'disabled'}>Next stage</button></div></div><div class="fade"><h4>Methods</h4><ul>${s.m.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div><div class="fade"><h4>You receive</h4><ul>${s.d.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`;
    $('pv').onclick = () => show(Math.max(0, cur - 1)); $('nx').onclick = () => show(Math.min(S.length - 1, cur + 1));
  };
  track.addEventListener('click', e => { const b = e.target.closest('.stn'); if (b) show(+b.id.split('-')[1]); });
  track.addEventListener('keydown', e => {
    let n = cur; if (e.key === 'ArrowRight') n = Math.min(S.length - 1, cur + 1); else if (e.key === 'ArrowLeft') n = Math.max(0, cur - 1); else return;
    e.preventDefault(); show(n); $('stn-' + n).focus();
  });
  const cycleRO = new ResizeObserver(() => show(cur)); cycleRO.observe(track);
}

/* ---------- evidence slider ---------- */
if ($('rows')) {
  const I = AG.indicators;
  $('rows').innerHTML = I.map((r,i) => `<div class="row"><span>${esc(r[0])}</span><div class="bar"><div class="seg" id="sg${i}"></div><div class="dot b" style="left:${r[1]}%"></div><div class="dot e" id="dt${i}"></div></div><output id="o${i}"></output></div>`).join('');
  const ev = () => {
    const t = $('t').value / 100; $('t').style.setProperty('--p', (t * 100) + '%');
    I.forEach((r,i) => {
      const v = r[1] + (r[2] - r[1]) * t, d = Math.round(v - r[1]);
      $('dt'+i).style.left = v + '%'; $('sg'+i).style.left = Math.min(r[1], v) + '%'; $('sg'+i).style.width = Math.abs(v - r[1]) + '%';
      const o = $('o'+i); o.textContent = (d > 0 ? '+' : '') + d + ' pts'; o.classList.toggle('down', (r[3] && d > 0) || (!r[3] && d < 0));
    });
  };
  $('t').addEventListener('input', ev); ev();
  const evIO = new IntersectionObserver(es => {
    if (es[0].isIntersecting && !calm) { evIO.disconnect(); let s0 = null; $('t').value = 0; ev();
      const run = ts => { s0 ??= ts; const k = Math.min(1, (ts - s0) / 1400); $('t').value = Math.round(100 * (1 - (1 - k) ** 3)); ev(); if (k < 1) requestAnimationFrame(run); };
      requestAnimationFrame(run); }
  }, {threshold: .5});
  evIO.observe($('rows'));
}

/* ---------- work library: one segmented filter for service, a glass menu for sector ---------- */
if ($('lib')) {
  const P = AG.projects, sel = {service:'All', sector:'All'};
  const vals = k => ['All', ...new Set(P.map(p => p[k]).filter(Boolean))];
  const paint = () => { $('f-service').innerHTML = vals('service').map(v => `<button type="button" data-k="service" data-v="${esc(v)}" aria-pressed="${sel.service===v}">${v === 'All' ? 'All work' : esc(v)}</button>`).join(''); };
  const draw = () => {
    const list = P.filter(p => ['service','sector'].every(k => sel[k] === 'All' || p[k] === sel[k]));
    $('lib').innerHTML = list.length ? list.map(projCard).join('')
      : `<div class="empty"><b>No projects match these filters.</b><p style="margin:8px 0 0">Choose All work or All sectors to widen the list.</p></div>`;
  };
  document.addEventListener('click', e => { const b = e.target.closest('#f-service button[data-k]'); if (!b) return; sel.service = b.dataset.v; paint(); draw(); });
  /* sector menu: button + listbox, keyboard friendly */
  const btn = $('f-sector'), lst = $('fd-list');
  if (btn && lst) {
    const opts = vals('sector');
    const label = v => v === 'All' ? 'All sectors' : v;
    const fill = () => { lst.innerHTML = opts.map((v, i) => `<li role="option" id="fd-o${i}" data-v="${esc(v)}" aria-selected="${sel.sector === v}"><span>${esc(label(v))}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg></li>`).join(''); };
    let act = 0;
    const mark = i => { act = (i + opts.length) % opts.length; [...lst.children].forEach((li, j) => li.classList.toggle('act', j === act)); lst.setAttribute('aria-activedescendant', 'fd-o' + act); };
    const open = () => { fill(); lst.hidden = false; btn.setAttribute('aria-expanded', 'true'); $('fdrop').classList.add('open'); mark(Math.max(0, opts.indexOf(sel.sector))); lst.focus(); };
    const close = (focus = true) => { lst.hidden = true; btn.setAttribute('aria-expanded', 'false'); $('fdrop').classList.remove('open'); if (focus) btn.focus(); };
    const choose = v => { sel.sector = v; btn.querySelector('.fd-val').textContent = label(v); btn.setAttribute('aria-label', 'Filter by sector: ' + label(v)); close(); draw(); };
    btn.addEventListener('click', () => lst.hidden ? open() : close());
    btn.addEventListener('keydown', e => { if (['ArrowDown', 'ArrowUp'].includes(e.key)) { e.preventDefault(); open(); } });
    lst.addEventListener('click', e => { const li = e.target.closest('li'); if (li) choose(li.dataset.v); });
    lst.addEventListener('mousemove', e => { const li = e.target.closest('li'); if (li) mark([...lst.children].indexOf(li)); });
    lst.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); mark(act + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); mark(act - 1); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(opts[act]); }
      else if (e.key === 'Escape' || e.key === 'Tab') { close(e.key === 'Escape'); }
    });
    document.addEventListener('click', e => { if (!lst.hidden && !e.target.closest('#fdrop')) close(false); });
  }
  paint(); draw();
}

/* ---------- team: field network, 5 core and 70 field agents deployed around them ---------- */
if ($('fnviz')) {
  const svg = $('fnviz'), C = 200, out = [];
  const core = [[0,0],[-22,-14],[22,-14],[-14,20],[14,20]].map(([x, y]) => `<circle class="fc" cx="${C + x}" cy="${C + y}" r="8"/>`).join('');
  const rings = [[86, 16], [128, 24], [170, 30]];
  rings.forEach(([r, n], ri) => { for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2 + ri * .35; out.push(`<circle class="ff" cx="${(C + r * Math.cos(t)).toFixed(1)}" cy="${(C + r * Math.sin(t)).toFixed(1)}" r="4.2" style="--i:${out.length}"/>`); } });
  svg.innerHTML = rings.map(([r]) => `<circle class="fr" cx="${C}" cy="${C}" r="${r}"/>`).join('') + out.join('') + core;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { svg.classList.add('on'); io.disconnect(); } }), { threshold: .35 });
  io.observe(svg);
}

/* ---------- contact form ---------- */
if ($('f')) {
  $('f-type').innerHTML = Object.values(AG.studies).map(s => `<option>${esc(s.n)}</option>`).join('') + '<option>Not sure yet</option>';
  const pre = store.take();
  if (pre) {
    $('f-type').value = pre.type;
    if (pre.msg) $('f-msg').value = pre.msg;
    $('pf').textContent = `We have filled in "${pre.type}" from your choices. Edit anything before sending.`; $('pf').classList.add('show');
    setTimeout(() => $('f-name').focus({preventScroll: true}), 300);
  }
  $('f').addEventListener('submit', async e => {
    e.preventDefault();
    const m = $('msg'), em = $('f-email').value.trim(), nm = $('f-name').value.trim(), url = $('f').dataset.endpoint;
    ['f-name','f-email'].forEach(id => { $(id).removeAttribute('aria-invalid'); });
    m.classList.remove('err');
    if (!nm || !/^\S+@\S+\.\S+$/.test(em)) { const bad = nm ? $('f-email') : $('f-name'); bad.setAttribute('aria-invalid','true'); bad.setAttribute('aria-describedby','msg'); m.classList.add('err'); m.textContent = nm ? 'Please enter a valid email address.' : 'Please add your name.'; bad.focus(); return; }
    if (!url) {
      const body = `Name: ${nm}\nOrganisation: ${$('f-org').value.trim()}\nEmail: ${em}\nService: ${$('f-type').value}\n\n${$('f-msg').value.trim()}`;
      location.href = `mailto:info@alphageneris.com?subject=${encodeURIComponent('Enquiry: ' + $('f-type').value)}&body=${encodeURIComponent(body)}`;
      m.textContent = `Thank you, ${nm}. Your email app should open with your enquiry ready to send. If it does not, write to info@alphageneris.com.`; return;
    }
    m.textContent = 'Sending...';
    try {
      const r = await fetch(url, {method: 'POST', body: new FormData($('f')), headers: {Accept: 'application/json'}});
      if (!r.ok) throw 0;
      m.textContent = `Thank you, ${nm}. We will reply within two working days.`; $('f').reset(); $('pf').classList.remove('show');
    } catch (err) { m.classList.add('err'); m.textContent = 'Sorry, that did not send. Please email us directly.'; }
  });
}


/* ---------- scrollytelling: how the Huduma baseline worked. Every column is visible from the start (ghosted), so the diagram stays balanced; each step lights one column ---------- */
if ($('sg')) {
  const SRC = [['Service-user survey','225 users','M5 4h14v16H5z M8 9h8 M8 13h8 M8 17h4'],['Key informant interviews','27 interviews','M4 6h11v7H8l-4 3z M15 10h5v7l-3-2h-5'],['Focus groups','79 people','M12 7a2 2 0 1 0 0 .1 M6 14a2 2 0 1 0 0 .1 M18 14a2 2 0 1 0 0 .1 M8 20c1-2 2.5-3 4-3s3 1 4 3'],['Accessibility audits','9 centres','M12 3a1.8 1.8 0 1 0 0 .1 M6 8h12 M12 8v5l-3 6 M12 13l3 6'],['Structured observation','every centre','M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z M12 10a2 2 0 1 0 0 .1'],['Journey mapping','arrival to counter','M5 18a1.6 1.6 0 1 0 0 .1 M19 6a1.6 1.6 0 1 0 0 .1 M7 18c6 0 2-12 10-12']];
  const DOM = ['Physical access','Digital inclusion','Staff support','Service delivery'];
  const REC = ['Huduma on Wheels','Self-service kiosks','Digital assistance'];
  const sy = i => 84 + i * 62, dy = i => 84 + i * 48, CH = ['Question', 'Sources', 'Triangulate', 'Findings', 'Design'];
  const cx = i => 8 + i * 161;
  $('sg').innerHTML = `
  <g class="rail"><line x1="8" y1="14" x2="652" y2="14"/><line class="rfill" x1="8" y1="14" x2="8" y2="14"/>
    ${CH.map((c, i) => `<g class="rs" data-i="${i}" transform="translate(${cx(i)} 14)"><circle r="6"/><text y="28" text-anchor="${i === 0 ? 'start' : i === 4 ? 'end' : 'middle'}" x="${i === 0 ? -6 : i === 4 ? 6 : 0}">${c}</text></g>`).join('')}</g>
  <g class="col c1" data-on="1">
    ${SRC.map((m, i) => `<g transform="translate(0 ${sy(i)})"><rect width="214" height="50" rx="12"/><g transform="translate(13 13)" class="ic"><path d="${m[2]}"/></g><text x="46" y="22">${m[0]}</text><text class="cnt" x="46" y="39">${m[1]}</text></g>`).join('')}</g>
  <g class="col c2" data-on="2">
    ${SRC.map((m, i) => `<path class="wire" d="M214 ${sy(i) + 25} C 244 ${sy(i) + 25}, 240 268, 262 268"/>`).join('')}
    <circle class="vn" cx="320" cy="236" r="56"/><circle class="vn" cx="288" cy="286" r="56"/><circle class="vn" cx="352" cy="286" r="56"/>
    <text class="vl" x="320" y="212" text-anchor="middle">said</text><text class="vl" x="266" y="303" text-anchor="middle">seen</text><text class="vl" x="374" y="303" text-anchor="middle">audited</text>
    <circle class="core" cx="320" cy="268" r="8"/></g>
  <g class="col c3" data-on="3">
    <path class="wire" d="M408 270 C 420 270, 418 ${dy(1) + 21}, 430 ${dy(1) + 21}"/>
    ${DOM.map((d, i) => `<g transform="translate(430 ${dy(i)})" class="${i === 1 ? 'hot' : ''}"><rect width="230" height="40" rx="10"/><text x="14" y="25">${d}</text>${i === 1 ? '<text class="tag" x="216" y="25" text-anchor="end">weakest</text>' : ''}</g>`).join('')}</g>
  <g class="col c4" data-on="4"><text class="ct" x="430" y="${dy(4) + 22}">Recommendations</text>
    ${REC.map((r, i) => `<g transform="translate(430 ${dy(4) + 36 + i * 44})"><rect width="230" height="36" rx="18"/><text x="18" y="23">${r}</text></g>`).join('')}</g>`;
  const cols = [...$('sg').querySelectorAll('.col')], steps = [...document.querySelectorAll('.step')];
  const set = n => {
    steps.forEach(st => st.classList.toggle('on', +st.dataset.s === n));
    cols.forEach(c => { const k = +c.dataset.on; c.classList.toggle('now', k === n); c.classList.toggle('past', k < n); });
    $('sg').querySelectorAll('.rs').forEach(r => { const i = +r.dataset.i; r.classList.toggle('now', i === n); r.classList.toggle('past', i < n); });
    $('sg').querySelector('.rfill').setAttribute('x2', 8 + n * 161);
  };
  const storyIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) set(+e.target.dataset.s); }), {rootMargin: '-45% 0px -45% 0px'});
  steps.forEach(st => storyIO.observe(st));
  set(0);
}

/* ---------- evidence: chart or table, copy as CSV ---------- */
if ($('copycsv')) {
  const I = AG.indicators;
  $('tbl').innerHTML = `<table><thead><tr><th>Indicator</th><th>Baseline</th><th>Endline</th><th>Change</th></tr></thead><tbody>${I.map(r=>`<tr><td>${esc(r[0])}</td><td>${r[1]}%</td><td>${r[2]}%</td><td>${r[2]-r[1]>0?'+':''}${r[2]-r[1]} pts</td></tr>`).join('')}</tbody></table>`;
  const view = t => { const tb = t === 'table'; $('rows').hidden = tb; $('ctl').hidden = tb; $('tbl').hidden = !tb; $('v-chart').setAttribute('aria-pressed', !tb); $('v-table').setAttribute('aria-pressed', tb); };
  $('v-chart').onclick = () => view('chart'); $('v-table').onclick = () => view('table');
  $('copycsv').onclick = async () => {
    const csv = 'indicator,baseline_pct,endline_pct,change_pts\n' + I.map(r => `"${r[0]}",${r[1]},${r[2]},${r[2]-r[1]}`).join('\n');
    try { await navigator.clipboard.writeText(csv); $('copycsv').textContent = 'Copied'; } catch (e) { $('copycsv').textContent = 'Copy not allowed here'; }
    setTimeout(() => $('copycsv').textContent = 'Copy data as CSV', 1800);
  };
}


/* ---------- projects on home ---------- */
if ($('feat')) $('feat').innerHTML = AG.projects.map(projCard).join('');

/* ---------- team ---------- */
const face = (p, i) => p.img ? `<div class="face has-img" aria-hidden="true"><img src="${p.img}" alt="" width="400" height="400" loading="lazy" decoding="async"></div>` : `<div class="face f${i%3}" aria-hidden="true"><svg viewBox="0 0 390 410"><use href="#ag"/></svg><span>${esc(initials(p.n))}</span></div>`;
if ($('faces')) $('faces').innerHTML = AG.team.map((p,i) => `<a class="mini-person" href="about.html#team">${face(p,i)}<b>${esc(p.n)}</b><small>${esc(p.r)}</small></a>`).join('');
if ($('team')) $('team').innerHTML = AG.team.map((p,i) => `<article class="person" id="p${i}">${face(p,i)}<div><h3>${esc(p.n)}</h3><p class="role">${esc(p.r)}</p><p>${esc(p.b)}</p><div class="chips">${p.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>${p.li?`<a class="plink" href="${esc(p.li)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(p.n)} on LinkedIn (opens in a new tab)"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg><span>LinkedIn</span></a>`:''}</div></article>`).join('');

/* ---------- photos: fall back to a brand panel if an image cannot load ---------- */
const noimg = i => i.closest('.ph')?.classList.add('noimg');
document.querySelectorAll('.ph img').forEach(i => { if (i.complete && !i.naturalWidth) noimg(i); i.addEventListener('error', () => noimg(i)); });


/* ---------- header: glass on scroll, mobile menu ---------- */
{
  const g = $('gnav'), mn = $('mnav'), mb = $('mopen');
  const onScroll = () => g.classList.toggle('solid', scrollY > 24);
  addEventListener('scroll', onScroll, {passive: true}); onScroll();
  if (document.body.dataset.page === 'home' || document.querySelector('.fhero')) g.classList.add('over');
  const setMenu = open => {
    mb.setAttribute('aria-expanded', open); mb.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('menu-open', open);
    if (open) { mn.hidden = false; requestAnimationFrame(() => mn.classList.add('show')); mn.querySelector('a').focus(); }
    else { mn.classList.remove('show'); setTimeout(() => { mn.hidden = true; }, calm ? 0 : 300); }
  };
  mb.addEventListener('click', () => setMenu(mb.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', e => { if (e.key === 'Escape' && mb.getAttribute('aria-expanded') === 'true') { setMenu(false); mb.focus(); } });
  mn.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  mn.querySelectorAll('a').forEach(a => { if (a.dataset.p === document.body.dataset.page) a.classList.add('on'); });
}

/* ---------- home: questions clients brought us, as tabs with an Apple-style progress line; one control pauses all motion ---------- */
if ($('qtext')) {
  const Q = [
    ['Where do people with disabilities and older people meet barriers to government services?', 'huduma-baseline.html'],
    ['Where would a self-service kiosk be useful, and where should a pilot start?', 'kiosk-feasibility.html'],
    ['Which dates, decisions and milestones in seventy years can the evidence actually support?', 'ksb-history.html']
  ];
  const tabs = [...document.querySelectorAll('.qtab')], bar = $('qbar'), mb = $('motion');
  let qi = 0, timer = null;
  const DUR = 7000;
  bar.style.setProperty('--qdur', DUR + 'ms');
  const show = (i, restart) => {
    qi = i; const el = $('qtext');
    el.classList.add('out');
    setTimeout(() => { el.textContent = Q[i][0]; el.href = Q[i][1]; el.classList.remove('out'); }, calm ? 0 : 260);
    tabs.forEach((t, j) => { t.classList.toggle('on', j === i); t.setAttribute('aria-selected', j === i); t.classList.remove('run'); });
    if (restart && !window.AG_PAUSED) run();
  };
  const run = () => { clearTimeout(timer); const t = tabs[qi]; void t.offsetWidth; t.classList.add('run'); timer = setTimeout(() => show((qi + 1) % Q.length, true), DUR); };
  tabs.forEach((t, j) => t.addEventListener('click', () => show(j, true)));
  const setPaused = p => {
    window.AG_PAUSED = p; document.body.classList.toggle('motion-off', p);
    mb.setAttribute('aria-pressed', p); mb.setAttribute('aria-label', p ? 'Play motion' : 'Pause motion');
    if (p) { clearTimeout(timer); tabs.forEach(t => t.classList.remove('run')); window.AG_MARK?.stop(); }
    else { run(); window.AG_MARK?.start(); }
  };
  mb.addEventListener('click', () => setPaused(!window.AG_PAUSED));
  if (calm) setPaused(true); else run();
  ['focusin'].forEach(ev => bar.addEventListener(ev, () => { clearTimeout(timer); tabs.forEach(t => t.classList.remove('run')); }));
  bar.addEventListener('focusout', () => { if (!window.AG_PAUSED) run(); });
}

/* ---------- toolkit: sideways scroller ---------- */
if ($('tools')) {
  const t = $('tools'), step = () => t.querySelector('.tool').offsetWidth + 16;
  $('tprev').onclick = () => t.scrollBy({left: -step(), behavior: calm ? 'auto' : 'smooth'});
  $('tnext').onclick = () => t.scrollBy({left: step(), behavior: calm ? 'auto' : 'smooth'});
  t.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); $('tnext').click(); } if (e.key === 'ArrowLeft') { e.preventDefault(); $('tprev').click(); } });
}

/* ---------- command palette (Ctrl or Cmd + K, or /) ---------- */
if ($('pal')) {
  const here = p => p.split('#')[0] === (location.pathname.split('/').pop() || 'index.html');
  const items = [
    ['index.html','Home','Page'],['index.html#finder','Find your study','Tool'],['services.html','All services','Page'],
    ['approach.html','Our approach','Page'],['approach.html#cycle','Where we join your programme','Section'],['approach.html#ethics','Ethics and data protection','Section'],
    ['index.html#story','Inside the Huduma baseline','Story'],['approach.html#evidence','What good evidence looks like','Section'],['work.html','Selected work','Page'],['huduma-baseline.html','Huduma Kenya accessibility baseline','Case study'],['kiosk-feasibility.html','Self-service kiosk feasibility study','Case study'],['ksb-history.html','Kenya Society for the Blind: 70 years','Case study'],['about.html#team','Meet the team','Team'],
    ['about.html','About Alpha Generis','Page'],['contact.html','Contact and enquiry form','Page'],
    ...AG.team.map((p,i) => ['about.html#p'+i, p.n, p.r]),
    ...Object.entries(AG.studies).map(([id,s]) => ['services.html#' + id, s.n, s.p === 'r' ? 'Research' : 'Evaluation'])
  ].map(([href,t,k]) => ({href, t, k}));
  let res = items, sel = 0, last = null;
  const draw = () => {
    const q = $('pq').value.trim().toLowerCase();
    res = items.filter(x => (x.t + ' ' + x.k).toLowerCase().includes(q)); sel = Math.min(sel, Math.max(0, res.length - 1));
    $('pl').innerHTML = res.length ? res.map((x,i) => `<li role="option" id="pi-${i}" data-i="${i}" class="${i===sel?'sel':''}" aria-selected="${i===sel}"><b>${esc(x.t)}</b><small>${esc(x.k)}</small></li>`).join('') : '<li role="option" aria-disabled="true">No matches. Try "baseline" or "interviews".</li>';
    if (res.length) $('pq').setAttribute('aria-activedescendant', 'pi-' + sel); else $('pq').removeAttribute('aria-activedescendant');
    $('pl').querySelector('.sel')?.scrollIntoView({block: 'nearest'});
  };
  const pq = $('pq'); pq.setAttribute('role','combobox'); pq.setAttribute('aria-controls','pl'); pq.setAttribute('aria-autocomplete','list'); pq.setAttribute('aria-expanded','false');
  if (/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelectorAll('.kbtn kbd').forEach(k => k.textContent = '⌘K');
  const open = () => { last = document.activeElement; pq.setAttribute('aria-expanded','true'); $('pal').classList.add('open'); $('pq').value = ''; sel = 0; draw(); $('pq').focus(); };
  const close = () => { pq.setAttribute('aria-expanded','false'); $('pal').classList.remove('open'); last?.focus?.(); };
  const run = i => { const x = res[i]; if (!x) return; close(); if (here(x.href) && x.href.includes('#')) { go(document.querySelector('#' + x.href.split('#')[1])); history.replaceState(null, '', '#' + x.href.split('#')[1]); } else location.href = x.href; };
  if ($('kopen')) $('kopen').onclick = open;
  $('pal').addEventListener('click', e => { if (e.target === $('pal')) close(); const li = e.target.closest('li[data-i]'); if (li) run(+li.dataset.i); });
  $('pq').addEventListener('input', () => { sel = 0; draw(); });
  addEventListener('keydown', e => {
    const isOpen = $('pal').classList.contains('open');
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); isOpen ? close() : open(); return; }
    if (!isOpen && e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); open(); return; }
    if (!isOpen) return;
    if (e.key === 'Tab') { e.preventDefault(); pq.focus(); }
    else if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(res.length - 1, sel + 1); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
  });
}
}

/* local nav: header offset + scroll-spy (Apple-style) */
(() => {
  const ln = document.querySelector('.lnav'); if (!ln) return;
  const g = document.getElementById('gnav');
  const setH = () => { const h = g ? g.offsetHeight : 64; document.documentElement.style.setProperty('--gh', h + 'px'); document.documentElement.style.scrollPaddingTop = (h + ln.offsetHeight + 12) + 'px'; };
  setH(); addEventListener('resize', setH);
  const links = [...ln.querySelectorAll('.lnl a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => { a.classList.remove('on'); a.removeAttribute('aria-current'); });
    const a = map.get(e.target.id); if (a) { a.classList.add('on'); a.setAttribute('aria-current', 'true'); const l = a.parentElement; l.scrollTo({ left: a.offsetLeft - 16, behavior: 'smooth' }); }
  }), { rootMargin: '-35% 0px -60% 0px' });
  map.forEach((a, id) => { const t = document.getElementById(id); if (t) io.observe(t); });
})();

/* ---------- GIS map lab (Leaflet, loaded on demand): coverage + multi-criteria site suitability ---------- */
(() => {
  const labs = [...document.querySelectorAll('[data-maplab]')]; if (!labs.length) return;
  const KEN = [[40.993,-0.85829],[41.58513,-1.68325],[40.88477,-2.08255],[40.63785,-2.49979],[40.26304,-2.57309],[40.12119,-3.27768],[39.80006,-3.68116],[39.60489,-4.34653],[39.20222,-4.67677],[37.7669,-3.67712],[37.69869,-3.09699],[34.07262,-1.05982],[33.903711,-0.95],[33.893569,0.109814],[34.18,0.515],[34.6721,1.17694],[35.03599,1.90584],[34.59607,3.05374],[34.47913,3.5556],[34.005,4.249885],[34.620196,4.847123],[35.298007,5.506],[35.817448,5.338232],[35.817448,4.776966],[36.159079,4.447864],[36.855093,4.447864],[38.120915,3.598605],[38.43697,3.58851],[38.67114,3.61607],[38.89251,3.50074],[39.559384,3.42206],[39.85494,3.83879],[40.76848,4.25702],[41.1718,3.91909],[41.855083,3.918912],[40.98105,2.78452],[40.993,-0.85829]];
  const TOWNS = [['Nairobi',-1.286,36.817,22,.22],['Mombasa',-4.043,39.668,8,.18],['Kisumu',-0.091,34.768,7,.25],['Nakuru',-0.303,36.08,6,.25],['Eldoret',0.514,35.27,5,.25],['Kakamega',0.282,34.752,6,.3],['Bungoma',0.563,34.561,4,.25],['Kisii',-0.677,34.78,6,.22],['Homa Bay',-0.527,34.457,3,.25],['Kericho',-0.368,35.283,3,.25],['Kitale',1.016,35.006,3,.25],['Nyeri',-0.42,36.947,3,.22],['Thika',-1.033,37.069,4,.2],['Machakos',-1.517,37.263,4,.3],['Kitui',-1.367,38.011,3,.4],['Embu',-0.531,37.45,2,.25],['Meru',0.047,37.649,4,.3],['Nanyuki',0.017,37.073,1.5,.25],['Narok',-1.078,35.871,2,.45],['Kajiado',-1.852,36.776,2,.4],['Garissa',-0.453,39.646,2,.5],['Isiolo',0.354,37.582,1,.4],['Marsabit',2.335,37.99,1,.6],['Lodwar',3.119,35.597,1.5,.7],['Wajir',1.747,40.058,1.5,.6],['Mandera',3.937,41.856,1,.5],['Malindi',-3.217,40.117,2,.3],['Voi',-3.396,38.556,1.5,.4],['Lamu',-2.271,40.902,.8,.3]];
  const START = ['Nairobi','Mombasa','Kisumu','Nakuru','Eldoret','Garissa','Nyeri','Kakamega'];
  const BAND = ['#c8f27a','#6fcf97','#f2d36b','#f0a15a','#e5735f'];
  const CRIT = [['dem','Demand potential',30],['gap','Service-access gap',25],['inf','Infrastructure readiness',20],['inc','Inclusion value',15],['ops','Operational feasibility',10]];
  const inKen = (lng, lat) => { let c = false; for (let i = 0, j = KEN.length - 1; i < KEN.length; j = i++) { const [xi, yi] = KEN[i], [xj, yj] = KEN[j]; if ((yi > lat) !== (yj > lat) && lng < (xj - xi) * (lat - yi) / (yj - yi) + xi) c = !c; } return c; };
  let seed = 20260; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const gauss = () => { let u = 0, v = 0; while (!u) u = rnd(); while (!v) v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const PTS = []; const W = TOWNS.reduce((a, t) => a + t[3], 0);
  while (PTS.length < 1100) {
    if (rnd() < .82) { let r = rnd() * W, t = TOWNS[0]; for (const x of TOWNS) { r -= x[3]; if (r <= 0) { t = x; break; } }
      const la = t[1] + gauss() * t[4], ln = t[2] + gauss() * t[4]; if (inKen(ln, la)) PTS.push([la, ln]); }
    else { const la = -4.6 + rnd() * 10.1, ln = 33.9 + rnd() * 8; if (inKen(ln, la)) PTS.push([la, ln]); }
  }
  const km = (a, b) => { const x = (b[1] - a[1]) * Math.cos((a[0] + b[0]) * Math.PI / 360) * 111.32, y = (b[0] - a[0]) * 110.57; return Math.hypot(x, y); };
  const NBO = [-1.286, 36.817];
  /* suitability grid (0.3 degree cells) with demand precomputed */
  const STEP = .2, CELLS = [];
  for (let la = -4.65; la < 5.5; la += STEP) for (let ln = 33.9; ln < 41.9; ln += STEP) { const c = [la + STEP / 2, ln + STEP / 2]; if (inKen(c[1], c[0])) CELLS.push({ c, b: [[la, ln], [la + STEP, ln + STEP]] }); }
  CELLS.forEach(k => k.d = PTS.filter(p => km(p, k.c) <= 35).length);
  const dMax = Math.max(...CELLS.map(k => k.d));
  const TV = TOWNS.map(t => ({ t, d: PTS.filter(p => km(p, [t[1], t[2]]) <= 30).length }));
  const tdMax = Math.max(...TV.map(x => x.d));
  let loading;
  const loadL = () => loading || (loading = new Promise((res, rej) => {
    if (window.L) return res();
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; l.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY='; l.crossOrigin = ''; document.head.append(l);
    const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.integrity = 'sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo='; s.crossOrigin = ''; s.onload = res; s.onerror = rej; document.head.append(s);
  }));
  /* hexagonal lattice for the suitability surface */
  const HR = .16, HW = Math.sqrt(3) * HR, HEX = [];
  for (let r = 0, la = -4.8; la < 5.6; la += 1.5 * HR, r++) for (let ln = 33.8 + (r % 2 ? HW / 2 : 0); ln < 42; ln += HW) {
    if (!inKen(ln, la)) continue;
    const poly = [...Array(6)].map((_, k) => { const t = Math.PI / 180 * (60 * k - 30); return [la + HR * Math.sin(t), ln + HR * Math.cos(t)]; });
    HEX.push({ c: [la, ln], poly });
  }
  HEX.forEach(h => h.d = PTS.filter(p => km(p, h.c) <= 35).length);
  const hMax = Math.max(...HEX.map(h => h.d));
  const RAMP = [['#e4ff9c', .9], ['#b5e47a', .72], ['#7cc06b', .55], ['#4a915f', .42], ['#2a6550', .3]];
  const LABELS = ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Garissa', 'Lodwar', 'Marsabit', 'Wajir', 'Mandera', 'Lamu'];
  const init = lab => {
    const el = lab.querySelector('.agmap'), q = c => lab.querySelector(c), qa = c => [...lab.querySelectorAll(c)];
    const map = L.map(el, { zoomControl: false, minZoom: 5, maxZoom: 11, zoomSnap: .25, scrollWheelZoom: false, preferCanvas: true, dragging: !L.Browser.mobile, tap: false, attributionControl: true });
    map.attributionControl.setPrefix(false);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.control.scale({ imperial: false, position: 'bottomright', maxWidth: 64 }).addTo(map);
    const fit = () => map.fitBounds([[-4.9, 33.6], [5.2, 42.1]], { paddingTopLeft: [innerWidth > 960 ? 360 : 10, 10], paddingBottomRight: [10, 10] });
    fit();
    el.addEventListener('click', () => map.scrollWheelZoom.enable(), { once: true });
    const bases = {
      map: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade_Dark/MapServer/tile/{z}/{y}/{x}', { maxNativeZoom: 13, className: 'ag-hill', attribution: 'Terrain © Esri' }),
      sat: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { className: 'ag-sat', attribution: 'Imagery © Esri' })
    };
    let base = bases.map.addTo(map);
    const go = () => { lab.classList.add('ready'); setTimeout(() => lab.classList.add('go'), 60); };
    bases.map.once('load', go); setTimeout(go, 3500);
    const ring = KEN.map(([x, y]) => [y, x]);
    const SV = L.svg({ padding: .5 });
    L.polygon([[[-90, -180], [-90, 180], [90, 180], [90, -180]], ring], { renderer: SV, stroke: false, fillColor: '#06120d', fillOpacity: .9, interactive: false, className: 'agmask' }).addTo(map);
    const outline = L.polygon(ring, { renderer: SV, color: '#c8f27a', weight: 1.6, fill: false, interactive: false, className: 'agkenya' }).addTo(map);
    outline._path.setAttribute('pathLength', '1');
    const R = L.canvas({ padding: .3 });
    const surf = L.layerGroup(), hexes = HEX.map(h => L.polygon(h.poly, { renderer: R, color: '#06120d', weight: .8, fillOpacity: .5, interactive: false }).addTo(surf));
    const dotsL = L.layerGroup().addTo(map);
    const dots = PTS.map(p => L.circleMarker(p, { renderer: R, radius: 2.2, weight: 0, interactive: false }).addTo(dotsL));
    const rings = L.layerGroup().addTo(map), pins = L.layerGroup().addTo(map), top = L.layerGroup(), names = L.layerGroup().addTo(map);
    const LOFF = { Lamu: ['right', [20, 10]], Mandera: ['left', [12, 6]], Wajir: ['left', [-8, 0]], Garissa: ['left', [-8, 0]], Kisumu: ['right', [14, 10]] };
    TOWNS.filter(t => LABELS.includes(t[0])).forEach(t => { const [dir, off] = LOFF[t[0]] || ['right', [8, 0]]; L.marker([t[1], t[2]], { opacity: 0, interactive: false, keyboard: false }).bindTooltip(t[0], { permanent: true, direction: dir, offset: off, className: 'agtown' }).addTo(names); });
    let sites = [], dist = 20, mode = 'cov';
    const w = Object.fromEntries(CRIT.map(c => [c[0], c[2]]));
    const icon = added => L.divIcon({ className: 'agpin' + (added ? ' add' : ''), iconSize: [14, 14], html: '<b></b><i></i>' });
    const tw = (node, to, suf = '') => { if (!node) return; const from = parseFloat(node.textContent) || 0, t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 500), e = 1 - Math.pow(1 - k, 3); node.textContent = Math.round(from + (to - from) * e) + suf; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
    const nearest = p => sites.length ? Math.min(...sites.map(s => km(p, [s.la, s.ln]))) : 400;
    const drawPins = () => { pins.clearLayers(); sites.forEach(s => { const m = L.marker([s.la, s.ln], { icon: icon(s.added), keyboard: false, title: s.name || 'New service point' }).addTo(pins);
      if (s.added) m.on('click', e => { L.DomEvent.stopPropagation(e); sites.splice(sites.indexOf(s), 1); draw(); }); }); };
    const drawCov = () => {
      rings.clearLayers();
      sites.forEach(s => L.circle([s.la, s.ln], { renderer: SV, radius: dist * 1000, color: '#c8f27a', weight: 1, opacity: .55, fillColor: '#c8f27a', fillOpacity: .08, interactive: false, className: 'agring' }).addTo(rings));
      let n = 0;
      PTS.forEach((p, i) => { const ok = nearest(p) <= dist; if (ok) n++;
        dots[i].setStyle(ok ? { radius: 2.6, fillColor: '#d8ff8a', fillOpacity: 1 } : { radius: 1.9, fillColor: '#eaf2ee', fillOpacity: .38 }); });
      tw(q('.m-in'), Math.round(100 * n / PTS.length), '%'); tw(q('.m-out'), PTS.length - n); tw(q('.m-n'), sites.length);
    };
    const drawSuit = () => {
      rings.clearLayers(); top.clearLayers();
      const tot = CRIT.reduce((a, c) => a + w[c[0]], 0) || 1;
      const sc = HEX.map(h => { const dem = h.d / hMax, gap = Math.min(1, nearest(h.c) / 150), inc = Math.min(1, km(h.c, NBO) / 650);
        return (w.dem * dem + w.gap * gap + w.inf * Math.sqrt(dem) + w.inc * inc + w.ops * .5) / tot; });
      const sorted = [...sc].sort((a, b) => b - a), cut = [.12, .3, .52, .76].map(f => sorted[Math.floor(f * sorted.length)]);
      hexes.forEach((h, i) => { const b = sc[i] >= cut[0] ? 0 : sc[i] >= cut[1] ? 1 : sc[i] >= cut[2] ? 2 : sc[i] >= cut[3] ? 3 : 4; h.setStyle({ fillColor: RAMP[b][0], fillOpacity: RAMP[b][1] }); });
      const rows = TV.map(({ t, d }) => { const p = [t[1], t[2]], has = sites.some(s => km(p, [s.la, s.ln]) < 2);
        const v = { dem: d / tdMax, gap: Math.min(1, (has ? 0 : nearest(p)) / 150), inf: Math.log(1 + t[3]) / Math.log(23), inc: Math.min(1, km(p, NBO) / 650), ops: has ? 1 : .4 };
        return { t, s: Math.round(100 * CRIT.reduce((a, c) => a + w[c[0]] * v[c[0]], 0) / tot) }; }).sort((a, b) => b.s - a.s);
      rows.slice(0, 5).forEach((r, i) => L.marker([r.t[1], r.t[2]], { icon: L.divIcon({ className: 'agrank', iconSize: [26, 26], html: `<span>${i + 1}</span>` }), keyboard: false, title: `${r.t[0]}: ${r.s}/100` }).addTo(top));
      q('.m-rank').innerHTML = rows.slice(0, 5).map((r, i) => `<li><span class="rk">${i + 1}</span><b>${r.t[0]}</b><i><em style="width:${r.s}%"></em></i><span class="sc">${r.s}</span></li>`).join('');
    };
    const draw = () => { drawPins(); mode === 'cov' ? drawCov() : drawSuit(); };
    const setMode = m => { mode = m;
      qa('[data-mode]').forEach(b => { const on = b.dataset.mode === m; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
      qa('[data-panel]').forEach(p => p.hidden = p.dataset.panel !== m);
      if (m === 'cov') { [surf, top].forEach(l => map.removeLayer(l)); dotsL.addTo(map); pins.addTo(map); }
      else { map.removeLayer(dotsL); map.removeLayer(pins); surf.addTo(map); top.addTo(map); }
      lab.dataset.mode = m; draw(); };
    const reset = () => { sites = TOWNS.filter(t => START.includes(t[0])).map(t => ({ name: t[0], la: t[1], ln: t[2] })); q('.mhint').textContent = 'Tap the map to add a service point.'; draw(); };
    map.on('click', e => { if (mode !== 'cov' || !inKen(e.latlng.lng, e.latlng.lat)) return; sites.push({ la: e.latlng.lat, ln: e.latlng.lng, added: true }); draw(); });
    const rg = q('.mslide'), out = q('[data-panel=cov] output');
    const paint = () => rg.style.setProperty('--p', ((rg.value - rg.min) / (rg.max - rg.min) * 100) + '%');
    rg.addEventListener('input', () => { dist = +rg.value; out.textContent = dist + ' km'; paint(); draw(); }); paint();
    q('.m-reset').addEventListener('click', reset);
    q('.m-best').addEventListener('click', () => {
      let best = null, gain = 0;
      TOWNS.forEach(t => { if (sites.some(s => km([s.la, s.ln], [t[1], t[2]]) < 2)) return;
        const g = PTS.filter(p => km(p, [t[1], t[2]]) <= dist && nearest(p) > dist).length; if (g > gain) { gain = g; best = t; } });
      if (!best) { q('.mhint').textContent = 'Every candidate town is already served at this distance.'; return; }
      sites.push({ name: best[0], la: best[1], ln: best[2], added: true }); draw();
      q('.mhint').textContent = `${best[0]} reaches ${gain} more settlements.`;
    });
    q('.mweights').innerHTML = CRIT.map(c => `<label><span>${c[1]}</span><output>${c[2]}</output><input type="range" min="0" max="50" step="5" value="${c[2]}" data-k="${c[0]}" aria-label="Weight for ${c[1]}"></label>`).join('');
    qa('.mweights input').forEach(i => i.addEventListener('input', () => { w[i.dataset.k] = +i.value; i.previousElementSibling.textContent = i.value; draw(); }));
    qa('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
    q('.mtabs').addEventListener('keydown', e => { if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return; const n = mode === 'cov' ? 'suit' : 'cov'; setMode(n); q(`[data-mode=${n}]`).focus(); });
    qa('[data-base]').forEach(b => b.addEventListener('click', () => {
      map.removeLayer(base); base = bases[b.dataset.base].addTo(map); base.bringToBack();
      qa('[data-base]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    }));
    addEventListener('resize', () => { clearTimeout(lab._r); lab._r = setTimeout(fit, 200); });
    sites = TOWNS.filter(t => START.includes(t[0])).map(t => ({ name: t[0], la: t[1], ln: t[2] }));
    setMode(lab.dataset.mode === 'suit' ? 'suit' : 'cov');
  };
  const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; io.unobserve(e.target);
    loadL().then(() => init(e.target)).catch(() => { e.target.querySelector('.mapload').textContent = 'The map needs an internet connection to load.'; }); }), { rootMargin: '400px 0px' });
  labs.forEach(l => io.observe(l));
})();

/* Photo tile: ambient glow from the photo's own colours + gentle scroll drift */
(() => {
  document.querySelectorAll('.t-photo').forEach(t => {
    const im = t.querySelector('.ph img'); if (!im) return;
    const g = document.createElement('span'); g.className = 'tglow'; g.setAttribute('aria-hidden', 'true');
    t.prepend(g);
    const set = () => { g.style.backgroundImage = `url("${im.currentSrc || im.src}")`; t.classList.add('lit'); };
    im.complete && im.naturalWidth ? set() : im.addEventListener('load', set, { once: true });
    if (calm) return;
    let raf = 0;
    const drift = () => { raf = 0; const r = t.getBoundingClientRect(); const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - innerHeight / 2) / innerHeight));
      t.style.setProperty('--dy', (p * 18).toFixed(1) + 'px'); };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(drift); }, { passive: true }); drift();
  });
})();

/* Careers: register interest (posts to an endpoint if set, otherwise opens an email) */
if ($('cf')) {
  $('cf').addEventListener('submit', async e => {
    e.preventDefault();
    const st = $('cf-msg-st'), nm = $('cf-name').value.trim(), em = $('cf-email').value.trim(), ok = $('cf-ok').checked, url = $('cf').dataset.endpoint;
    ['cf-name','cf-email','cf-ok'].forEach(id => $(id).removeAttribute('aria-invalid'));
    st.classList.remove('err');
    const bad = !nm ? 'cf-name' : !/^\S+@\S+\.\S+$/.test(em) ? 'cf-email' : !ok ? 'cf-ok' : null;
    if (bad) { $(bad).setAttribute('aria-invalid','true'); $(bad).setAttribute('aria-describedby','cf-msg-st'); st.classList.add('err');
      st.textContent = bad === 'cf-name' ? 'Please enter your name.' : bad === 'cf-email' ? 'Please enter a valid email address.' : 'Please tick the consent box so we can keep your details.'; $(bad).focus(); return; }
    const tr = $('cf-track').value;
    if (!url) {
      const body = `Name: ${nm}\nEmail: ${em}\nPhone: ${$('cf-phone').value.trim()}\nInterested in: ${tr}\nCourse, field or expertise: ${$('cf-field').value.trim()}\nAvailability: ${$('cf-when').value.trim()}\nLinkedIn or CV: ${$('cf-link').value.trim()}\n\n${$('cf-msg').value.trim()}\n\n(You can attach your CV to this email.)`;
      location.href = `mailto:info@alphageneris.com?subject=${encodeURIComponent('Careers: ' + tr + ' - ' + nm)}&body=${encodeURIComponent(body)}`;
      st.textContent = `Thank you, ${nm}. Your email app should open with your details ready to send. You can attach your CV there.`; return;
    }
    st.textContent = 'Sending...';
    try { const r = await fetch(url, {method:'POST', body:new FormData($('cf')), headers:{Accept:'application/json'}}); if (!r.ok) throw 0;
      st.textContent = `Thank you, ${nm}. We have your details and will be in touch when a study fits.`; $('cf').reset();
    } catch (err) { st.classList.add('err'); st.textContent = 'Sorry, that did not send. Please email info@alphageneris.com.'; }
  });
}
