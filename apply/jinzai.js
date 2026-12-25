// 人材事業部：求職者の希望条件アンケート（新卒・中途）
// ─────────────────────────────────────────────
// 項目を直すときは、下の FORMS だけを書き換える（HTMLは触らなくてよい）。
//   type: text / tel / email / number / select / radio / checks / textarea
//   name: 送信時の項目名（英数字。同じページで重ならないように）
//   label: 画面とCRMのメモに出る名前
//   req: true で必須 / unit: 数字の後ろの単位 / opts: 選択肢 / ph: 入力例 / full: 横幅いっぱい
// 送り先：CDM BASE（自社CRM）の問い合わせ受付。会社サイトからは合言葉なしで受け付ける。
// 受け付けると、CRMに「お客様」「人材紹介の案件（新規）」「初回連絡のタスク」ができ、案件メモに回答が全部入る。
// AIは CRM の読み取りAPIからこのメモを取り出す（20_人材事業部/アンケート/取得.py）。メモの1行目の形式名を変えると取り出せなくなるので変えない。
(() => {
const FORMAT = 'CDM求職者アンケート v1';
const CONFIG = {
  ENDPOINT: 'https://crm.cdm-lifesupport.com/api/inquiries',
  SERVICE: '人材紹介',                        // CRMの商材名に合わせる
  FALLBACK_MAIL: 'ceo@cdm-lifesupport.com',   // CRMに届かなかったときのメール送信先
};

const INDUSTRY = ['IT・通信','メーカー','商社','金融・保険','不動産・建設','人材・広告・コンサル','小売・流通','飲食・サービス','医療・福祉','インフラ・エネルギー','物流・運輸','官公庁・教育','こだわらない'];
const JOB = ['営業','事務・管理部門','企画・マーケティング','ITエンジニア','技術・研究開発','販売・接客','施工管理・建築','製造・工場','医療・介護','コンサルタント','クリエイティブ','こだわらない'];
const PRIORITY = ['給与・年収','休日・休暇','残業の少なさ','勤務地','リモート・在宅','成長・スキル','安定性','社風・人間関係','福利厚生','仕事内容','会社の知名度'];
const CONTACT = ['LINE','電話','メール'];
const STAFF = ['分からない','岩男大輝','入江悠斗','岩男光希','後藤颯汰'];
const AREA = ['東京23区','東京都（23区外）','神奈川県','埼玉県','千葉県','茨城県・栃木県・群馬県','北海道・東北','甲信越・北陸','東海（愛知・静岡など）','関西（大阪・京都・兵庫など）','中国・四国','九州・沖縄','全国どこでも'];
const WIDE = '広く選ぶほど、ご案内できる求人が増えます。「ここでも通える」というエリアも選んでください。';
const COMMUTE = ['30分以内','45分以内','1時間以内','1時間半以内','こだわらない'];
const CAR = ['あり（MT）','あり（AT限定）','なし','取得予定'];
const HOLIDAY = ['土日休みが絶対','できれば土日休み（シフトでもよい）','シフト制でよい（平日休みOK）'];
const OVERTIME = ['ほぼなし（月10時間以内）','月20時間以内','月30時間以内','こだわらない'];
const REMOTE = ['フルリモート希望','一部リモート希望','出社でもよい','こだわらない'];
const SECTION_NOTE = '条件は広めに選ぶほど、ご案内できる求人の選択肢が増えます。迷ったら「こだわらない」を選んでください。';
const PREFS = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県','海外'];

const FORMS = {
  shinsotsu: {
    title: '新卒',
    sections: [
      { title: 'あなたの情報', fields: [
        { type:'text', name:'name', label:'お名前', req:true, ph:'例）山田 太郎' },
        { type:'text', name:'kana', label:'ふりがな', ph:'例）やまだ たろう' },
        { type:'tel', name:'tel', label:'携帯電話番号', ph:'例）090-1234-5678' },
        { type:'email', name:'email', label:'メールアドレス' },
        { type:'radio', name:'contactBy', label:'ご連絡の方法', opts:CONTACT },
        { type:'select', name:'pref', label:'お住まいの都道府県', opts:PREFS },
      ]},
      { title: '学校のこと', fields: [
        { type:'text', name:'school', label:'学校名', ph:'例）○○大学' },
        { type:'text', name:'faculty', label:'学部・学科', ph:'例）経済学部 経済学科' },
        { type:'radio', name:'bunri', label:'文系・理系', opts:['文系','理系','その他'] },
        { type:'select', name:'gradYear', label:'卒業予定', opts:['2027年3月','2027年9月','2028年3月','2029年3月以降','既卒（卒業済み）','その他'] },
        { type:'radio', name:'car', label:'普通自動車免許', opts:CAR },
        { type:'radio', name:'hasLicense', label:'資格（免許以外）', opts:['あり','なし'] },
        { type:'text', name:'license', label:'持っている資格・語学', full:true, ph:'例）TOEIC 700点、日商簿記2級、MOS' },
      ]},
      { title: 'ご希望の条件', note: SECTION_NOTE, fields: [
        { type:'checks', name:'industry', label:'希望の業界', opts:INDUSTRY, full:true },
        { type:'checks', name:'job', label:'希望の職種', opts:JOB, full:true },
        { type:'checks', name:'ngJob', label:'やりたくない職種（NG）', opts:JOB.filter(x=>x!=='こだわらない'), full:true },
        { type:'number', name:'salary', label:'希望の初任給（月給）', unit:'万円以上', ph:'例）23', min:10, max:100, step:0.5 },
        { type:'select', name:'size', label:'会社の規模', opts:['大手企業','中堅・中小企業','ベンチャー・スタートアップ','こだわらない'] },
        { type:'checks', name:'areaList', label:'希望の勤務地（エリア）', opts:AREA, full:true, hint:WIDE },
        { type:'select', name:'commute', label:'通勤時間（片道）', opts:COMMUTE, hint:'長めに許容できるほど、選べる会社が増えます' },
        { type:'text', name:'area', label:'勤務地の補足', ph:'例）○○駅から1時間以内' },
        { type:'radio', name:'transfer', label:'転勤', opts:['転勤OK','転勤NG','どちらでも'] },
        { type:'radio', name:'holiday', label:'休日', opts:HOLIDAY, full:true, hint:'シフト制でもよいと答えると、選べる求人が大きく増えます' },
        { type:'select', name:'overtime', label:'残業', opts:OVERTIME },
        { type:'select', name:'remote', label:'リモートワーク', opts:REMOTE },
        { type:'checks', name:'priority', label:'会社選びで大事にしたいこと（3つまで）', opts:PRIORITY, max:3, full:true },
      ]},
      { title: '就職活動の状況', fields: [
        { type:'select', name:'status', label:'今の状況', opts:['まだ始めていない','情報収集・説明会','選考を受けている','内定がある','その他'] },
        { type:'number', name:'inProcess', label:'選考中の会社の数', unit:'社', min:0, max:100, step:1 },
        { type:'text', name:'offer', label:'内定がある場合の業界・職種', ph:'例）メーカーの営業職' },
        { type:'textarea', name:'gakuchika', label:'学生時代に力を入れたこと', full:true, ph:'例）飲食店のアルバイトでリーダーを2年。新人教育を担当' },
        { type:'textarea', name:'worry', label:'就職活動で困っていること・相談したいこと', full:true },
      ]},
      { title: 'その他', fields: [
        { type:'radio', name:'staff', label:'担当者', req:true, opts:STAFF, full:true, hint:'CDMの担当者を選んでください。分からなければ「分からない」' },
        { type:'text', name:'referrer', label:'ご紹介者', full:true, ph:'ご紹介でお越しの方は、紹介者のお名前' },
        { type:'textarea', name:'note', label:'そのほか', full:true },
      ]},
    ],
  },
  chuto: {
    title: '中途',
    sections: [
      { title: 'あなたの情報', fields: [
        { type:'text', name:'name', label:'お名前', req:true, ph:'例）山田 太郎' },
        { type:'text', name:'kana', label:'ふりがな', ph:'例）やまだ たろう' },
        { type:'number', name:'age', label:'年齢', unit:'歳', min:15, max:80, step:1 },
        { type:'tel', name:'tel', label:'携帯電話番号', ph:'例）090-1234-5678' },
        { type:'email', name:'email', label:'メールアドレス' },
        { type:'radio', name:'contactBy', label:'ご連絡の方法', opts:CONTACT },
        { type:'select', name:'pref', label:'お住まいの都道府県', opts:PREFS },
        { type:'select', name:'edu', label:'最終学歴', opts:['大学院卒','大学卒','短大・専門卒','高専卒','高校卒','その他'] },
      ]},
      { title: '今のお仕事', fields: [
        { type:'radio', name:'working', label:'就業状況', opts:['在職中','離職中'] },
        { type:'select', name:'curIndustry', label:'今（直近）の業界', opts:INDUSTRY.filter(x=>x!=='こだわらない').concat('その他') },
        { type:'select', name:'curJob', label:'今（直近）の職種', opts:JOB.filter(x=>x!=='こだわらない').concat('その他') },
        { type:'number', name:'years', label:'その職種の経験年数', unit:'年', min:0, max:60, step:0.5 },
        { type:'select', name:'curType', label:'雇用形態', opts:['正社員','契約社員','派遣社員','アルバイト・パート','業務委託・フリーランス','その他'] },
        { type:'number', name:'curSalary', label:'今の年収', unit:'万円', ph:'例）420', min:0, max:5000, step:10 },
        { type:'number', name:'changes', label:'これまでの転職回数', unit:'回', min:0, max:30, step:1 },
        { type:'radio', name:'car', label:'普通自動車免許', opts:CAR },
        { type:'radio', name:'hasLicense', label:'資格（免許以外）', opts:['あり','なし'] },
        { type:'text', name:'license', label:'持っている資格・スキル', full:true, ph:'例）宅建、日商簿記2級、Excel（関数・ピボット）' },
        { type:'textarea', name:'career', label:'これまでの仕事内容（かんたんに）', full:true, ph:'例）法人営業5年。新規開拓が中心で、年間目標を3年連続達成' },
      ]},
      { title: 'ご希望の条件', note: SECTION_NOTE, fields: [
        { type:'checks', name:'industry', label:'希望の業界', opts:INDUSTRY, full:true },
        { type:'checks', name:'job', label:'希望の職種', opts:JOB, full:true },
        { type:'checks', name:'ngJob', label:'やりたくない職種（NG）', opts:JOB.filter(x=>x!=='こだわらない'), full:true },
        { type:'radio', name:'newField', label:'未経験の仕事', opts:['未経験でも挑戦したい','経験を活かしたい','どちらでも'] },
        { type:'number', name:'salary', label:'希望の年収（最低ライン）', unit:'万円以上', ph:'例）450', min:0, max:5000, step:10 },
        { type:'number', name:'salaryIdeal', label:'希望の年収（理想）', unit:'万円', ph:'例）550', min:0, max:5000, step:10 },
        { type:'select', name:'type', label:'希望の雇用形態', opts:['正社員','契約社員','派遣社員','業務委託','こだわらない'] },
        { type:'checks', name:'areaList', label:'希望の勤務地（エリア）', opts:AREA, full:true, hint:WIDE },
        { type:'select', name:'commute', label:'通勤時間（片道）', opts:COMMUTE, hint:'長めに許容できるほど、選べる会社が増えます' },
        { type:'text', name:'area', label:'勤務地の補足', ph:'例）○○駅から1時間以内' },
        { type:'radio', name:'transfer', label:'転勤', opts:['転勤OK','転勤NG','どちらでも'] },
        { type:'select', name:'remote', label:'リモートワーク', opts:REMOTE },
        { type:'radio', name:'holiday', label:'休日', opts:HOLIDAY, full:true, hint:'シフト制でもよいと答えると、選べる求人が大きく増えます' },
        { type:'select', name:'overtime', label:'残業', opts:OVERTIME },
        { type:'checks', name:'priority', label:'会社選びで大事にしたいこと（3つまで）', opts:PRIORITY, max:3, full:true },
        { type:'select', name:'start', label:'入社したい時期', opts:['すぐにでも','1ヶ月以内','3ヶ月以内','半年以内','良いところがあれば'] },
        { type:'textarea', name:'reason', label:'転職を考えた理由', full:true, ph:'例）評価が年功序列で、成果が年収に反映されないため' },
        { type:'textarea', name:'ng', label:'これだけは避けたいこと', full:true, ph:'例）飛び込み営業、夜勤' },
      ]},
      { title: 'その他', fields: [
        { type:'radio', name:'staff', label:'担当者', req:true, opts:STAFF, full:true, hint:'CDMの担当者を選んでください。分からなければ「分からない」' },
        { type:'text', name:'referrer', label:'ご紹介者', full:true, ph:'ご紹介でお越しの方は、紹介者のお名前' },
        { type:'textarea', name:'note', label:'そのほか', full:true },
      ]},
    ],
  },
};

// ─────────────────────────────────────────────
const KIND = document.body.dataset.kind;
const F = FORMS[KIND];
const DRAFT_KEY = 'cdm-jinzai-draft-' + KIND;
const openedAt = Date.now();
const $ = s => document.querySelector(s);
const form = $('#form');
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const hint = f => f.hint ? `<p class="fhint">${esc(f.hint)}</p>` : '';
const tag = f => f.req ? '<span class="req">必須</span>' : `<span class="opt">任意${f.type==='checks'?'・複数可':''}</span>`;

function fieldHtml(f){
  const id = 'f_' + f.name, ph = f.ph ? ` placeholder="${esc(f.ph)}"` : '';
  const cls = `f${f.full || f.type==='checks' || f.type==='textarea' ? ' full' : ''}`;
  switch (f.type) {
    case 'select': return `<div class="${cls}"><label for="${id}">${esc(f.label)}${tag(f)}</label>${hint(f)}<select id="${id}" name="${f.name}"><option value="">選ばない</option>${f.opts.map(o=>`<option>${esc(o)}</option>`).join('')}</select></div>`;
    case 'radio': case 'checks': {
      const t = f.type==='radio' ? 'radio' : 'checkbox';
      return `<div class="${cls}"><span class="lbl">${esc(f.label)}${tag(f)}</span>${hint(f)}<div class="choices sm" data-max="${f.max||''}">${f.opts.map(o=>`<label><input type="${t}" name="${f.name}" value="${esc(o)}">${esc(o)}</label>`).join('')}</div>${f.req?`<p class="err">${esc(f.label)}を選んでください</p>`:''}</div>`;
    }
    case 'textarea': return `<div class="${cls}"><label for="${id}">${esc(f.label)}${tag(f)}</label><textarea id="${id}" name="${f.name}" maxlength="600"${ph}></textarea></div>`;
    case 'number': return `<div class="${cls}"><label for="${id}">${esc(f.label)}${tag(f)}</label><div class="row2" style="grid-template-columns:1fr auto;align-items:center"><input type="number" id="${id}" name="${f.name}" inputmode="decimal" min="${f.min??''}" max="${f.max??''}" step="${f.step??1}"${ph}><span>${esc(f.unit||'')}</span></div><p class="err">数字で入力してください</p></div>`;
    default: {
      const ac = {name:'name', tel:'tel', email:'email', kana:'off'}[f.name] || 'on';
      return `<div class="${cls}"><label for="${id}">${esc(f.label)}${tag(f)}</label><input type="${f.type}" id="${id}" name="${f.name}" autocomplete="${ac}"${f.req?' required':''}${ph}><p class="err">${f.type==='tel'?'電話番号を正しく入力してください':f.type==='email'?'メールアドレスを正しく入力してください':esc(f.label)+'を入力してください'}</p></div>`;
    }
  }
}

form.insertAdjacentHTML('afterbegin', F.sections.map((s,i)=>`<section class="card"><h2><span class="no">${i+1}</span>${esc(s.title)}</h2>${s.note?`<p class="snote">${esc(s.note)}</p>`:''}<div class="grid">${s.fields.map(fieldHtml).join('')}</div></section>`).join(''));

const val = n => { const el = form.elements[n]; if (!el) return ''; if (el instanceof RadioNodeList) return (el.value || '').trim(); return (el.value || '').trim(); };
const checked = n => [...form.querySelectorAll(`input[name="${n}"]:checked`)].map(x=>x.value);

// 「3つまで」の項目は、それ以上を選べないようにする
form.addEventListener('change', e => {
  const box = e.target.closest('.choices[data-max]'); if (!box || !box.dataset.max) return;
  const max = +box.dataset.max, on = box.querySelectorAll('input:checked');
  if (on.length > max) { e.target.checked = false; toast(`${max}つまで選べます`); }
});
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('on'),1800); }

