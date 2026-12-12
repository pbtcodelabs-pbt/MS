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

<div class="overlay rxpgov" id="rxFormBox" style="z-index:18">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <symbol id="rx-back" viewBox="0 0 24 24"><path d="M20 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="rx-dots" viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="2.3" fill="currentColor"/><circle cx="12" cy="12" r="2.3" fill="currentColor"/><circle cx="12" cy="19.5" r="2.3" fill="currentColor"/></symbol>
    <symbol id="rx-cam" viewBox="0 0 24 24"><path d="M3.5 8.2A2.2 2.2 0 0 1 5.7 6h1.6l1.3-2h6.8l1.3 2h1.6a2.2 2.2 0 0 1 2.2 2.2v9.6a2.2 2.2 0 0 1-2.2 2.2H5.7a2.2 2.2 0 0 1-2.2-2.2z" fill="currentColor"/><circle cx="12" cy="13" r="4.2" fill="var(--lens,#4c1d95)"/><circle cx="12" cy="13" r="2.5" fill="currentColor" opacity=".92"/></symbol>
    <symbol id="rx-bolt" viewBox="0 0 24 24"><path d="M13.5 2 5 13.5h5.5L9.5 22 19 9.5h-5.8z" fill="currentColor"/></symbol>
    <symbol id="rx-zoomp" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="m15.5 15.5 5.5 5.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M10.5 7.8v5.4M7.8 10.5h5.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></symbol>
    <symbol id="rx-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="m15.5 15.5 5.5 5.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></symbol>
    <symbol id="rx-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.6" fill="currentColor"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
    <symbol id="rx-crop" viewBox="0 0 24 24"><path d="M6.5 2v14.5A1.5 1.5 0 0 0 8 18h14M2 6.5h14.5A1.5 1.5 0 0 1 18 8v14" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="rx-cal" viewBox="0 0 24 24"><rect x="3" y="4.5" width="18" height="17" rx="3" fill="currentColor"/><rect x="7" y="2" width="2.4" height="5" rx="1.2" fill="currentColor" stroke="#fff" stroke-width=".8"/><rect x="14.6" y="2" width="2.4" height="5" rx="1.2" fill="currentColor" stroke="#fff" stroke-width=".8"/><g fill="#fff"><rect x="6" y="10.5" width="3" height="2.6" rx=".6"/><rect x="10.5" y="10.5" width="3" height="2.6" rx=".6"/><rect x="15" y="10.5" width="3" height="2.6" rx=".6"/><rect x="6" y="15" width="3" height="2.6" rx=".6"/><rect x="10.5" y="15" width="3" height="2.6" rx=".6"/><rect x="15" y="15" width="3" height="2.6" rx=".6"/></g></symbol>
    <symbol id="rx-clip" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="18" rx="3" fill="currentColor"/><rect x="8.5" y="2" width="7" height="4" rx="1.6" fill="currentColor" stroke="#fff" stroke-width="1"/><circle cx="12" cy="11.5" r="2.6" fill="#fff"/><path d="M7.5 19c.4-3 2.2-4.2 4.5-4.2s4.1 1.2 4.5 4.2z" fill="#fff"/></symbol>
    <symbol id="rx-note" viewBox="0 0 26 24"><rect x="2" y="4.5" width="14" height="17.5" rx="2.6" fill="currentColor"/><path d="M6 2.5v3.5M9 2.5v3.5M12 2.5v3.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M5.5 10h7M5.5 14h5M5.5 18h3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="m15.5 15.5 5.4-8.4 2.3 1.5-5.4 8.4-3.1 1z" fill="currentColor" stroke="#fff" stroke-width=".8"/></symbol>
    <symbol id="rx-check" viewBox="0 0 24 24"><path d="m5 12.5 4.6 4.6L19 7.5" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="rx-plus" viewBox="0 0 24 24"><path d="M12 4.5v15M4.5 12h15" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></symbol>
    <symbol id="rx-trash" viewBox="0 0 24 24"><path d="M4 7h16M9.5 7V4.5h5V7M6 7l1 13h10l1-13M10 11v6M14 11v6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="rx-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="currentColor"/><circle cx="12" cy="7" r="1.7" fill="#fff"/><path d="M12 10.5v7" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></symbol>
    <symbol id="rx-chev" viewBox="0 0 24 24"><path d="m5 9 7 7 7-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="rx-globe" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19M4 7h16M4 17h16"/></g></symbol>
    <symbol id="rx-print" viewBox="0 0 24 24"><path d="M7 8V3.5h10V8" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><rect x="2.5" y="8" width="19" height="9" rx="2.4" fill="currentColor"/><rect x="7" y="13.5" width="10" height="7" rx="1" fill="#fff" stroke="currentColor" stroke-width="1.8"/></symbol>
    <symbol id="rx-save" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h10.5L21 7.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" fill="currentColor"/><rect x="7" y="3" width="8" height="5.5" rx=".8" fill="#fff" opacity=".95"/><rect x="7.5" y="13" width="9" height="8" rx="1" fill="#fff" opacity=".95"/></symbol>
    <symbol id="rx-share" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" fill="currentColor"/><circle cx="6" cy="12" r="3" fill="currentColor"/><circle cx="18" cy="19" r="3" fill="currentColor"/><path d="m8.6 10.5 6.8-4M8.6 13.5l6.8 4" stroke="currentColor" stroke-width="2"/></symbol>
    <symbol id="rx-pen" viewBox="0 0 24 24"><path d="m4 20 1-4.5L16.5 4a2 2 0 0 1 2.8 0l.7.7a2 2 0 0 1 0 2.8L8.5 19z" fill="currentColor"/></symbol>
  </defs></svg>

  <div class="rxpage">
    <div class="rxphead">
      <button type="button" class="rxpdots" onclick="rxSoon('مینو')" aria-label="مینو"><svg class="i"><use href="#rx-dots"/></svg></button>
      <div class="rxptitle">
        <h2 id="rxFormTitle">ڈاکٹر کا نسخہ</h2>
        <svg class="st" viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="#22d3ee" stroke-width="5" stroke-linecap="round"><path d="M14 8v18a15 15 0 0 0 30 0V8"/><path d="M29 41v6a11 11 0 0 0 22 0v-4"/></g><circle cx="14" cy="7" r="3.5" fill="#22d3ee"/><circle cx="44" cy="7" r="3.5" fill="#22d3ee"/><circle cx="51" cy="37" r="7" fill="#7dd3fc" stroke="#22d3ee" stroke-width="3"/></svg>
        <div id="rxFormMode" hidden></div>
      </div>
      <button type="button" class="rxpback" onclick="closeBox('rxFormBox')" aria-label="واپس"><svg class="i"><use href="#rx-back"/></svg></button>
    </div>

    <div class="rxpbody" id="rxFormBody">
      <!-- ۱) نسخے کی تصویر -->
      <section class="rxscan">
        <button type="button" class="rxcambig" onclick="rxCam(rxPhotoPick,'rxPhCam')"><svg class="i"><use href="#rx-cam"/></svg><span>تصویر لیں</span></button>
        <div class="rxscmid">
          <b>نسخے کی تصویر لیں</b>
          <div class="sb">کیمرے سے پورا نسخہ اسکین کریں</div>
          <div class="rxtools">
            <button type="button" class="rxtool" onclick="rxCropPhoto()"><svg class="i"><use href="#rx-crop"/></svg><span>کراپ</span></button>
            <button type="button" class="rxtool" onclick="rxZoomView()"><svg class="i"><use href="#rx-search"/></svg><span>زوم</span></button>
            <button type="button" class="rxtool sun" onclick="rxSoon('روشنی (لائٹ)')"><svg class="i"><use href="#rx-sun"/></svg><span>روشنی<br>(لائٹ)</span></button>
          </div>
        </div>
        <div class="rxvf">
          <div class="vfimg" id="rxPhBox" onclick="rxThumbTap()"></div>
          <i class="vb tl"></i><i class="vb tr"></i><i class="vb bl"></i><i class="vb br"></i>
          <button type="button" class="vfflash" onclick="rxSoon('فلیش')" aria-label="فلیش"><svg class="i"><use href="#rx-bolt"/></svg></button>
          <button type="button" class="vfzoom" onclick="rxZoomView()" aria-label="زوم"><svg class="i"><use href="#rx-zoomp"/></svg></button>
          <button type="button" class="vfdel" id="rxPhDel" onclick="rxPhotoRemove()" aria-label="تصویر ہٹائیں" hidden>×</button>
          <button type="button" class="vfpill" onclick="$('rxPhGal').click()"><span>تصویر لیں</span><svg class="i"><use href="#rx-cam"/></svg></button>
        </div>
        <input type="file" id="rxPhCam" accept="image/*" capture="environment" style="display:none" onchange="rxPhotoPick(this)">
        <input type="file" id="rxPhGal" accept="image/*" style="display:none" onchange="rxPhotoPick(this)">
      </section>

      <!-- ۲) تاریخ، ڈاکٹر، مریض -->
      <section class="rxinfo">
        <div class="rxcols">
          <div class="rxcol dt">
            <div class="rxch"><span>تاریخ:</span><svg class="i"><use href="#rx-cal"/></svg></div>
            <div class="rxpill"><svg class="i"><use href="#rx-cal"/></svg><input id="rDate" type="date"></div>
          </div>
          <div class="rxcol dr">
            <div class="rxch"><span>ڈاکٹر کا نام:</span><svg class="i"><use href="#rx-clip"/></svg></div>
            <div class="rxpill"><input id="rDoctor" dir="auto" list="doctorList" placeholder="ڈاکٹر احمد" onchange="rxDoctorChanged()"><datalist id="doctorList"></datalist></div>
          </div>
          <div class="rxcol pt">
            <div class="cm">
              <div class="rxch"><span>مریض کا نام:</span></div>
              <div class="rxpill"><input id="rWho" dir="auto" list="whoList" placeholder="مثلاً عبدالحفیظ" onchange="rxWhoChanged()"></div>
            </div>
            <div class="rxavatar">
              <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="50" fill="#dbe9ff"/><path d="M10 100c2-24 17-32 40-32s38 8 40 32z" fill="#2f7cf6"/><rect x="41" y="56" width="18" height="18" rx="6" fill="#e9a97a"/><ellipse cx="31" cy="45" rx="3.5" ry="5" fill="#eaa77a"/><ellipse cx="69" cy="45" rx="3.5" ry="5" fill="#eaa77a"/><ellipse cx="50" cy="43" rx="19" ry="22" fill="#f4bf94"/><path d="M30 42c-3-19 9-28 21-26 13 0 21 9 19 26-3-8-8-12-14-12-8 3-18 1-26 12z" fill="#1f1b2e"/><circle cx="43" cy="45" r="2" fill="#2a2a2a"/><circle cx="57" cy="45" r="2" fill="#2a2a2a"/><path d="M44 54c4 3 8 3 12 0" stroke="#a5532f" stroke-width="2" fill="none" stroke-linecap="round"/></svg>
              <button type="button" class="pen" onclick="$('rWho').focus()" aria-label="نام لکھیں"><svg class="i"><use href="#rx-pen"/></svg></button>
            </div>
          </div>
        </div>
      </section>

      <!-- ۳) آن لائن چیک -->
      <section class="rxweb">
        <div class="b"><button type="button" class="rxwebbtn" onclick="rxOnlineCheck()"><svg class="i"><use href="#rx-globe"/></svg><span>چیک کریں</span></button></div>
        <div class="a">
          <div class="tx"><b>آن لائن چیک کریں</b><div class="sb">اس دوائی کے بارے میں معلومات حاصل کریں</div></div>
          <svg viewBox="0 0 138 104" aria-hidden="true"><g fill="none" stroke="#2f6df0" stroke-width="5"><circle cx="58" cy="50" r="38"/><ellipse cx="58" cy="50" rx="15" ry="38"/><path d="M20 50h76M26 30h64M26 70h64"/></g><circle cx="98" cy="68" r="19" fill="#eaf1ff" fill-opacity=".85" stroke="#1d4ed8" stroke-width="6"/><path d="m112 82 18 18" stroke="#1d4ed8" stroke-width="9" stroke-linecap="round"/></svg>
        </div>
      </section>

      <!-- ۴) دوائیں -->
      <section class="rxmeds">
        <div class="rxmh">
          <button type="button" class="rxaddbtn" onclick="rxScanMed()"><svg class="i"><use href="#rx-plus"/></svg><span>نئی دوا شامل کریں</span></button>
          <div class="tt"><span>دوائیں (مریض کے نسخے کے مطابق)</span><span class="ck2"><svg class="i"><use href="#rx-check"/></svg></span></div>
        </div>
        <div id="rxScan" class="rxscanst" hidden></div>
        <div id="rMeds"></div>
        <div class="rxlistbtns"><button type="button" class="rxpickbtn" onclick="rxAddRow()">✏️ ہاتھ سے لکھیں</button><button type="button" class="rxpickbtn" onclick="rxTogglePick()">📂 شیلف سے چنیں</button></div>
        <div id="rPick" class="rpick" hidden>
          <input id="rPickQ" dir="auto" placeholder="🔍 دوائی تلاش کریں…" oninput="rxRenderPick()">
          <div id="rPickList"></div>
        </div>
        <datalist id="rxMedNames"></datalist>
      </section>

      <!-- ۵) نوٹ -->
      <section class="rxnote">
        <div class="rxnh"><span>نسخے سے متعلق نوٹ (اختیاری)</span><svg class="i"><use href="#rx-note"/></svg></div>
        <textarea id="rNote" dir="auto" placeholder="مثلاً بخار اور گلا خراب"></textarea>
        <div class="rxdays">
          <span class="dl">کتنے دن کی دوائی</span>
          <input id="rDays" class="num" type="number" inputmode="numeric" min="1" max="365" placeholder="7">
          <div class="dc">
            <button type="button" onclick="$('rDays').value=3">3</button><button type="button" onclick="$('rDays').value=5">5</button><button type="button" onclick="$('rDays').value=7">7</button><button type="button" onclick="$('rDays').value=10">10</button><button type="button" onclick="$('rDays').value=15">15</button><button type="button" onclick="$('rDays').value=30">30</button>
          </div>
        </div>
      </section>
    </div>

    <div class="rxpbar">
      <button type="button" class="rxbtn share" onclick="rxFormShare()"><span>شیئر کریں</span><svg class="i"><use href="#rx-share"/></svg></button>
      <button type="button" class="rxbtn save" onclick="saveRx()"><span>نسخہ محفوظ کریں</span><svg class="i"><use href="#rx-save"/></svg></button>
      <button type="button" class="rxbtn print" onclick="rxFormPrint()"><span>نسخہ پرنٹ کریں</span><svg class="i"><use href="#rx-print"/></svg></button>
    </div>
    <div class="rxchk" id="rxChk" hidden onclick="if(event.target===this)rxChkClose()">
      <div class="rxchkbox">
        <div class="rxchkh"><button type="button" class="rxchkx" onclick="rxChkClose()" aria-label="بند">×</button><b>🌐 آن لائن چیک</b></div>
        <div class="rxchkchips" id="rxChkChips"></div>
        <div class="rxchkres" id="rxChkRes"></div>
      </div>
    </div>
  </div>
