/* میڈیسن شیلف — نسخے
   ایک نسخہ = کس کا، کس ڈاکٹر سے، کس تاریخ کو، اور اس میں کون کون سی دوائیاں (دوائیوں کی شناخت rx.meds میں)
   نسخے index.html کے `rxs` میں رہتے ہیں اور persist() کے ساتھ محفوظ اور ڈرائیو پر جاتے ہیں۔ */
(() => {
  'use strict';

  // ---------- صفحے کے ڈبے ----------
  document.body.insertAdjacentHTML('beforeend', `
<div class="overlay" id="rxBox" style="z-index:18" onclick="if(event.target===this)closeBox('rxBox')">
  <div class="sheet rxsheet">
    <div id="rxHead"></div>
    <div class="rxselall"><label class="ck"><input type="checkbox" id="rxAll" checked onchange="rxToggleAll(this.checked)"><span></span></label> سب دوائیاں منتخب <span class="hint" id="rxSelInfo"></span></div>
    <div id="rxList"></div>
    <div class="rxbar">
      <button class="btn wa" onclick="rxWhatsApp()">💬 واٹس ایپ</button>
      <button class="btn share" onclick="rxShare()">📤 شیئر</button>
      <button class="btn poster" onclick="rxPoster()">🖼️ پوسٹر</button>
      <button class="btn order" onclick="rxOrder()">🛒 منگوائیں</button>
    </div>
    <div class="row">
      <button class="btn edit" onclick="openRxForm(curRxId)">✏️ نسخہ تبدیل</button>
      <button class="btn del" onclick="deleteRx(curRxId)">🗑️ حذف</button>
      <button class="btn cancel" onclick="closeBox('rxBox')">واپس</button>
    </div>
  </div>
</div>

<div class="overlay" id="rxFormBox" style="z-index:18" onclick="if(event.target===this)closeBox('rxFormBox')">
  <div class="sheet">
    <h2 id="rxFormTitle">نیا نسخہ</h2>
    <label>کس کا نسخہ ہے؟</label>
    <input class="field" id="rWho" dir="auto" list="whoList" placeholder="مثلاً عبدالحفیظ" onchange="rxWhoChanged()">
    <div class="pfrow">
      <div><label>عمر</label><input class="field num" id="rAge" inputmode="numeric" dir="ltr" placeholder="35"></div>
      <div><label>جنس</label><select class="field" id="rSex"><option value="">—</option><option>مرد</option><option>عورت</option><option>بچہ</option></select></div>
    </div>
    <label>ڈاکٹر کا نام</label>
    <input class="field" id="rDoctor" dir="auto" list="doctorList" placeholder="مثلاً ڈاکٹر احمد" onchange="rxDoctorChanged()">
    <datalist id="doctorList"></datalist>
    <label>کلینک / اسپتال <span class="hint">(اختیاری)</span></label>
    <input class="field" id="rClinic" dir="auto" list="clinicList" placeholder="مثلاً الاحمد میڈیکل سنٹر">
    <datalist id="clinicList"></datalist>
    <label>تاریخ</label>
    <input class="field num" id="rDate" type="date">
    <label>نوٹ <span class="hint">(بیماری، اسپتال وغیرہ)</span></label>
    <input class="field" id="rNote" dir="auto" placeholder="مثلاً بخار اور گلا خراب">

    <label>اس نسخے کی دوائیاں</label>
    <div id="rMeds" class="rmeds"></div>
    <div class="rmadd">
      <button type="button" class="btn save" onclick="rxNewMed()">➕ نئی دوائی لکھیں</button>
      <button type="button" class="btn edit" onclick="rxTogglePick()">📂 پہلے سے موجود دوائی چنیں</button>
    </div>
    <div id="rPick" class="rpick" hidden>
      <input class="field" id="rPickQ" dir="auto" placeholder="🔍 دوائی تلاش کریں…" oninput="rxRenderPick()">
      <div id="rPickList"></div>
    </div>

    <div class="row">
      <button class="btn save" onclick="saveRx()">✔ نسخہ محفوظ کریں</button>
      <button class="btn cancel" onclick="closeBox('rxFormBox')">واپس</button>
    </div>
  </div>
</div>`);

  const medById = id => meds.find(m => m.id === id);
  const rxMeds = r => (r.meds || []).map(medById).filter(Boolean);
  const rxTotal = list => list.reduce((s, m) => s + (Number(m.price) || 0), 0);
  const rxTitle = r => r.doctor ? `ڈاکٹر ${r.doctor}` : 'نسخہ';
  const ageSex = r => [r.age ? `${r.age} سال` : '', r.sex || ''].filter(Boolean).join(' / ');

  // ---------- فہرست ----------
  function visibleRx() {
    const raw = $('q').value.trim();
    const words = qWords(raw).map(norm).filter(Boolean);
    let list = rxs.filter(r => !curCat || (curCat === '-' ? !r.who : r.who === curCat));
    if (words.length) {
      list = list.filter(r => {
        const hay = [r.who, r.doctor, r.clinic, r.note, fmtDate(r.date), ...rxMeds(r).map(m => `${m.name}|${m.company}|${m.uses}`)].map(norm).join('|');
        return words.every(w => hay.includes(w));
      });
    }
    return list.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (b.created || 0) - (a.created || 0));
  }

  window.renderRx = function () {
    const raw = $('q').value.trim();
    $('clearBtn').style.display = raw ? 'block' : 'none';
    $('selToggle').hidden = true;
    $('selbar').classList.remove('show');
    const list = visibleRx();
    $('countText').textContent = raw || curCat ? `${list.length} نسخے` : `کل ${rxs.length} نسخے`;
    $('totalText').textContent = '';
    const box = $('list');
    if (!list.length) {
      box.innerHTML = rxs.length
        ? `<div class="empty"><div class="big">🔎</div>کوئی نسخہ نہیں ملا</div>`
        : `<div class="empty"><div class="big">📋</div>ابھی کوئی نسخہ نہیں<br>ڈاکٹر نے جو دوائیاں اکٹھی دیں، انہیں ایک نسخے میں رکھیں<br>نیچے <b>+</b> دبا کر نیا نسخہ بنائیں</div>`;
      return;
    }
    box.innerHTML = list.map(r => {
      const ms = rxMeds(r), tot = rxTotal(ms);
      const thumbs = ms.slice(0, 5).map(m => `<span class="rxt ${m.photo ? 'has' : ''}" data-photo="${m.photo || ''}">💊</span>`).join('');
      return `<div class="rxcard" onclick="openRx('${r.id}')">
        <div class="rxc1">
          <div class="rxname">📋 ${hl(rxTitle(r), raw)}</div>
          ${tot ? `<div class="price num">${fmtPrice(tot)}</div>` : ''}
        </div>
        <div class="tags">${r.who ? `<span class="who">👤 ${hl(r.who, raw)}</span>` : ''}${r.date ? `<span class="date num">📅 ${fmtDate(r.date)}</span>` : ''}<span class="cnt">${ms.length} دوائیاں</span></div>
        ${r.note ? `<div class="note" dir="auto">📝 ${hl(r.note, raw)}</div>` : ''}
        <div class="rxmn" dir="auto">${ms.map(m => hl(m.name, raw)).join(' • ')}</div>
        <div class="rxthumbs">${thumbs}</div>
      </div>`;
    }).join('');
    fillThumbs(box);
  };

  async function fillThumbs(root) {
    for (const el of root.querySelectorAll('.rxt.has')) {
      try { const u = await Photos.url(el.dataset.photo); if (u) el.innerHTML = `<img src="${u}" alt="">`; } catch (e) {}
    }
  }

  // ---------- ڈاکٹر اور مریض کے ریکارڈ (نسخوں اور دوائیوں سے خود بنتے ہیں) ----------
  const byDateDesc = (a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (b.created || 0) - (a.created || 0);
  function recMatch(words, parts) {
    if (!words.length) return true;
    const hay = parts.map(norm).join('|');
    return words.every(w => hay.includes(w));
  }
  window.renderRec = function (tab) {
    const raw = $('q').value.trim();
    const words = qWords(raw).map(norm).filter(Boolean);
    $('clearBtn').style.display = raw ? 'block' : 'none';
    $('selToggle').hidden = true; $('selbar').classList.remove('show');
    $('totalText').textContent = '';
    const box = $('list');
    let cards = [];
    if (tab === 'dr') {
      const map = new Map();
      rxs.forEach(r => { const k = norm(r.doctor); if (!k) return; if (!map.has(k)) map.set(k, []); map.get(k).push(r); });
      const items = [...map.values()].map(list => {
        list.sort(byDateDesc);
        const name = list[0].doctor, clinic = (list.find(x => x.clinic) || {}).clinic || '';
        const pts = [...new Set(list.map(x => x.who).filter(Boolean))];
        const mids = new Set(); list.forEach(x => (x.meds || []).forEach(id => mids.add(id)));
        return { name, clinic, n: list.length, pts, nm: [...mids].filter(medById).length, last: list[0].date || '' };
      }).filter(d => recMatch(words, [d.name, d.clinic, ...d.pts])).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));
      $('countText').textContent = `${items.length} ڈاکٹر`;
      cards = items.map(d => `<div class="reccard">
        <div class="rn" dir="auto">👨‍⚕️ ڈاکٹر ${hl(d.name, raw)}</div>
        ${d.clinic ? `<div class="rs" dir="auto">🏥 ${hl(d.clinic, raw)}</div>` : ''}
        <div class="tags"><span class="cnt">${d.n} نسخے</span> <span class="cnt">${d.pts.length} مریض</span> <span class="cnt">${d.nm} دوائیاں</span>${d.last ? ` <span class="date num">📅 ${fmtDate(d.last)}</span>` : ''}</div>
        ${d.pts.length ? `<div class="rs" dir="auto">👤 ${d.pts.slice(0, 6).map(esc).join('، ')}${d.pts.length > 6 ? '…' : ''}</div>` : ''}
        <div class="rbtns">
          <button class="btn edit" data-n="${esc(d.name)}" onclick="recGo('rx', this.dataset.n)">📋 نسخے دیکھیں</button>
          <button class="btn save" data-n="${esc(d.name)}" data-c="${esc(d.clinic)}" onclick="recNewRx('', this.dataset.n, this.dataset.c)">➕ نیا نسخہ</button>
        </div></div>`);
      var emptyMsg = rxs.some(r => r.doctor) ? 'کوئی ڈاکٹر نہیں ملا' : 'ابھی کوئی ڈاکٹر نہیں<br>نسخہ بناتے وقت ڈاکٹر کا نام لکھیں، یہاں خود ریکارڈ بن جائے گا';
    } else {
      const map = new Map();
      const slot = n => { const k = norm(n); if (!k) return null; if (!map.has(k)) map.set(k, { name: n, rx: [], meds: [] }); return map.get(k); };
      meds.forEach(m => { const o = slot(m.who); if (o) o.meds.push(m); });
      rxs.forEach(r => { const o = slot(r.who); if (o) o.rx.push(r); });
      const items = [...map.values()].map(o => {
        o.rx.sort(byDateDesc);
        const withAge = o.rx.find(x => x.age || x.sex) || {};
        const docs = [...new Set(o.rx.map(x => x.doctor).filter(Boolean))];
        return { ...o, as: ageSex(withAge), docs, last: (o.rx[0] || {}).date || '' };
      }).filter(p => recMatch(words, [p.name, ...p.docs])).sort((a, b) => (b.rx.length + b.meds.length) - (a.rx.length + a.meds.length) || a.name.localeCompare(b.name));
      $('countText').textContent = `${items.length} مریض`;
      cards = items.map(p => `<div class="reccard pt">
        <div class="rn" dir="auto">👤 ${hl(p.name, raw)}${p.as ? ` <span class="rs">(${esc(p.as)})</span>` : ''}</div>
        <div class="tags"><span class="cnt">${p.rx.length} نسخے</span> <span class="cnt">${p.meds.length} دوائیاں</span>${p.last ? ` <span class="date num">📅 آخری نسخہ ${fmtDate(p.last)}</span>` : ''}</div>
        ${p.docs.length ? `<div class="rs" dir="auto">👨‍⚕️ ${p.docs.slice(0, 4).map(d => 'ڈاکٹر ' + esc(d)).join('، ')}</div>` : ''}
        <div class="rbtns">
          <button class="btn edit" data-n="${esc(p.name)}" onclick="recGo('meds', this.dataset.n)">💊 دوائیاں</button>
          <button class="btn edit" data-n="${esc(p.name)}" onclick="recGo('rxwho', this.dataset.n)">📋 نسخے</button>
          <button class="btn save" data-n="${esc(p.name)}" onclick="recNewRx(this.dataset.n, '', '')">➕ نسخہ</button>
        </div></div>`);
      var emptyMsg = (meds.length || rxs.length) ? 'کوئی مریض نہیں ملا' : 'ابھی کوئی مریض نہیں<br>دوائی یا نسخہ میں «کس کا» کا نام لکھیں، یہاں خود ریکارڈ بن جائے گا';
    }
    box.innerHTML = cards.length ? cards.join('') : `<div class="empty"><div class="big">${tab === 'dr' ? '👨‍⚕️' : '👤'}</div>${emptyMsg}</div>`;
  };
  // ریکارڈ کارڈ کے بٹن
  window.recGo = (kind, name) => {
    if (kind === 'meds') { $('q').value = ''; curCat = name; setTab('meds'); return; }
    if (kind === 'rxwho') { $('q').value = ''; curCat = name; setTab('rx'); return; }
    curCat = ''; $('q').value = name; setTab('rx');   // ڈاکٹر کے نام سے تلاش
  };
  window.recNewRx = (who, doctor, clinic) => {
    openRxForm();
    if (who) { $('rWho').value = who; rxWhoChanged(); }
    if (doctor) { $('rDoctor').value = doctor; $('rClinic').value = clinic || ''; }
  };

  // ---------- کھلا نسخہ ----------
  window.curRxId = null;
  let rxSel = new Set(), rxQty = {};
  window.openRx = function (id) {
    const r = rxs.find(x => x.id === id); if (!r) return;
    window.curRxId = id;
    const ms = rxMeds(r);
    rxSel = new Set(ms.map(m => m.id)); rxQty = {};
    const tot = rxTotal(ms);
    $('rxHead').innerHTML = `
      <h2>📋 ${esc(rxTitle(r))}</h2>
      <div class="rxinfo">
        ${r.who ? `<span class="who">👤 ${esc(r.who)}${ageSex(r) ? ' — ' + esc(ageSex(r)) : ''}</span>` : ''}
        ${r.date ? `<span class="date num">📅 ${fmtDate(r.date)}</span>` : ''}
        ${r.clinic ? `<span class="who">🏥 ${esc(r.clinic)}</span>` : ''}
        <span class="cnt">${ms.length} دوائیاں</span>
        ${tot ? `<span class="price num">کل ${fmtPrice(tot)}</span>` : ''}
      </div>
      ${r.note ? `<div class="note" dir="auto">📝 ${esc(r.note)}</div>` : ''}`;
    $('rxList').innerHTML = ms.length ? ms.map(m => `
      <div class="rxrow on" data-id="${m.id}">
        <label class="ck"><input type="checkbox" checked onchange="rxPick('${m.id}', this.checked)"><span></span></label>
        <div class="rxph ${m.photo ? 'has' : ''}" data-photo="${m.photo || ''}" onclick="cardPhoto('${m.id}')">${m.photo ? '⏳' : '📷'}</div>
        <div class="rxd">
          <div class="rxr1"><b class="${isLatin(m.name) ? 'en' : ''}" dir="auto">${esc(m.name)}</b>${m.price !== '' && m.price != null ? `<span class="price num">${fmtPrice(m.price)}</span>` : ''}</div>
          ${(m.potency || m.form) ? `<div class="pot"><span dir="ltr">${esc(m.potency || '')}</span>${m.form ? ` <b>${esc(m.form)}</b>` : ''}</div>` : ''}
          ${m.company ? `<div class="company">🏭 <span dir="auto">${esc(m.company)}</span></div>` : ''}
          ${m.uses ? `<div class="uses" dir="auto"><b>علامات:</b> ${esc(m.uses)}</div>` : ''}
          ${m.note ? `<div class="howto" dir="auto">💊 <b>طریقۂ استعمال:</b> ${esc(m.note)}</div>` : ''}
          <div class="qty">تعداد <button onclick="rxQ('${m.id}',-1)">−</button><span class="num" id="q_${m.id}">1</span><button onclick="rxQ('${m.id}',1)">+</button></div>
        </div>
      </div>`).join('') : '<div class="empty">اس نسخے میں ابھی کوئی دوائی نہیں — «نسخہ تبدیل» سے دوائیاں شامل کریں</div>';
    $('rxAll').checked = true;
    rxSelInfo();
    openBox('rxBox');
    for (const el of $('rxList').querySelectorAll('.rxph.has')) {
      Photos.url(el.dataset.photo).then(u => { el.innerHTML = u ? `<img src="${u}" alt="">` : '☁️'; }).catch(() => {});
    }
  };
  function rxSelInfo() {
    const ms = rxMeds(rxs.find(x => x.id === curRxId) || {}).filter(m => rxSel.has(m.id));
    const t = rxTotal(ms);
    $('rxSelInfo').textContent = `(${ms.length} منتخب${t ? ` — ${fmtPrice(t)}` : ''})`;
  }
  window.rxPick = (id, on) => {
    on ? rxSel.add(id) : rxSel.delete(id);
    document.querySelector(`.rxrow[data-id="${id}"]`)?.classList.toggle('on', on);
    const r = rxs.find(x => x.id === curRxId);
    $('rxAll').checked = rxMeds(r).every(m => rxSel.has(m.id));
    rxSelInfo();
  };
  window.rxToggleAll = on => {
    const r = rxs.find(x => x.id === curRxId);
    rxMeds(r).forEach(m => {
      on ? rxSel.add(m.id) : rxSel.delete(m.id);
      const row = document.querySelector(`.rxrow[data-id="${m.id}"]`);
      if (row) { row.classList.toggle('on', on); row.querySelector('input').checked = on; }
    });
    rxSelInfo();
  };
  window.rxQ = (id, d) => {
    rxQty[id] = Math.max(1, (rxQty[id] || 1) + d);
    $('q_' + id).textContent = rxQty[id];
  };
  function selected() {
    const r = rxs.find(x => x.id === curRxId);
    const ms = rxMeds(r).filter(m => rxSel.has(m.id));
    if (!ms.length) { toast('پہلے کوئی دوائی منتخب کریں'); return null; }
    return { r, ms };
  }

  window.rxShare = () => { const s = selected(); if (s) shareMeds(s.ms.map(m => m.id), s.r); };

  // دوبارہ منگوانے کا پیغام
  window.rxOrder = async () => {
    const s = selected(); if (!s) return;
    let text = 'السلام علیکم 🌿\nبراہِ کرم یہ دوائیاں بھیج دیں:\n\n';
    s.ms.forEach((m, i) => {
      text += `${i + 1}) *${m.name}*${m.potency ? ` ${m.potency}` : ''}${m.form ? ` (${m.form})` : ''}${m.company ? ` — ${m.company}` : ''} — تعداد: ${rxQty[m.id] || 1}\n`;
    });
    if (s.r.who) text += `\n👤 ${s.r.who}${ageSex(s.r) ? ' (' + ageSex(s.r) + ')' : ''}`;
    if (s.r.doctor) text += `\n👨‍⚕️ نسخہ: ڈاکٹر ${s.r.doctor}`;
    text += '\n\nشکریہ';
    try { if (navigator.share) { await navigator.share({ text }); return; } }
    catch (e) { if (e && e.name === 'AbortError') return; }
    window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank');
  };

  // ---------- پوسٹر (تصویر بنا کر شیئر) ----------
  function loadImg(src) {
    return new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }
  function fit(g, text, max) {
    text = String(text || '');
    if (g.measureText(text).width <= max) return text;
    while (text.length > 1 && g.measureText(text + '…').width > max) text = text.slice(0, -1);
    return text + '…';
  }
  // پوسٹر کی تصویر بنانا (نسخہ ہو یا صرف چند دوائیاں) — r خالی ہو تو صرف دوائیاں
  async function buildPoster(ms, r) {
    const isRx = !!(r && r.id);
    r = r || {};
    try { await Promise.all([document.fonts.load('40px Noori'), document.fonts.load('60px NooriKasheeda')]); } catch (e) {}
    const W = 1080, PAD = 40, HEAD = 330, ROW = 340, FOOT = 170;
    const c = document.createElement('canvas');
    c.width = W; c.height = HEAD + ms.length * ROW + FOOT;
    const g = c.getContext('2d');
    const U = 'Noori, "Jameel Noori Nastaleeq", serif', E = 'system-ui, Roboto, Arial, sans-serif';
    const uf = (px, b) => `${b ? 'bold ' : ''}${px}px ${U}`, ef = (px, b) => `${b ? 'bold ' : ''}${px}px ${E}`;
    // پس منظر
    let bg = g.createLinearGradient(0, 0, W, c.height);
    bg.addColorStop(0, '#ecfeff'); bg.addColorStop(.5, '#f5f3ff'); bg.addColorStop(1, '#fff1f2');
    g.fillStyle = bg; g.fillRect(0, 0, W, c.height);
    // سر
    let hg = g.createLinearGradient(0, 0, W, HEAD);
    hg.addColorStop(0, '#0d9488'); hg.addColorStop(.5, '#0891b2'); hg.addColorStop(1, '#7c3aed');
    g.fillStyle = hg; rr(g, 0, 0, W, HEAD - 20, [0, 0, 50, 50]); g.fill();
    g.direction = 'rtl'; g.textAlign = 'right'; g.textBaseline = 'middle';
    const title = isRx ? '📋 نسخہ' : '💊 دوائیاں';
    g.fillStyle = '#0f766e'; g.font = `84px NooriKasheeda, ${U}`; g.fillText(title, W - PAD - 4, 92 + 5);
    g.fillStyle = '#fff'; g.fillText(title, W - PAD, 92);
    g.font = uf(44);
    const whoTxt = r.who ? `👤 ${r.who}${ageSex(r) ? ` (${ageSex(r)})` : ''}` : '';
    const line1 = [whoTxt, r.doctor ? `👨‍⚕️ ڈاکٹر ${r.doctor}` : ''].filter(Boolean).join('     ');
    if (line1) g.fillText(fit(g, line1, W - 2 * PAD), W - PAD, 190);
    g.font = uf(38);
    const line2 = [r.date ? `📅 ${fmtDate(r.date)}` : '', r.clinic ? `🏥 ${r.clinic}` : '', `${ms.length} دوائیاں`, r.note || ''].filter(Boolean).join('   •   ');
    g.fillText(fit(g, line2, W - 2 * PAD), W - PAD, 258);
    // دوائیاں
    let y = HEAD;
    for (const m of ms) {
      g.save();
      g.shadowColor = 'rgba(76,29,149,.18)'; g.shadowBlur = 20; g.shadowOffsetY = 8;
      g.fillStyle = '#fff'; rr(g, PAD, y + 10, W - 2 * PAD, ROW - 30, 36); g.fill();
      g.restore();
      // کیپسول پٹی
      let cg = g.createLinearGradient(0, y + 40, 0, y + ROW - 50);
      cg.addColorStop(0, '#f43f5e'); cg.addColorStop(.5, '#f43f5e'); cg.addColorStop(.5, '#fbbf24'); cg.addColorStop(1, '#fbbf24');
      g.fillStyle = cg; rr(g, W - PAD - 26, y + 40, 12, ROW - 90, 6); g.fill();
      // تصویر
      const px = PAD + 24, py = y + 34, ps = ROW - 88;
      g.fillStyle = '#ede9fe'; rr(g, px, py, ps, ps, 24); g.fill();
      let img = null;
      if (m.photo) { try { const u = await Photos.url(m.photo); if (u) img = await loadImg(u); } catch (e) {} }
      g.textAlign = 'center';
      if (img) {
        g.save(); rr(g, px, py, ps, ps, 24); g.clip();
        const k = Math.max(ps / img.width, ps / img.height), iw = img.width * k, ih = img.height * k;
        g.drawImage(img, px + (ps - iw) / 2, py + (ps - ih) / 2, iw, ih); g.restore();
      } else { g.font = '90px sans-serif'; g.fillText('💊', px + ps / 2, py + ps / 2); }
      // لکھائی
      const tx = W - PAD - 50, tw = tx - (px + ps + 30);
      g.textAlign = 'right'; g.fillStyle = '#0f766e';
      g.font = isLatin(m.name) ? ef(52, true) : uf(56, true);
      g.direction = isLatin(m.name) ? 'ltr' : 'rtl';
      g.fillText(fit(g, m.name, tw - 170), tx, y + 70);
      g.direction = 'rtl';
      if (m.price !== '' && m.price != null) {
        g.font = ef(36, true); const pt = fmtPrice(m.price), pw = g.measureText(pt).width + 36;
        const bx = px + ps + 30;
        g.fillStyle = '#ccfbf1'; rr(g, bx, y + 44, pw, 54, 27); g.fill();
        g.fillStyle = '#0f766e'; g.textAlign = 'center'; g.direction = 'ltr'; g.fillText(pt, bx + pw / 2, y + 72);
        g.direction = 'rtl'; g.textAlign = 'right';
      }
      let ly = y + 130;
      if (m.potency || m.form) {
        g.fillStyle = '#b45309'; g.font = ef(40, true);
        let fx = tx;
        if (m.potency) {
          g.direction = 'ltr'; const pt = fit(g, '⚖️ ' + m.potency, tw * 0.62);
          g.fillText(pt, fx, ly); fx -= g.measureText(pt).width + 30;
        }
        if (m.form) { g.direction = 'rtl'; g.font = uf(40, true); g.fillText((m.potency ? '•  ' : '') + m.form, fx, ly); }
        ly += 54; g.direction = 'rtl';
      }
      g.fillStyle = '#64748b'; g.font = isLatin(m.company) ? ef(36) : uf(36);
      if (m.company) { g.fillText(fit(g, '🏭 ' + m.company, tw), tx, ly); ly += 52; }
      g.fillStyle = '#0f172a'; g.font = uf(36);
      if (m.uses) { g.fillText(fit(g, 'علامات: ' + m.uses, tw), tx, ly); ly += 52; }
      g.fillStyle = '#6d28d9'; g.font = uf(34);
      if (m.note) { g.fillText(fit(g, '💊 ' + m.note, tw), tx, ly); }
      y += ROW;
    }
    // پاؤں
    const tot = rxTotal(ms);
    g.fillStyle = '#0f766e'; g.textAlign = 'right'; g.font = uf(46, true);
    if (tot) g.fillText(`💰 کل قیمت: ${fmtPrice(tot)}`, W - PAD, y + 50);
    g.fillStyle = '#7c3aed'; g.textAlign = 'left'; g.font = `44px NooriKasheeda, ${U}`;
    g.fillText('💊 میڈیسن شیلف', PAD, y + 120);
    const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', .9));
    const base = (r.who || ms[0]?.name || 'rx').replace(/[^\w؀-ۿ]+/g, '-').slice(0, 30);
    const name = `${isRx ? 'nuskha' : 'dawai'}-${base}-${r.date || today()}.jpg`;
    return { blob, name, file: new File([blob], name, { type: 'image/jpeg' }) };
  }
  // تصویر کے ساتھ لکھا ہوا پیغام: نام، طاقت، قسم، کمپنی
  function captionFor(ms, r) {
    r = r || {};
    let t = '💊 *میڈیسن شیلف*\n';
    if (r.id) t += `📋 *نسخہ*${r.who ? ` — 👤 ${r.who}${ageSex(r) ? ` (${ageSex(r)})` : ''}` : ''}\n`;
    else if (r.who) t += `👤 ${r.who}\n`;
    if (r.doctor) t += `👨‍⚕️ ڈاکٹر: ${r.doctor}${r.clinic ? ' — ' + r.clinic : ''}\n`;
    if (r.date) t += `📅 ${fmtDate(r.date)}\n`;
    t += '\n';
    ms.forEach((m, i) => {
      t += `${i + 1}) *${m.name}*${m.potency ? ` ${m.potency}` : ''}${m.form ? ` (${m.form})` : ''}${m.company ? ` — 🏭 ${m.company}` : ''}\n`;
    });
    return t.trim();
  }
  async function shareImage(ms, r) {
    toast('تصویر بن رہی ہے…');
    const p = await buildPoster(ms, r), text = captionFor(ms, r);
    try {
      if (navigator.canShare && navigator.canShare({ files: [p.file] })) { await navigator.share({ files: [p.file], title: 'میڈیسن شیلف', text }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    // فون شیئر نہ دے تو: تصویر محفوظ، اور واٹس ایپ پر لکھا ہوا پیغام
    const a = document.createElement('a'); a.href = URL.createObjectURL(p.blob); a.download = p.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    toast('تصویر محفوظ ہو گئی — اب واٹس ایپ میں لگا دیں ✔');
    setTimeout(() => window.open('https://wa.me/?text=' + encodeURIComponent(text), '_blank'), 900);
  }
  window.rxPoster = async () => {
    const s = selected(); if (!s) return;
    toast('پوسٹر بن رہا ہے…');
    const p = await buildPoster(s.ms, s.r);
    try {
      if (navigator.canShare && navigator.canShare({ files: [p.file] })) { await navigator.share({ files: [p.file], title: 'نسخہ' }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(p.blob); a.download = p.name; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    toast('پوسٹر محفوظ ہو گیا ✔');
  };
  // واٹس ایپ: تصویر + دوائی کا نام + طاقت + کمپنی
  window.rxWhatsApp = () => { const s = selected(); if (s) shareImage(s.ms, s.r); };
  // دوائیوں کی فہرست سے (کارڈ / منتخب کر کے) تصویر کے ساتھ شیئر
  window.msShareImage = ids => {
    const list = (ids || []).map(id => meds.find(m => m.id === id)).filter(Boolean);
    if (!list.length) { toast('پہلے دوائیاں منتخب کریں'); return; }
    const whos = [...new Set(list.map(m => m.who).filter(Boolean))];
    shareImage(list, whos.length === 1 ? { who: whos[0] } : null);
    if (typeof toggleSelect === 'function' && selMode) toggleSelect(false);
  };

  // ---------- نسخہ بنانا / بدلنا ----------
  let formRxId = null, formMeds = [];
  window.openRxForm = function (id) {
    formRxId = id || null;
    const r = rxs.find(x => x.id === id) || { who: curCat && curCat !== '-' ? curCat : '', date: today() };
    $('rxFormTitle').textContent = id ? 'نسخہ تبدیل کریں' : 'نیا نسخہ';
    $('rWho').value = r.who || ''; $('rDoctor').value = r.doctor || ''; $('rDate').value = r.date || ''; $('rNote').value = r.note || '';
    $('rAge').value = r.age || ''; $('rSex').value = r.sex || ''; $('rClinic').value = r.clinic || '';
    formMeds = [...(r.meds || [])];
    $('doctorList').innerHTML = [...new Set(rxs.map(x => x.doctor).filter(Boolean))].map(d => `<option value="${esc(d)}">`).join('');
    $('clinicList').innerHTML = [...new Set(rxs.map(x => x.clinic).filter(Boolean))].map(d => `<option value="${esc(d)}">`).join('');
    $('whoList').innerHTML = [...new Set([...meds, ...rxs].map(m => m.who).filter(Boolean))].map(n => `<option value="${esc(n)}">`).join('');
    $('rPick').hidden = true; $('rPickQ').value = '';
    renderFormMeds();
    closeBox('rxBox');
    openBox('rxFormBox');
  };
  function renderFormMeds() {
    const ms = formMeds.map(medById).filter(Boolean);
    $('rMeds').innerHTML = ms.length ? ms.map(m => `<span class="rmchip">💊 <span dir="auto">${esc(m.name)}</span><button type="button" onclick="rxRemoveMed('${m.id}')">✕</button></span>`).join('')
      : '<div class="hint">ابھی کوئی دوائی نہیں — نیچے سے شامل کریں</div>';
    if (!$('rPick').hidden) rxRenderPick();
  }
  window.rxRemoveMed = id => { formMeds = formMeds.filter(x => x !== id); renderFormMeds(); };
  window.rxTogglePick = () => { $('rPick').hidden = !$('rPick').hidden; if (!$('rPick').hidden) rxRenderPick(); };
  window.rxRenderPick = () => {
    const words = qWords($('rPickQ').value).map(norm).filter(Boolean);
    const who = $('rWho').value.trim();
    let list = meds.filter(m => !words.length || words.every(w => [m.name, m.company, m.uses, m.who].map(norm).join('|').includes(w)));
    list.sort((a, b) => ((b.who === who) - (a.who === who)) || a.name.localeCompare(b.name));
    $('rPickList').innerHTML = list.slice(0, 80).map(m => `
      <label class="pkrow"><span class="ck"><input type="checkbox" ${formMeds.includes(m.id) ? 'checked' : ''} onchange="rxPickMed('${m.id}', this.checked)"><span></span></span>
      <span dir="auto"><b>${esc(m.name)}</b>${m.company ? ' — ' + esc(m.company) : ''}${m.who ? ' — 👤 ' + esc(m.who) : ''}</span></label>`).join('')
      || '<div class="hint">کوئی دوائی نہیں ملی</div>';
  };
  window.rxPickMed = (id, on) => {
    if (on && !formMeds.includes(id)) formMeds.push(id);
    if (!on) formMeds = formMeds.filter(x => x !== id);
    const keep = $('rPick').hidden; renderFormMeds(); $('rPick').hidden = keep;
  };
  // نئی دوائی: دوائی کا فارم کھولیں، محفوظ ہوتے ہی اس نسخے میں
  window.rxNewMed = () => {
    const who = $('rWho').value.trim(), date = $('rDate').value;
    window.onMedAdded = id => { if (!formMeds.includes(id)) formMeds.push(id); renderFormMeds(); };
    openForm();
    $('fWho').value = who; if (date) $('fDate').value = date;
  };
  // دوائی کا فارم بند ہو تو یہ عارضی جوڑ ختم
  new MutationObserver(() => { if (!$('formBox').classList.contains('show')) setTimeout(() => { window.onMedAdded = null; }, 0); })
    .observe($('formBox'), { attributes: true, attributeFilter: ['class'] });

  // مریض کا نام چنیں تو پچھلے نسخے سے عمر / جنس خود آ جائے؛ ڈاکٹر چنیں تو اس کا کلینک
  window.rxWhoChanged = () => {
    const w = norm($('rWho').value); if (!w) return;
    const last = rxs.filter(x => norm(x.who) === w && (x.age || x.sex)).sort((a, b) => (b.created || 0) - (a.created || 0))[0];
    if (last) { if (!$('rAge').value) $('rAge').value = last.age || ''; if (!$('rSex').value) $('rSex').value = last.sex || ''; }
  };
  window.rxDoctorChanged = () => {
    const d = norm($('rDoctor').value); if (!d || $('rClinic').value) return;
    const last = rxs.filter(x => norm(x.doctor) === d && x.clinic).sort((a, b) => (b.created || 0) - (a.created || 0))[0];
    if (last) $('rClinic').value = last.clinic;
  };

  window.saveRx = function () {
    const data = { who: $('rWho').value.trim(), doctor: $('rDoctor').value.trim(), date: $('rDate').value, note: $('rNote').value.trim(), age: $('rAge').value.trim(), sex: $('rSex').value, clinic: $('rClinic').value.trim(), meds: [...formMeds], updated: Date.now() };
    if (!data.meds.length && !data.doctor && !data.who) { toast('نام، ڈاکٹر یا کوئی دوائی لکھیں'); return; }
    let id = formRxId;
    if (id) { const r = rxs.find(x => x.id === id); if (r) Object.assign(r, data); }
    else { id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); rxs.push({ id, created: Date.now(), ...data }); }
    persist(); closeBox('rxFormBox');
    if (curTab !== 'rx') setTab('rx'); else render();
    toast('نسخہ محفوظ ہو گیا ✔');
    openRx(id);
  };
  window.deleteRx = function (id) {
    const r = rxs.find(x => x.id === id); if (!r) return;
    if (!confirm(`یہ نسخہ (${rxTitle(r)}) حذف کریں؟ دوائیاں اپنی جگہ رہیں گی۔`)) return;
    rxs = rxs.filter(x => x.id !== id);
    persist(); closeBox('rxBox'); render(); toast('نسخہ حذف ہو گیا');
  };
})();