// 一時保存（この端末だけ。送信したら消す。7日で消す）
function save(){ try{ const d={}; [...form.elements].forEach(el=>{ if(!el.name||el.name==='website') return; if(el.type==='checkbox'||el.type==='radio'){ if(el.checked) (d[el.name]=d[el.name]||[]).push(el.value);} else d[el.name]=el.value; }); localStorage.setItem(DRAFT_KEY, JSON.stringify({at:Date.now(), d})); }catch{} }
function load(){ try{ const raw=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null'); if(!raw) return; if(Date.now()-raw.at>7*864e5){localStorage.removeItem(DRAFT_KEY);return;} for(const [k,v] of Object.entries(raw.d)){ form.querySelectorAll(`[name="${k}"]`).forEach(el=>{ if(el.type==='checkbox'||el.type==='radio') el.checked=[].concat(v).includes(el.value); else el.value=v; }); } }catch{} }
load();
form.addEventListener('input', save); form.addEventListener('change', save);

function validate(){
  let first=null;
  form.querySelectorAll('.f').forEach(f=>f.classList.remove('invalid'));
  const bad = el => { if (el instanceof RadioNodeList) el = el[0]; el.closest('.f').classList.add('invalid'); first=first||el; };
  F.sections.flatMap(s=>s.fields).filter(f=>f.req).forEach(f=>{ if(!val(f.name)) bad(form.elements[f.name]); });
  if (val('tel') && !/^[0-9０-９+＋()（）\-－ー‐\s]{10,20}$/.test(val('tel'))) bad(form.elements.tel);
  if (val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('email'))) bad(form.elements.email);
  form.querySelectorAll('input[type=number]').forEach(el=>{ if(el.value && !el.checkValidity()) bad(el); });
  if (!$('#consent').checked) bad($('#consent'));
  if (first){ first.scrollIntoView({behavior:'smooth',block:'center'}); first.focus({preventScroll:true}); }
  return !first;
}

// 面談で最初に見る要点（数行）。2026-12-09 本人「ヒアリングシートの内容が見やすくないと面談進めづらい」を受けて追加。
// 行頭は「・」。取得.py は「■要点」の段を読み飛ばす（AIは下の「項目：値」だけを使う）。
function points(){
  const all = F.sections.flatMap(s=>s.fields);
  const g = n => { const f = all.find(x=>x.name===n); if (!f) return '';
    let v = f.type==='checks' ? checked(n).join('、') : val(n); if (v && f.type==='number' && f.unit) v += f.unit; return v.replace(/\r?\n/g,' '); };
  const j = (...xs) => xs.filter(Boolean).join('／');
  const lab = (n, pre) => { const v = g(n); return (!v || v === 'こだわらない') ? '' : pre + v; };
  const cut = (s, n=60) => s.length > n ? s.slice(0, n) + '…' : s;
  const L = [];
  const push = (label, v) => { if (v) L.push(`・${label}　${v}`); };
  const isNew = F.title === '新卒';
  push('本人', j(g('name') + (g('kana') ? `（${g('kana')}）` : ''), g('age'), g('pref'), g('contactBy') && `連絡：${g('contactBy')}`, g('staff') && `担当：${g('staff')}`));
  if (isNew) push('学校', j(g('school'), g('faculty'), g('bunri'), g('gradYear') && `卒業：${g('gradYear')}`, g('license') && `資格：${g('license')}`, g('car') && `免許：${g('car')}`));
  else push('今', j(g('working'), g('curIndustry'), g('curJob') && g('curJob') + (g('years') ? ` ${g('years')}` : ''), g('curType'), g('curSalary') && `年収${g('curSalary')}`, g('changes') && `転職${g('changes')}`));
  push('希望', j(g('industry') && `業界：${g('industry')}`, g('job') && `職種：${g('job')}`, g('newField') && `未経験：${g('newField')}`));
  push('条件', j(isNew ? (g('salary') && `月給${g('salary')}`) : (g('salary') && `年収${g('salary')}` + (g('salaryIdeal') ? `（理想${g('salaryIdeal')}）` : '')),
    g('areaList'), lab('commute','通勤'), g('area') && `最寄り：${g('area')}`, g('transfer') && (g('transfer').startsWith('転勤') ? g('transfer') : `転勤：${g('transfer')}`),
    g('holiday'), lab('overtime','残業'), lab('remote','リモート：'), lab('type',''), lab('size','規模：')));
  push('NG', j(g('ngJob') && `職種：${g('ngJob')}`, g('ng') && cut(g('ng'))));
  push('大事', g('priority'));
  if (isNew) push('就活', j(g('status'), g('inProcess') && `選考中${g('inProcess')}`, g('offer') && `内定：${g('offer')}`));
  else push('時期', g('start'));
  push(isNew ? '相談' : '理由', cut(g(isNew ? 'worry' : 'reason')));
  // 面談で確かめたいこと（矛盾・抜け）
  const chk = [];
  const miss = (isNew ? ['industry','job','salary','areaList'] : ['industry','job','salary','areaList','start','curSalary']).filter(n=>!g(n));
  if (miss.length) chk.push('未入力：' + miss.map(n=>all.find(x=>x.name===n).label).join('、'));
  const both = checked('job').filter(x=>checked('ngJob').includes(x));
  if (both.length) chk.push(`希望とNGの両方に「${both.join('、')}」`);
  const num = s => parseFloat(String(s).replace(/[^0-9.]/g,'')) || 0;
  if (!isNew && num(g('salary')) && num(g('curSalary')) && num(g('salary')) >= num(g('curSalary')) * 1.3) chk.push('希望年収が今の年収より3割以上高い');
  if (isNew && num(g('salary')) >= 28) chk.push('初任給の希望が新卒の相場より高め');
  if (isNew && ['まだ始めていない','情報収集・説明会'].includes(g('status')) && num(g('inProcess')) > 0) chk.push(`今の状況は「${g('status')}」なのに選考中が${g('inProcess')}`);
  if (isNew && g('offer')) chk.push('他社の内定あり（返事の期限を確認）');
  if (g('transfer') === '転勤NG' && checked('areaList').includes('全国どこでも')) chk.push('転勤NGなのに勤務地が全国どこでも');
  if (chk.length) L.push(`・要確認　${chk.join('／')}`);
  return L;
}

// CRMの案件メモに入る文。先頭に面談用の要点、その下にAI（求人検索）がそのまま読める「項目：値」の形。
function summary(){
  const out = [`【求職者アンケート（${F.title}）】`, `形式：${FORMAT}`, `区分：${F.title}`];
  const p = points();
  if (p.length) out.push('', '■要点（面談用）', ...p, '', '――― 以下、回答の全文 ―――');
  for (const s of F.sections) {
    const lines = [];
    for (const f of s.fields) {
      let v = f.type==='checks' ? checked(f.name).join('、') : val(f.name);
      if (!v) continue;
      if (f.type==='number' && f.unit) v += f.unit;
      lines.push(`${f.label}：${v.replace(/\r?\n/g,' ／ ')}`);
    }
    if (lines.length) out.push('', `■${s.title}`, ...lines);
  }
  return out.join('\n');
}

// メールを書かなかった人も CDM BASE に入れるための仮のアドレス（受付がメール必須のため）。.invalid は実在しないドメイン。
const noEmail = () => `no-email.${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}@mail-mikinyu.invalid`;
function showAlert(msg){ const a=$('#alert'); a.textContent=msg; a.hidden=!msg; }

form.addEventListener('submit', async e => {
  e.preventDefault(); showAlert('');
  if (!validate()) return;
  const btn=$('#send'); btn.disabled=true; btn.textContent='送信しています…';
  let message = summary();
  if (message.length > 3000) message = message.slice(0, 2990) + '\n（以下省略）';
  const body = { category:'人材', service:CONFIG.SERVICE, name:val('name'), email:val('email') || noEmail(), phone:val('tel'), message, consent:true, source:`求職者アンケート（${F.title}）`, staff:val('staff'), website:form.elements.website.value, elapsedMs:Date.now()-openedAt };
  try{
    const r = await fetch(CONFIG.ENDPOINT, { method:'POST', headers:{'content-type':'application/json'}, body:JSON.stringify(body) });
    const j = await r.json().catch(()=>({}));
    if (!r.ok) throw new Error(j.error || '送信できませんでした');
    try{ localStorage.removeItem(DRAFT_KEY); }catch{}
    form.hidden=true; $('#done').hidden=false; const bf=$('#booking-frame'); if(bf && !bf.src) bf.src=bf.dataset.src; window.scrollTo({top:0,behavior:'smooth'});
  }catch(err){
    btn.disabled=false; btn.textContent='この内容で送る';
    const mail = `mailto:${CONFIG.FALLBACK_MAIL}?subject=${encodeURIComponent(`【求職者アンケート（${F.title}）】${val('name')}様`)}&body=${encodeURIComponent(summary())}`;
    const a=$('#alert'); a.hidden=false; a.innerHTML='';
    a.append(document.createTextNode(`送信できませんでした（${err.message}）。入力内容は残っています。時間をおいてもう一度送るか、`));
    const link=document.createElement('a'); link.href=mail; link.textContent='メールで送ってください'; a.append(link, document.createTextNode('（内容は自動で入ります）。'));
    a.scrollIntoView({behavior:'smooth',block:'center'});
  }
});
})();