</div>
</div>`);

  const RX_PH = '<svg viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice"><rect width="200" height="140" fill="#9aa7b8"/><rect width="200" height="140" fill="#b9c4d2" opacity=".6"/><g transform="rotate(-8 100 70)"><rect x="42" y="-5" width="128" height="160" rx="4" fill="#fbfcff" stroke="#d7dde8"/><path d="M52 26h108M52 40h108M52 54h108M52 68h108M52 82h108" stroke="#e4e9f2"/><text x="60" y="40" font-family="Georgia,serif" font-size="26" fill="#333">R<tspan font-size="16" dy="5">x</tspan></text><g fill="none" stroke="#2748b8" stroke-width="1.6" stroke-linecap="round"><path d="M62 58c8-6 14 4 22-2s12 2 20-2"/><path d="M62 74c10-6 14 4 24-1s14 3 26-2"/><path d="M62 90c8-5 16 3 22-1s14 3 22 0"/></g></g></svg>';
  const RX_PACK = '<svg viewBox="0 0 120 80" aria-hidden="true"><path d="M8 20 62 10l10 44-54 10z" fill="#eef4ff" stroke="#b6c9ea" stroke-width="2"/><path d="M8 20 62 10l2 9L10 30z" fill="#4f86e8"/><path d="M20 40l30-5M22 48l22-4" stroke="#9fb4d8" stroke-width="3" stroke-linecap="round"/><ellipse cx="86" cy="62" rx="22" ry="9" fill="#fff" stroke="#c9d3e2" stroke-width="2"/><ellipse cx="98" cy="48" rx="14" ry="6" fill="#fff" stroke="#c9d3e2" stroke-width="2"/><rect x="74" y="38" width="22" height="10" rx="5" fill="#ef4444" transform="rotate(-20 85 43)"/></svg>';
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
        const hay = [r.who, r.doctor, r.doctor ? 'ڈاکٹر' : '', r.clinic, r.note, fmtDate(r.date), ...rxMeds(r).map(m => `${m.name}|${m.company}|${m.uses}|${m.potency || ''}|${m.form || ''}|${m.note || ''}`)].map(norm).join('|');
        return words.every(w => hay.includes(w));
      });
    }
    return list.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (b.created || 0) - (a.created || 0));
  }

  window.rxJoin = function (list, cards) {
    const g = !!window.rxGroup;
    let h = `<div class="grpbar"><button class="${g ? 'on' : ''}" onclick="window.rxGroup=!window.rxGroup;renderRx()">Group by date</button></div>`;
    if (!g) return h + cards.join('');
    let last = null;
    list.forEach((r, i) => { const d = r.date || ''; if (d !== last) { h += `<div class="dhead">📅 ${d ? fmtDate(d) : 'No date'}</div>`; last = d; } h += cards[i]; });
    return h;
  };
  window.rxMedsOf = r => rxMeds(r);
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
    const _cards = list.map(r => {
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
    });
    box.innerHTML = window.rxJoin(list, _cards);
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
    if (doctor) { $('rDoctor').value = doctor; }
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
      ${r.note ? `<div class="note" dir="auto">📝 ${esc(r.note)}</div>` : ''}
      ${r.photo ? `<div class="rxpic" data-photo="${esc(r.photo)}" onclick="rxPicOpen(this)">⏳</div>` : ''}`;
    const rxpic = $('rxHead').querySelector('.rxpic');
    if (rxpic) Photos.url(rxpic.dataset.photo).then(u => { rxpic.innerHTML = u ? `<img src="${u}" alt="">` : '☁️'; }).catch(() => {});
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
    const W = 1080, PAD = 40, HEAD = 330, ROW = 640, FOOT = 170;
    const c = document.createElement('canvas');
    c.width = W; c.height = HEAD + ms.length * ROW + FOOT;
    const g = c.getContext('2d');
    const U = 'Noori, "Jameel Noori Nastaleeq", serif', E = 'system-ui, Roboto, Arial, sans-serif';
    const uf = (px, b) => `${b ? 'bold ' : ''}${px}px ${U}`, ef = (px, b) => `${b ? 'bold ' : ''}${px}px ${E}`;
    // پس منظر
    let bg = g.createLinearGradient(0, 0, W, c.height);
    bg.addColorStop(0, '#e6f4f2'); bg.addColorStop(1, '#f4f7fa');
    g.fillStyle = bg; g.fillRect(0, 0, W, c.height);
    // سر
    let hg = g.createLinearGradient(0, 0, W, HEAD);
    hg.addColorStop(0, '#0f766e'); hg.addColorStop(1, '#0d9488');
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
    // دوائیاں — بڑی صاف تصویر (پوری ڈبے کی، کٹے بغیر) اور بڑا نام، تاکہ میڈیکل سٹور والا آرام سے پہچان لے
    // لکھائی کو چوڑائی میں سمیٹ کر کئی سطروں میں لکھنے والا مددگار
    const wrapLines = (txt, max, maxLines) => {
      const words = String(txt || '').split(/\s+/).filter(Boolean), out = []; let cur = '';
      for (const w of words) {
        const t = cur ? cur + ' ' + w : w;
        if (g.measureText(t).width <= max || !cur) cur = t; else { out.push(cur); cur = w; }
      }
      if (cur) out.push(cur);
      if (out.length > maxLines) { out.length = maxLines; out[maxLines - 1] = fit(g, out[maxLines - 1] + ' …', max); }
      return out.map(x => fit(g, x, max));
    };
    let y = HEAD;
    for (const m of ms) {
      g.save();
      g.shadowColor = 'rgba(15,70,64,.2)'; g.shadowBlur = 22; g.shadowOffsetY = 8;
      g.fillStyle = '#fff'; rr(g, PAD, y + 8, W - 2 * PAD, ROW - 26, 36); g.fill();
      g.restore();
      g.fillStyle = '#0f766e'; rr(g, W - PAD - 14, y + 8, 14, ROW - 26, [0, 36, 36, 0]); g.fill();
      // بڑی تصویر (بائیں طرف) — سفید خانہ، پوری تصویر نظر آئے
      const ps = ROW - 26 - 48, px = PAD + 24, py = y + 8 + 24;
      g.fillStyle = '#f1f5f9'; rr(g, px, py, ps, ps, 26); g.fill();
      let img = null;
      if (m.photo) { try { const u = await Photos.url(m.photo); if (u) img = await loadImg(u); } catch (e) {} }
      g.textAlign = 'center';
      if (img) {
        g.save(); rr(g, px, py, ps, ps, 26); g.clip();
        g.fillStyle = '#fff'; g.fillRect(px, py, ps, ps);
        g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
        const k = Math.min(ps / img.width, ps / img.height), iw = img.width * k, ih = img.height * k;
        g.drawImage(img, px + (ps - iw) / 2, py + (ps - ih) / 2, iw, ih); g.restore();
        g.strokeStyle = '#cfe5e1'; g.lineWidth = 3; rr(g, px, py, ps, ps, 26); g.stroke();
      } else { g.fillStyle = '#94a3b8'; g.font = '150px sans-serif'; g.fillText('💊', px + ps / 2, py + ps / 2); }
      // لکھائی (دائیں طرف) — نام بہت بڑا
      const tx = W - PAD - 40, tw = tx - (px + ps + 28);
      g.textAlign = 'right'; g.direction = 'rtl';
      const lat = isLatin(m.name);
      g.fillStyle = '#0f766e'; g.font = lat ? ef(66, true) : uf(72, true);
      g.direction = lat ? 'ltr' : 'rtl'; g.textAlign = lat ? 'left' : 'right';
      const nx = lat ? tx - tw : tx;
      let ly = py + 54;
      for (const ln of wrapLines(m.name, tw, 2)) { g.fillText(ln, nx, ly); ly += lat ? 78 : 88; }
      g.direction = 'rtl'; g.textAlign = 'right';
      if (m.potency || m.form) {
        g.fillStyle = '#b45309'; g.font = ef(54, true);
        let fx = tx;
        if (m.potency) { g.direction = 'ltr'; g.textAlign = 'right'; const pt = fit(g, m.potency, tw * 0.7); g.fillText(pt, fx, ly); fx -= g.measureText(pt).width + 28; }
        if (m.form) { g.direction = 'rtl'; g.textAlign = 'right'; g.font = uf(50, true); g.fillText((m.potency ? '•  ' : '') + m.form, fx, ly); }
        ly += 74; g.direction = 'rtl'; g.textAlign = 'right';
      }
      if (m.company) {
        g.fillStyle = '#334155'; g.font = isLatin(m.company) ? ef(46, true) : uf(46, true);
        g.fillText(fit(g, '🏭 ' + m.company, tw), tx, ly); ly += 64;
      }
      g.textAlign = 'right'; g.direction = 'rtl';
      if (m.uses) { g.fillStyle = '#0f172a'; g.font = uf(40); for (const ln of wrapLines('علامات: ' + m.uses, tw, 2)) { g.fillText(ln, tx, ly); ly += 56; } }
      if (m.note) { g.fillStyle = '#4b5d7a'; g.font = uf(38); for (const ln of wrapLines('💊 ' + m.note, tw, 2)) { g.fillText(ln, tx, ly); ly += 52; } }
      if (m.price !== '' && m.price != null) {
        g.font = ef(40, true); const pt = fmtPrice(m.price), pw = g.measureText(pt).width + 40;
        const bx = px + ps + 28, by = y + ROW - 26 - 24 - 62;
        g.fillStyle = '#d9f3ef'; rr(g, bx, by, pw, 62, 31); g.fill();
        g.fillStyle = '#0f766e'; g.textAlign = 'center'; g.direction = 'ltr'; g.fillText(pt, bx + pw / 2, by + 33);
        g.direction = 'rtl'; g.textAlign = 'right';
      }
      y += ROW;
    }
    // پاؤں
    const tot = rxTotal(ms);
    g.fillStyle = '#0f766e'; g.textAlign = 'right'; g.font = uf(46, true);
    if (tot) g.fillText(`💰 کل قیمت: ${fmtPrice(tot)}`, W - PAD, y + 50);
    g.fillStyle = '#0f766e'; g.textAlign = 'left'; g.font = `44px NooriKasheeda, ${U}`;
    g.fillText('💊 میڈیسن شیلف', PAD, y + 120);
    const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', .95));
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

  // ---------- نسخہ بنانا / بدلنا (پورا صفحہ) ----------
  // ہر دوائی صفحے پر ہی لکھی جاتی ہے (نام، کمپنی، پوٹینسی، علامات)؛ محفوظ کرتے ہی وہ شیلف میں شامل ہو کر سرچ بار میں ملتی ہے۔
  let formRxId = null, formRows = [], rxPh = { id: null, blob: null, removed: false }, rxPhUrl = null, rxSaving = false;
  const blankRow = () => ({ mid: null, name: '', company: '', potency: '', form: '', uses: '', note: '', photo: '', open: false });
  const rowFromMed = (m, open) => ({ mid: m.id, name: m.name || '', company: m.company || '', potency: m.potency || '', form: m.form || '', uses: m.uses || '', note: m.note || '', photo: m.photo || '', open: !!open });
  const rowHas = r => !!(r.name.trim() || r.company.trim() || r.potency.trim() || r.uses.trim() || r.note.trim());

  window.openRxForm = function (id) {
    formRxId = id || null;
    const r = rxs.find(x => x.id === id) || { who: curCat && curCat !== '-' ? curCat : '', date: today() };
    $('rxFormMode').textContent = id ? 'نسخہ تبدیل کریں' : 'نیا نسخہ';
    $('rWho').value = r.who || ''; $('rDoctor').value = r.doctor || ''; $('rDate').value = r.date || ''; $('rNote').value = r.note || ''; $('rDays').value = r.days || '';
    formRows = (r.meds || []).map(medById).filter(Boolean).map(m => rowFromMed(m, false));
    if (!formRows.length) formRows.push(blankRow());
    rxPh = { id: r.photo || null, blob: null, removed: false };
    rxScanTok++; $('rxScan').hidden = true;
    $('doctorList').innerHTML = [...new Set(rxs.map(x => x.doctor).filter(Boolean))].map(d => `<option value="${esc(d)}">`).join('');
    $('whoList').innerHTML = [...new Set([...meds, ...rxs].map(m => m.who).filter(Boolean))].map(n => `<option value="${esc(n)}">`).join('');
    const names = new Set(meds.map(m => m.name).filter(Boolean));
    if (window.MedDB) MedDB.all.forEach(e => { if (e.brand) names.add(e.brand); });
    $('rxMedNames').innerHTML = [...names].map(n => `<option value="${esc(n)}">`).join('');
    $('rPick').hidden = true; $('rPickQ').value = '';
    renderFormMeds(); showRxPhoto();
    closeBox('rxBox');
    openBox('rxFormBox');
    $('rxFormBody').scrollTop = 0;
  };

  function renderFormMeds() {
    const box = $('rMeds');
    box.innerHTML = formRows.length ? formRows.map((r, i) => `
      <div class="rmrow ${r.open ? 'open' : ''}" data-i="${i}">
        <div class="rmmain">
          <button type="button" class="rmchev" onclick="rxRowToggle(${i})" aria-label="تفصیل"><svg class="i"><use href="#rx-chev"/></svg></button>
          <button type="button" class="rminfo" onclick="rxRowToggle(${i})"><svg class="i"><use href="#rx-info"/></svg><span>معلومات</span></button>
          <label class="rmc pot"><span>پوٹینسی:</span><input data-k="potency" dir="ltr" value="${esc(r.potency)}" placeholder="500mg" oninput="rxRowSet(${i},'potency',this.value)"></label>
          <label class="rmc com"><span>کمپنی:</span><input data-k="company" dir="auto" value="${esc(r.company)}" oninput="rxRowSet(${i},'company',this.value)"></label>
          <label class="rmc nam"><span>نام:</span><input data-k="name" dir="auto" list="rxMedNames" value="${esc(r.name)}" placeholder="Panadol" oninput="rxRowSet(${i},'name',this.value)" onchange="rxRowName(${i})"></label>
          <div class="rmph ${r.photo ? 'has' : ''}" data-photo="${esc(r.photo || '')}">${r.blob ? `<img src="${(r.burl = r.burl || URL.createObjectURL(r.blob))}" alt="">` : RX_PACK}</div>
          <button type="button" class="rmdel" onclick="rxRowDel(${i})" aria-label="نسخے سے ہٹائیں"><svg class="i"><use href="#rx-trash"/></svg></button>
        </div>
        <div class="rmmore" ${r.open ? '' : 'hidden'}>
          <div class="ln"><span>علامات:</span><textarea data-k="uses" rows="2" dir="auto" placeholder="مثلاً بخار، سر درد" oninput="rxRowSet(${i},'uses',this.value)">${esc(r.uses)}</textarea></div>
          <div class="ln"><span>قسم:</span><select data-k="form" onchange="rxRowSet(${i},'form',this.value)">${['', 'گولی', 'کیپسول', 'سیرپ', 'قطرے', 'انجکشن', 'کریم / مرہم', 'ساشے', 'انہیلر', 'دیگر'].map(o => `<option value="${o}" ${o === r.form ? 'selected' : ''}>${o || '—'}</option>`).join('')}</select></div>
          <div class="ln"><span>طریقۂ استعمال:</span><input data-k="note" dir="auto" value="${esc(r.note)}" placeholder="دن میں دو بار" oninput="rxRowSet(${i},'note',this.value)"></div>
        </div>
      </div>`).join('')
      : '<div class="hint">ابھی کوئی دوائی نہیں — نیچے سے شامل کریں</div>';
    if (!$('rPick').hidden) rxRenderPick();
    for (const el of box.querySelectorAll('.rmph.has')) {
      Photos.url(el.dataset.photo).then(u => { if (u) el.innerHTML = `<img src="${u}" alt="">`; }).catch(() => {});
    }
  }
  const rowEl = i => document.querySelector(`#rMeds .rmrow[data-i="${i}"]`);
  window.rxRowSet = (i, k, v) => { if (formRows[i]) formRows[i][k] = v; };
  window.rxRowToggle = i => {
    const r = formRows[i], el = rowEl(i); if (!r || !el) return;
    r.open = !r.open; el.querySelector('.rmmore').hidden = !r.open; el.classList.toggle('open', r.open);
  };
  window.rxRowDel = i => {
    const r = formRows[i]; if (!r) return;
    formRows.splice(i, 1); renderFormMeds();
    if (r.mid) toast('دوائی اس نسخے سے ہٹ گئی (شیلف میں موجود رہے گی)');
  };
  window.rxAddRow = () => {
    formRows.push(blankRow()); renderFormMeds();
    const el = document.querySelector('#rMeds .rmrow:last-child [data-k="name"]');
    if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.focus(); }
  };
  // نام لکھتے ہی (شیلف یا اسکینر کی فہرست میں ملے تو) خالی خانے خود بھر جائیں
  window.rxRowName = i => {
    const r = formRows[i], el = rowEl(i); if (!r || !el) return;
    const n = norm(r.name); if (!n) return;
    const m = meds.find(x => norm(x.name) === n);
    const d = !m && window.MedDB ? MedDB.all.find(e => norm(e.brand) === n) : null;
    const src = m ? { company: m.company, potency: m.potency, form: m.form, uses: m.uses, note: m.note }
      : d ? { company: d.company, potency: '', form: d.form, uses: d.uses, note: '' } : null;
    if (!src) return;
    let changed = false;
    ['company', 'potency', 'form', 'uses', 'note'].forEach(k => {
      if (r[k] || !src[k]) return;
      const inp = el.querySelector(`[data-k="${k}"]`); if (!inp) return;
      if (k === 'form' && ![...inp.options].some(o => o.value === src[k])) return;
      r[k] = src[k]; inp.value = src[k]; changed = true;
    });
    if (changed) {
      
      toast('دوائی کی معلومات خود بھر دی گئیں');
    }
  };

  // ---------- MS#025: نسخے کی تصویر سے دوائیں خود پڑھنا (OCR) ----------
  // چھپی ہوئی لکھائی / Tab. Cap. Syp. والی لائنیں اور شیلف کی جانی پہچانی دوائیں پہچانتا ہے؛ ہاتھ کی لکھائی کمزور پڑھتا ہے
  let rxScanTok = 0;
  const lev = (a, b) => {
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
  };
  function rxKnownNames() {
    const m = new Map();
    meds.forEach(x => { if (x.name && /[a-z]/i.test(x.name)) m.set(norm(x.name), x.name); });
    if (window.MedDB) MedDB.all.forEach(e => { if (e.brand) m.set(norm(e.brand), e.brand); });
    return m;
  }
  function rxExtract(data) {
    const known = rxKnownNames(), out = [], seen = new Set();
    const add = (name, potency, form) => {
      name = tidy(String(name).trim()); const k = norm(name);
      if (name.length < 3 || seen.has(k)) return; seen.add(k);
      out.push({ name, potency: potency || '', form: form || '' });
    };
    const lines = String(data.text || '').split('\n').map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
    for (const line of lines) {
      const pot = (potencies(line) || [])[0] || '';
      const fm = FORMS.find(f => f[0].test(line)); const form = fm ? fm[1] : '';
      let hit = null;
      for (const w of line.split(/[^A-Za-z0-9\-]+/)) {
        if (w.length < 4) continue;
        const nw = norm(w);
        if (known.has(nw)) { hit = known.get(nw); break; }
        if (w.length >= 6) for (const [k, v] of known) if (Math.abs(k.length - nw.length) <= 1 && lev(k, nw) <= 1) { hit = v; break; }
        if (hit) break;
      }
      if (hit) { add(hit, pot, form); continue; }
      const m = line.match(/^[\W\d]*(?:tab|tabs|tablet|cap|caps|capsule|syp|syrup|susp|inj|injection|drops?|cream|oint(?:ment)?|gel|sach(?:et)?)\.?\s+([A-Za-z][A-Za-z0-9\-]{2,}(?:\s+[A-Za-z][A-Za-z0-9\-]{2,})?)/i);
      if (m) add(m[1], pot, form);
    }
    return out.slice(0, 10);
  }
  async function rxScanPhoto(blob) {
    const tok = ++rxScanTok, box = $('rxScan');
    const say = (cls, txt) => { if (tok !== rxScanTok) return; box.hidden = false; box.className = 'rxscanst ' + cls; box.textContent = txt; };
    say('busy', '🔍 نسخے کی تصویر سے دوائیں پڑھ رہا ہوں… (انٹرنیٹ چاہیے، پہلی بار کچھ دیر لگے گی)');
    try {
      await loadOCR();
      const url = await shrink(blob);
      const r = await Tesseract.recognize(url, 'eng', { logger: m => { if (m.status === 'recognizing text') say('busy', `🔍 دوائیں پڑھ رہا ہوں… ${Math.round(m.progress * 100)}٪`); } });
      if (tok !== rxScanTok) return;
      const found = rxExtract(r.data).filter(f => !formRows.some(x => norm(x.name) === norm(f.name)));
      if (!found.length) { say('', 'تصویر سے کوئی دوا نہیں پہچانی — ہاتھ کی لکھائی پڑھنا مشکل ہوتا ہے، دوائیں خود لکھ لیں۔'); return; }
      if (formRows.length === 1 && !rowHas(formRows[0]) && !formRows[0].mid) formRows = [];
      const start = formRows.length;
      found.forEach(f => { const row = blankRow(); row.name = f.name; row.potency = f.potency; row.form = f.form; row.open = false; formRows.push(row); });
      renderFormMeds();
      found.forEach((_, j) => rxRowName(start + j));
      say('ok', `✔ تصویر سے ${found.length} دوائیں پڑھ کر نیچے لگا دی ہیں — غلط ہوں تو درست کر لیں یا لال بٹن سے ہٹا دیں، پھر محفوظ کریں۔`);
    } catch (e) {
      say('', 'تصویر پڑھی نہیں جا سکی — انٹرنیٹ چیک کریں یا دوائیں خود لکھیں۔');
    }
  }

  // ---------- MS#025: آن لائن چیک (امریکی FDA کی کھلی ڈرگ لیبل ڈیٹا بیس + گوگل / Drugs.com کے لنک) ----------
  let chkRow = -1, chkTok = 0;
  const chkCut = (t, n) => { t = Array.isArray(t) ? t.join(' ') : String(t || ''); t = t.replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n).replace(/\s\S*$/, '') + '…' : t; };
  async function fdaLookup(name) {
    const tries = [name, name.split(/\s+/)[0]].filter((v, i, a) => v && a.indexOf(v) === i);
    for (const n of tries) {
      const q = encodeURIComponent('"' + n + '"');
      const url = `https://api.fda.gov/drug/label.json?search=openfda.generic_name:${q}+OR+openfda.brand_name:${q}+OR+openfda.substance_name:${q}&limit=1`;
      try {
        const res = await fetch(url);
        if (!res.ok) continue;
        const j = await res.json();
        if (j.results && j.results[0]) return j.results[0];
      } catch (e) { if (!navigator.onLine) throw e; }
    }
    return null;
  }
  window.rxOnlineCheck = () => {
    const rows = formRows.map((r, i) => ({ r, i })).filter(x => x.r.name.trim());
    if (!rows.length) { toast('پہلے کوئی دوائی لکھیں'); return; }
    $('rxChkChips').innerHTML = rows.map(x => `<button type="button" data-i="${x.i}" onclick="rxChkPick(${x.i})" dir="auto">${esc(x.r.name.trim())}</button>`).join('');
    $('rxChk').hidden = false;
    rxChkPick(rows[0].i);
  };
  window.rxChkClose = () => { chkTok++; $('rxChk').hidden = true; };
  window.rxChkPick = async i => {
    const r = formRows[i]; if (!r) return;
    chkRow = i; const tok = ++chkTok, name = r.name.trim(), res = $('rxChkRes');
    document.querySelectorAll('#rxChkChips button').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
    const links = `<div class="lk"><a href="https://www.google.com/search?q=${encodeURIComponent(name + ' medicine uses side effects')}" target="_blank" rel="noopener">🔎 گوگل پر دیکھیں</a><a href="https://www.drugs.com/search.php?searchterm=${encodeURIComponent(name)}" target="_blank" rel="noopener">💊 Drugs.com</a></div>`;
    res.innerHTML = '<div class="hint">🔍 معلومات ڈھونڈ رہا ہوں…</div>';
    let d = null, err = false;
    try { d = await fdaLookup(name); } catch (e) { err = true; }
    if (tok !== chkTok) return;
    if (err) { res.innerHTML = '<div class="wr">انٹرنیٹ نہیں ملا — انٹرنیٹ چلا کر دوبارہ کوشش کریں۔</div>' + links; return; }
    if (!d) { res.innerHTML = `<div class="wr">«${esc(name)}» کی معلومات FDA ڈیٹا بیس میں نہیں ملیں (پاکستانی برانڈز اکثر نہیں ہوتے)۔ نیچے کے لنک سے دیکھ لیں۔</div>` + links; return; }
    const o = d.openfda || {};
    const sec = (title, txt, n) => txt && String(txt).length ? `<h4>${title}</h4><p>${esc(chkCut(txt, n))}</p>` : '';
    const ind = chkCut(d.indications_and_usage, 600);
    res.innerHTML =
      `<p><b>${esc((o.brand_name || [name])[0])}</b>${o.generic_name ? ' — ' + esc(o.generic_name[0]) : ''}${o.manufacturer_name ? '<br>' + esc(o.manufacturer_name[0]) : ''}</p>` +
      sec('کس کے لیے (Uses)', d.indications_and_usage, 600) + sec('مقدار (Dosage)', d.dosage_and_administration, 500) +
      sec('احتیاط (Warnings)', d.boxed_warning || d.warnings || d.warnings_and_cautions, 500) + sec('مضر اثرات (Side effects)', d.adverse_reactions, 400) +
      `<div class="lk">${ind ? `<button type="button" onclick="rxChkApply()">⬇️ «کس کے لیے» نسخے کی دوا میں لگا دیں</button>` : ''}</div>` +
      `<div class="wr">یہ معلومات امریکی FDA کے لیبل سے انگریزی میں ہیں۔ دوا لینے سے پہلے ڈاکٹر یا فارماسسٹ سے تصدیق ضرور کریں۔</div>` + links;
    res._ind = ind;
  };
  window.rxChkApply = () => {
    const r = formRows[chkRow], ind = $('rxChkRes')._ind; if (!r || !ind) return;
    r.uses = chkCut(ind, 160); r.open = true; renderFormMeds(); rxChkClose(); toast('معلومات دوا میں لگا دی گئیں');
  };


  // ---------- نسخے کی تصویر ----------
  function packPhoto(file) {
    return new Promise((res, rej) => {
      const img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(img.src);
        c.toBlob(b => b ? res(b) : rej(), 'image/jpeg', 0.85);
      };
      img.onerror = rej;
      img.src = URL.createObjectURL(file);
    });
  }
  async function showRxPhoto() {
    if (rxPhUrl) { URL.revokeObjectURL(rxPhUrl); rxPhUrl = null; }
    let u = null;
    if (rxPh.blob) u = rxPhUrl = URL.createObjectURL(rxPh.blob);
    else if (rxPh.id && !rxPh.removed) u = await Photos.url(rxPh.id).catch(() => null);
    $('rxPhBox').innerHTML = u ? `<img src="${u}" alt="">` : RX_PH;
    $('rxPhDel').hidden = !u;
  }
  window.rxPhotoPick = async inp => {
    const f = inp.files && inp.files[0]; inp.value = '';
    if (!f) return;
    try { rxPh.blob = await packPhoto(f); rxPh.removed = false; showRxPhoto(); rxScanPhoto(rxPh.blob); }
    catch (e) { toast('تصویر نہیں کھل سکی'); }
  };
  window.rxPhotoRemove = () => { rxPh.blob = null; rxPh.removed = true; showRxPhoto(); };
  window.rxScanMed = () => { scanMode = 'rx'; loadOCR().catch(() => {}); rxCam(onScanImage, 'camFile'); };
  // اپنا خاموش کیمرہ: فون کے کیمرے والی 3-2-1 گنتی اور ٹک ٹک آواز نہیں؛ نہ چلے تو پرانا طریقہ (فون کا کیمرہ)
  window.rxCam = (cb, fallbackId) => {
    // ایپ کا اپنا خاموش کیمرہ نہ کھلے تو وجہ بتا کر فون کا کیمرہ کھلتا ہے (تاکہ کیمرہ ہر حال میں ملے)
    const fb = why => { toast('ایپ کا کیمرہ نہیں کھلا' + (why ? ' (' + why + ')' : '') + ' — فون کا کیمرہ کھول رہا ہوں'); setTimeout(() => { const el = $(fallbackId); if (el) el.click(); }, 900); };
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { fb('کیمرہ سپورٹ نہیں'); return; }
    const box = document.createElement('div'); box.className = 'rxcamov';
    box.innerHTML = '<video autoplay playsinline muted></video><button type="button" class="cx" aria-label="بند">×</button><button type="button" class="cs" aria-label="تصویر"></button>';
    document.body.appendChild(box);
    const v = box.querySelector('video'); v.muted = true;
    let stream = null;
    const close = () => { try { stream && stream.getTracks().forEach(t => t.stop()); } catch (e) {} box.remove(); };
    box.querySelector('.cx').onclick = close;
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } }, audio: false }).then(s => {
      stream = s; v.srcObject = s; v.play().catch(() => {});
      box.querySelector('.cs').onclick = () => {
        if (!v.videoWidth) return;
        const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
        c.getContext('2d').drawImage(v, 0, 0);
        c.toBlob(b => { close(); if (b) cb({ files: [new File([b], 'cam.jpg', { type: 'image/jpeg' })], value: '' }); }, 'image/jpeg', 0.92);
      };
    }).catch(e => { close(); fb(e && e.name); });
  };
  window.rxAddScanned = (r, blob) => {
    if (formRows.length === 1 && !rowHas(formRows[0]) && !formRows[0].mid) formRows = [];
    const row = blankRow(); row.name = r.name || ''; row.company = r.company || ''; row.potency = r.pot || ''; row.form = r.form || ''; row.uses = r.uses || '';
    if (blob) row.blob = blob;
    formRows.push(row); renderFormMeds();
    const el = document.querySelector('#rMeds .rmrow:last-child [data-k="name"]');
    if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); if (!row.name) el.focus(); }
    toast(row.name ? '✔ دوائی کی معلومات لگ گئیں — غلط ہو تو درست کر لیں' : 'لکھائی نہیں پڑھی گئی — دوائی کا نام خود لکھیں');
  };
  window.rxCropPhoto = async () => {
    let src = rxPh.blob;
    if (!src && rxPh.id && !rxPh.removed) { try { const u = await Photos.url(rxPh.id); src = await (await fetch(u)).blob(); } catch (e) {} }
    if (!src) { toast('Take the prescription photo first'); return; }
    const cb = await cropImage(src); if (!cb) return;
    rxPh.blob = cb; rxPh.removed = false; showRxPhoto();
  };
  window.rxSoon = what => toast(what + ' — یہ سہولت جلد شامل ہو گی');
  window.rxThumbTap = () => { const b = $('rxPhBox'); if (b.querySelector('img')) rxPicOpen(b); else rxCam(rxPhotoPick, 'rxPhCam'); };
  window.rxZoomView = () => { const b = $('rxPhBox'); if (b.querySelector('img')) rxPicOpen(b); else toast('پہلے نسخے کی تصویر لیں'); };
  window.rxPicOpen = el => {
    const im = el.querySelector('img'); if (!im) return;
    const box = document.createElement('div'); box.className = 'rxlight';
    box.innerHTML = `<img src="${im.src}" alt="">`;
    box.onclick = () => box.remove();
    document.body.appendChild(box);
  };

  // ---------- پہلے سے موجود دوائی چننا ----------
  window.rxTogglePick = () => { $('rPick').hidden = !$('rPick').hidden; if (!$('rPick').hidden) rxRenderPick(); };
  window.rxRenderPick = () => {
    const words = qWords($('rPickQ').value).map(norm).filter(Boolean);
    const who = $('rWho').value.trim();
    let list = meds.filter(m => !words.length || words.every(w => [m.name, m.company, m.uses, m.who].map(norm).join('|').includes(w)));
    list.sort((a, b) => ((b.who === who) - (a.who === who)) || a.name.localeCompare(b.name));
    $('rPickList').innerHTML = list.slice(0, 80).map(m => `
      <label class="pkrow"><span class="ck"><input type="checkbox" ${formRows.some(r => r.mid === m.id) ? 'checked' : ''} onchange="rxPickMed('${m.id}', this.checked)"><span></span></span>
      <span dir="auto"><b>${esc(m.name)}</b>${m.company ? ' — ' + esc(m.company) : ''}${m.who ? ' — 👤 ' + esc(m.who) : ''}</span></label>`).join('')
      || '<div class="hint">کوئی دوائی نہیں ملی</div>';
  };
  window.rxPickMed = (id, on) => {
    const m = medById(id); if (!m) return;
    if (on && !formRows.some(r => r.mid === id)) {
      // خالی پہلی لائن ہو تو اسی کی جگہ
      if (formRows.length === 1 && !rowHas(formRows[0]) && !formRows[0].mid) formRows = [];
      formRows.push(rowFromMed(m, false));
    }
    if (!on) formRows = formRows.filter(r => r.mid !== id);
    const keep = $('rPick').hidden; renderFormMeds(); $('rPick').hidden = keep;
  };

  // مریض کا نام چنیں تو پچھلے نسخے سے عمر / جنس خود آ جائے؛ ڈاکٹر چنیں تو اس کا کلینک
  window.rxWhoChanged = () => {};
  window.rxDoctorChanged = () => {};

  // ---------- محفوظ کرنا ----------
  // دوائیاں شیلف میں (نئی بنتی ہیں یا پرانی کی معلومات بدلتی ہیں)، پھر نسخہ؛ کامیاب ہو تو نسخے کا id، ورنہ null
  async function commitRx() {
    const who = $('rWho').value.trim(), date = $('rDate').value;
    const doctor = $('rDoctor').value.trim().replace(/^(ڈاکٹر\s+|dr\.\s*|dr\s+)/i, '');   // «ڈاکٹر» پہلے سے لکھا ہو تو دہرا نہ ہو
    const bad = formRows.findIndex(r => !r.name.trim() && (rowHas(r) || r.mid));
    if (bad >= 0) {
      toast('دوائی کا نام لکھیں');
      const el = document.querySelector(`#rMeds .rmrow[data-i="${bad}"] [data-k="name"]`);
      if (el) { el.scrollIntoView({ block: 'center', behavior: 'smooth' }); el.focus(); }
      return null;
    }
    const rows = formRows.filter(r => r.name.trim());
    if (!rows.length && !doctor && !who) { toast('نام، ڈاکٹر یا کوئی دوائی لکھیں'); return null; }
    const ids = [];
    for (const r of rows) {
      const f = { name: r.name.trim(), company: r.company.trim(), potency: r.potency.trim(), form: r.form, uses: r.uses.trim(), note: r.note.trim(), updated: Date.now() };
      const ex = r.mid ? meds.find(x => x.id === r.mid) : null;
      let mid;
      if (ex) { Object.assign(ex, f); mid = ex.id; }
      else { mid = newId(); meds.push({ id: mid, created: Date.now(), price: '', who, date, photo: '', ...f }); }
      if (r.blob) {
        const pid = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        try { await Photos.put(pid, r.blob); const mm = meds.find(x => x.id === mid); if (mm) { if (mm.photo) Photos.del(mm.photo); mm.photo = pid; } r.blob = null; } catch (e) {}
      }
      ids.push(mid);
    }
    let photo = formRxId ? ((rxs.find(x => x.id === formRxId) || {}).photo || '') : '';
    if (rxPh.blob) {
      const pid = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      try { await Photos.put(pid, rxPh.blob); if (photo) Photos.del(photo); photo = pid; }
      catch (e) { toast('تصویر محفوظ نہیں ہو سکی'); }
    } else if (rxPh.removed && photo) { Photos.del(photo); photo = ''; }
    const data = { who, doctor, date, note: $('rNote').value.trim(), days: Math.max(0, Math.min(365, parseInt($('rDays').value, 10) || 0)) || '', meds: ids, photo, updated: Date.now() };
    let id = formRxId;
    if (id) { const r = rxs.find(x => x.id === id); if (r) Object.assign(r, data); else id = null; }
    if (!id) { id = 'r' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); rxs.push({ id, created: Date.now(), ...data }); }
    persist();
    return id;
  }
  function afterSave(id) {
    closeBox('rxFormBox');
    if (curTab !== 'rx') setTab('rx'); else render();
    toast('نسخہ محفوظ ہو گیا ✔');
    openRx(id);
  }
  window.saveRx = async function () {
    if (rxSaving) return; rxSaving = true;
    try { const id = await commitRx(); if (id) afterSave(id); }
    finally { rxSaving = false; }
  };
  // محفوظ کر کے شیئر
  window.rxFormShare = async function () {
    if (rxSaving) return; rxSaving = true;
    try {
      const id = await commitRx(); if (!id) return;
      afterSave(id);
      const r = rxs.find(x => x.id === id);
      if (r && (r.meds || []).length) shareMeds(r.meds, r); else toast('شیئر کے لیے کوئی دوائی لکھیں');
    } finally { rxSaving = false; }
  };

  // ---------- خوراک (1+1+1) سے روزانہ تعداد اور کل تعداد ----------
  const fmtNum = n => (Math.round(n * 100) / 100).toString();
  function doseOf(txt) {
    let t = String(txt || '').replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 0x06F0)).replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 0x0660)).replace(/[٫]/g, '.');
    t = t.replace(/(\d)\s*½/g, '$1.5').replace(/½/g, '0.5');
    const val = x => { const m = x.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+)$/); return m ? Number(m[1]) / Number(m[2]) : Number(x); };
    const m = t.match(/(\d+(?:[.\/]\d+)?(?:\s*[+\-–—×xX]\s*\d+(?:[.\/]\d+)?)+)/);
    if (m && /[+\-–—]/.test(m[1])) { const parts = m[1].split(/\s*[+\-–—]\s*/).map(val).filter(n => !isNaN(n)); if (parts.length > 1) return parts.reduce((a, b) => a + b, 0); }
    const W = { 'ایک': 1, 'دو': 2, 'تین': 3, 'چار': 4, 'پانچ': 5 };
    const w = t.match(/(\d+|ایک|دو|تین|چار|پانچ)\s*(?:بار|دفعہ|مرتبہ|ٹائم)/);
    if (w) return W[w[1]] || Number(w[1]) || 0;
    const slots = ['صبح', 'دوپہر', 'شام', 'رات'].filter(x => t.includes(x)).length;
    return slots;
  }
  // قسم کے مطابق گنتی کی اکائی؛ سیرپ/قطرے/کریم وغیرہ گنے نہیں جا سکتے
  function unitOf(form) {
    const f = String(form || '').trim();
    if (!f || f === 'گولی') return 'گولیاں';
    if (f === 'کیپسول') return 'کیپسول';
    if (f === 'انجکشن') return 'انجکشن';
    if (f === 'ساشے') return 'ساشے';
    return '';
  }
  // ---------- پرنٹ (جو صفحے پر لکھا ہے وہی) ----------
  window.rxFormPrint = async function () {
    const rows = formRows.filter(r => r.name.trim());
    const who = $('rWho').value.trim(), doctor = $('rDoctor').value.trim();
    if (!rows.length && !who && !doctor) { toast('پرنٹ کے لیے کچھ لکھیں'); return; }
    let area = $('rxPrintArea');
    if (!area) { area = document.createElement('div'); area.id = 'rxPrintArea'; document.body.appendChild(area); }
    let u = null;
    if (rxPh.blob) u = URL.createObjectURL(rxPh.blob);
    else if (rxPh.id && !rxPh.removed) u = await Photos.url(rxPh.id).catch(() => null);
    const sex = '', age = '', clinic = '', date = $('rDate').value, note = $('rNote').value.trim();
    const days = Math.max(0, parseInt($('rDays').value, 10) || 0);
    const info = [doctor ? `ڈاکٹر: <b>${esc(doctor)}</b>` : '', clinic ? `کلینک: ${esc(clinic)}` : '', date ? `تاریخ: ${esc(fmtDate(date))}` : ''].filter(Boolean).join(' &nbsp;|&nbsp; ');
    let grand = 0, anyTot = false;
    const body = rows.map((r, i) => {
      const per = doseOf(r.note), tot = days && per ? Math.ceil(per * days - 1e-9) : 0, un = unitOf(r.form);
      if (tot && un) { grand += 0; anyTot = true; }
      const totTxt = tot && un ? `<b style="font-size:18px">${tot}</b> ${esc(un)}` : '—';
      return `<tr><td>${i + 1}</td><td dir="auto"><b>${esc(r.name)}</b></td><td dir="ltr">${esc(r.potency)}</td><td dir="auto">${esc(r.company)}</td><td>${esc(r.form)}</td><td dir="auto">${esc(r.uses)}</td><td dir="auto">${esc(r.note)}</td><td>${per ? fmtNum(per) : '—'}</td><td>${totTxt}</td></tr>`;
    }).join('');
    area.innerHTML = `<h1>📋 ڈاکٹر کا نسخہ</h1>
      <div style="font-size:24px;margin:2px 0 4px">مریض: <b>${who ? esc(who) : '________________'}</b></div>
      ${days ? `<div style="font-size:21px;margin-bottom:4px"><b>${days} دن</b> کی دوائی</div>` : ''}
      <div>${info}</div>
      ${rows.length ? `<table><tr><th>#</th><th>دوائی</th><th>طاقت</th><th>کمپنی</th><th>قسم</th><th>علامات</th><th>طریقۂ استعمال</th><th>روزانہ</th><th>${days ? days + ' دن کی کل تعداد' : 'کل تعداد'}</th></tr>${body}</table>` : ''}
      ${rows.length && !days ? '<div style="margin-top:6px;font-size:13px">کل تعداد کے لیے نسخے میں «کتنے دن کی دوائی» لکھیں</div>' : ''}
      ${note ? `<div style="margin-top:8px" dir="auto">📝 ${esc(note)}</div>` : ''}
      ${u ? `<div><img id="rxPrintImg" src="${u}" alt=""></div>` : ''}
      <div style="margin-top:10px;font-size:13px">💊 میڈیسن شیلف</div>`;
    const im = $('rxPrintImg');
    if (im && !im.complete) await new Promise(res => { im.onload = im.onerror = res; setTimeout(res, 2000); });
    setTimeout(() => window.print(), 150);
  };

  window.deleteRx = function (id) {
    const r = rxs.find(x => x.id === id); if (!r) return;
    if (!confirm(`یہ نسخہ (${rxTitle(r)}) حذف کریں؟ دوائیاں اپنی جگہ رہیں گی۔`)) return;
    if (r.photo) Photos.del(r.photo);
    rxs = rxs.filter(x => x.id !== id);
    persist(); closeBox('rxBox'); render(); toast('نسخہ حذف ہو گیا');
  };
})();
