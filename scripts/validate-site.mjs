import assert from 'node:assert/strict';
import {readFile,access,readdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,dirname} from 'node:path';
import {products} from './products.mjs';
import {guides} from './fieldwork-data.mjs';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const stylesheet=await readFile(resolve(root,'assets/site.css'),'utf8');
const ink=stylesheet.match(/--ink:\s*(#[0-9a-f]{6})/i)[1];
assert(!/#07573c|#1766da|#0b4fab/i.test(stylesheet),'legacy green and vivid blue are not mixed into the new palette');
// 旧URLの転送用ページ（中身は持たない）。2026-12-05 アポまかせ→CDM GATE の改名で追加
const redirects={'apomakase.html':'gate/','gate.html':'gate/','systems.html':'base/','numbers.html':'company','products.html':'/#products-home'};
const files=(await readdir(root)).filter(f=>f.endsWith('.html') && !(f in redirects));
for(const [from,to] of Object.entries(redirects)){const r=await readFile(resolve(root,from),'utf8');assert(r.includes(`url=${to}`)&&r.includes('noindex'),`${from}: redirects to ${to}`);}
const documents=new Map(await Promise.all(files.map(async f=>[f,await readFile(resolve(root,f),'utf8')])));
assert.equal(files.length,33 + 2 + guides.length,'従来のページ、仕事一覧、各ガイドを収録');
const ids=new Map();
const titles=new Set();
const destinations=new Map();
let checkedLinks=0;
for(const [file,html] of documents){
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,`${file}: exactly one h1`);
  const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
  assert(title && !titles.has(title),`${file}: unique title`); titles.add(title);
  assert(/<meta name="description" content="[^"]+"/.test(html),`${file}: description`);
  assert(/<meta name="viewport"/.test(html),`${file}: viewport`);
  assert(/<link rel="canonical"/.test(html),`${file}: canonical`);
  assert(html.includes(`<meta name="theme-color" content="${ink}">`),`${file}: theme matches the shared palette`);
  assert(/href="assets\/site\.css\?v=[0-9a-f]+"/.test(html),`${file}: shared, versioned stylesheet`);
  const pageIds=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(pageIds.length,new Set(pageIds).size,`${file}: unique ids`); ids.set(file,new Set(pageIds));
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  assert(schema.some(s=>s['@type']==='Organization'),`${file}: organization schema`);
  for(const match of html.matchAll(/(?:\bsrc|data-motion-src)="([^"]+)"/g)) {
    if (/^https?:\/\//.test(match[1])) continue;
    await access(resolve(root,match[1].split('?')[0]));
  }
  destinations.set(file,[]);
}
for(const [file,html] of documents){
  for(const match of html.matchAll(/\bhref="([^"]+)"/g)){
    const url=new URL(match[1],`https://cdm-lifesupport.com/${file}`);
    if(url.origin!=='https://cdm-lifesupport.com') continue;
    let target=decodeURIComponent(url.pathname).slice(1)||'index.html';
    // 拡張子なしのURL（/gate）は、GitHub Pages と同じく gate.html として確かめる
    if(!target.endsWith('/') && !/\.[a-z0-9]+$/i.test(target)) target+='.html';
    await access(resolve(root,target)); checkedLinks++;
    if(target.endsWith('.html')){
      destinations.get(file).push(target);
      if(url.hash) assert(ids.get(target).has(decodeURIComponent(url.hash.slice(1))),`${file}: ${match[1]} anchor exists`);
    }
  }
}
const reached=new Set();
const queue=['index.html'];
while(queue.length){const f=queue.shift();if(reached.has(f))continue;reached.add(f);queue.push(...destinations.get(f));}
for(const file of files) if(file!=='404.html') assert(reached.has(file),`${file}: reachable from TOP`);
const sitemap=await readFile(resolve(root,'sitemap.xml'),'utf8');
assert.equal((sitemap.match(/<loc>https:\/\/cdm-lifesupport\.com\/(?!base\/|gate\/|front\/)[^<]*<\/loc>/g)||[]).length,files.length-1,'all public pages in sitemap');
for(const d of ['base/','gate/','front/']) assert(sitemap.includes(`https://cdm-lifesupport.com/${d}</loc>`),`${d} in sitemap`);
// 商談ファームと社長の相談室は、会社トップに入口を設けず個別URLで公開する。
const standalonePaths = ['/shodanfarm/', '/soudan/'];
for (const path of standalonePaths) await access(resolve(root, '.' + path, 'index.html'));
for (const [, href] of documents.get('index.html').matchAll(/<a\b[^>]*?\bhref="([^"]+)"/gi)) {
  const url = new URL(href, 'https://cdm-lifesupport.com/');
  if (url.origin === 'https://cdm-lifesupport.com') {
    assert(!standalonePaths.some(path => (url.pathname + '/').startsWith(path)), '会社トップに独立ページへのリンクがあります ' + href);
  }
}
assert(!sitemap.includes('404.html'),'404 excluded from sitemap');
assert(documents.get('404.html').includes('<base href="/">'),'404 links and assets resolve from root, even for an unknown nested URL');
assert(!documents.get('index.html').includes('cdm-operations-hero'),'TOP uses supplied logo, not generated hero');
const home = documents.get('index.html');
for (const id of ['service','select-sales','select-promotion','select-operations','field-cases','about-cdm','flow']) assert(ids.get('index.html').has(id), `TOP: ${id} reachable`);
assert.equal((home.match(/class="story-slide"/g)||[]).length,3,'TOP includes the three support stories');
for (const file of ['case-sales','case-crm#gym-story','case-promotion']) assert(home.includes(`href="${file}"`),`TOP links to ${file}`);
for(const [file,html] of documents) assert(!html.includes('href="products'),file+': 商品一覧ページは置かず、LPへ直接つなぐ（2026-12-06 本人指示）');
assert(ids.get('index.html').has('products-home') && ['gate/','base/#experience','front/'].every(u=>/<a class="nav-entry nav-product" href="/.test(documents.get('index.html')) && documents.get('index.html').includes('class="door-card" href="'+u+'"')),'ヘッダーとトップの商品カードから3つのLPを直接開ける');
assert.equal(products.length,5,'five confirmed products');
const systemHub = documents.get('business-systems.html');
assert(ids.get('business-systems.html').has('capabilities'),'システム開発には目的を選べる場所がある');
assert.match(home,/<article class="pillar-panel" id="select-operations">[\s\S]*?href="business-systems"/, 'トップのシステムから総合ページへ進める');
assert.match(documents.get('business.html'),/<a class="text-link" href="business-systems">システム開発でできることを見る/, '事業一覧から総合ページへ進める');
const systemGrid = systemHub.match(/<nav class="hub-grid"[^>]*>([\s\S]*?)<\/nav>/)[1];
const systemRoutes = [...systemGrid.matchAll(/href="([^"]+)"/g)].map(match=>match[1]);
assert.deepEqual(systemRoutes,['gate/','base/','front/','website','lp'],'GATEとBASEの公式LP、FRONTの二つの制作メニューに進める');
assert(systemHub.includes('class="hub-manual" href="manual"'),'マニュアルの入口を保持');
const systemIntro=systemHub.match(/<div class="opening-actions">([\s\S]*?)<\/div>/)[1];
assert(systemIntro.includes('href="gate/"') && systemIntro.includes('href="base/"'),'冒頭から両商品の既存LPに進める');
const frontRow=await readFile(resolve(root,'front/index.html'),'utf8');
assert(frontRow.includes('href="../website"') && frontRow.includes('href="../lp"'),'FRONTのLPからどちらの制作範囲も読める');
const salesHub = documents.get('sales.html');
const salesOptions = salesHub.match(/<nav class="sales-options"[^>]*>([\s\S]*?)<\/nav>/)[1];
assert.deepEqual([...salesOptions.matchAll(/href="([^"]+)"/g)].map(match=>match[1]),['gate/','promotion','lp','base/','manual'],'営業代行から工程別に対応サービスへ進める');
assert(ids.get('sales.html').has('capabilities') && salesHub.includes('href="#price"'),'営業代行の一括相談と工程別の入口がある');
const standalone = new Map();
for (const route of ['base/', 'gate/', 'front/']) {
  const html = await readFile(resolve(root,route,'index.html'),'utf8');
  const url = 'https://cdm-lifesupport.com/' + route;
  standalone.set(route,html);
  assert(html.includes('<link rel="canonical" href="'+url+'">'),route+' は公式の商品URLを持つ');
  assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,route+' に主見出しが一つある');
  const anchors = [...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(new Set(anchors).size,anchors.length,route+' のアンカーは一意');
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = new URL(match[1],url);
    if(target.origin!==new URL(url).origin) continue;
    const path = decodeURIComponent(target.pathname).slice(1);
    await access(resolve(root, /(?:^|\/)[^/.]+$/.test(path) ? path + '.html' : path));
    if(target.pathname===new URL(url).pathname && target.hash) assert(anchors.includes(decodeURIComponent(target.hash.slice(1))),route+' '+target.hash);
    checkedLinks++;
  }
}
// 公式サイトと独立した商品ページの運営会社・正規URLを照合する。
const siteRoot = 'https://cdm-lifesupport.com/';
const orgID = siteRoot+'#organization';
const graphOf = html => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(m=>{
  const data=JSON.parse(m[1]);
  return data['@graph'] || data;
});
const siteNames = graphOf(home).filter(n=>n['@type']==='WebSite');
assert.equal(siteNames.length,1);
const [webSite] = siteNames;
assert.equal(webSite.url,siteRoot);
assert.equal(webSite.name,'合同会社CDM');
assert(webSite.alternateName.includes('CDM'));
assert.equal(webSite.publisher['@id'],orgID);
const companyHTML = documents.get('company.html');
const org = graphOf(home).find(n=>n['@id']===orgID);
assert.equal(org.identifier.value,'2021003015576');
assert(companyHTML.includes('>'+org.identifier.value+'</a>'));
for (const profile of org.sameAs) assert(companyHTML.includes('href="'+profile+'"'));
const offers = graphOf(home).find(n=>n['@type']==='WebPage').mentions;
assert.equal(offers.length,3);
for (const [route,html] of standalone) {
  const graph = graphOf(html);
  const entry = offers.find(n=>n.url===siteRoot+route);
  const service = graph.find(n=>n['@id']===entry['@id']);
  assert.equal(service.name,entry.name);
  assert.equal(service.url,entry.url);
  assert.equal(service.provider['@id'],orgID);
  const provider = graph.find(n=>n['@id']===orgID) || service.provider;
  assert.equal(provider.url,siteRoot);
  assert.equal(provider.name,org.name);
  assert(companyHTML.includes('>'+entry.name+'</a>'));
}
const expectedUrls=new Set();
for (const [file,html] of [...documents,...standalone]) {
  if (file==='404.html') continue;
  const url=siteRoot+(file==='index.html'?'':file.replace(/\.html$/,''));
  assert(html.includes('<link rel="canonical" href="'+url+'">'),file+' 正規URL');
  assert(!/<meta[^>]+noindex/i.test(html),file+' 検索登録を許可');
  expectedUrls.add(url);
  if (!standalone.has(file)) assert.equal(graphOf(html).find(n=>n['@type']==='Organization')['@id'],orgID);
}
assert.deepEqual(new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1])),expectedUrls);
for(const product of products){
  const route = product.url.replace(/\.html$/, '');
  const detail = standalone.get(route) || documents.get(product.url);
  assert(product.key==='gate' ? salesOptions.includes('href="'+route+'"') : systemRoutes.includes(route) || product.key==='manual',product.key+' の事業から商品へ進める');
  assert(home.includes('href="'+route+'"') || frontRow.includes('href="../'+route+'"'),product.key+' をメニューかFRONTのLPから開ける');
  if(standalone.has(route)) continue;
  if(product.key!=='website') assert(detail.includes('href="sales#capabilities"'),product.key+' から営業代行に戻れる');
  assert(detail.includes('href="business-systems#capabilities"') && detail.includes(product.name),product.key+' の詳細と事業一覧へのリンク');
  assert(detail.includes('service='+encodeURIComponent(product.name.replace(/&nbsp;/g,' '))),product.key+' を指定して相談できる');
}
// 2026-12-06 本人指示：サイトには金額を出さない（料金は商談で伝える）。採用の報酬例（recruit・jobs）だけは対象外。
const priceText=/[0-9０-９,，]+\s*万?円|万円/;
for(const [file,html] of documents) if(!['recruit.html','jobs.html'].includes(file)) assert(!priceText.test(html.replace(/<script[\s\S]*?<\/script>/g,'')),`${file}: 金額を載せない`);
const baseLp=await readFile(resolve(root,'base/index.html'),'utf8');
assert(!baseLp.includes('href="./apply/') && !/月<strong>1<\/strong>万円|11,000円/.test(baseLp),'CDM BASEのLPは金額と申込み画面への直リンクを出さず、相談予約へ進める');
for(const [file,html] of documents) assert(!/coconala\.com|lancers\.jp|ココナラ|ランサーズ/.test(html),`${file}: no marketplace referral`);
const crm=standalone.get('base/');
const gateLp=standalone.get('gate/');
assert(crm.includes('href="../gate/"') && gateLp.includes('href="../base/"'),'両方の商品LPを相互に開ける');
assert(crm.includes('id="experience"') && crm.includes('href="../meeting/?s=base"'),'BASEの既存デモと相談予約を残す（予約は商材別の相談ページで受ける）');
{const meeting=await readFile(resolve(root,'meeting/index.html'),'utf8');
 for(const [key,id] of Object.entries({gate:'AcZssZ0HIfid9qlLw6581X',base:'AcZssZ3GP7CVcp',front:'AcZssZ2fTifYSKy'})) assert(meeting.includes(key+':{id:"'+id),'相談ページは '+key+' の専用枠を開ける');
 assert(/\bpriority:\s*\{/.test(meeting),'優先順位の相談にも、その相談で分かることを表示する');
}
for(const [dir,key] of [['gate','gate'],['front','front']]) assert((await readFile(resolve(root,dir+'/index.html'),'utf8')).includes('href="../meeting/?s='+key+'"'),dir+' の相談ボタンは商材別の相談ページへ進む');
assert(gateLp.includes('id="guarantee"') && gateLp.includes('href="../meeting/?s=gate"') && !priceText.test(gateLp.replace(/<script[\s\S]*?<\/script>/g,'')),'GATEの既存LPで保証条件と面談予約を確認できる');
const frontLp = standalone.get('front/');
for (const [route, html] of standalone) {
  assert(html.includes('assets/wordmarks.css'), route + ' のヘッダーロゴは公式サイト共通の書体を使う');
}
for (const panel of ['try-introduce','try-follow','try-target']) {
  assert(crm.includes('data-tab="'+panel+'"') && crm.includes('id="'+panel+'"'), 'BASEの体験を選択できる ' + panel);
}
assert(gateLp.includes('class="week-filter"') && gateLp.includes('id="guarantee-narrow"'), 'GATEの予定表と保証条件はサイトの中で確認できる');
for (const id of ['hp-panel','lp-panel','process','scope','consult']) {
  assert(frontLp.includes('id="'+id+'"'), 'FRONTの制作メニュー・工程・納品・相談を維持する ' + id);
}
assert(!priceText.test(frontLp.replace(/<script[\s\S]*?<\/script>/g,'')), 'FRONTの費用は個別相談');
assert(!/150,000円|買い切り/.test(crm),'old CRM pricing removed');
for(const [file,html] of documents) assert(html.includes('href="meeting/"'),`${file}: links to the meeting scheduler`);
assert(home.includes('data-opening') && home.includes('fetchpriority="high"') && !home.includes('data-replay'),'トップで自動演出を開始する');
assert.equal((home.match(/class="connection-pane"/g)||[]).length,4,'四枚のガラス面で遠近感をつくる');
const heroLines = [...home.match(/<h1 id="opening-title">([\s\S]*?)<\/h1>/)[1].matchAll(/<span>([^<]+)<\/span>/g)].map(line => line[1]);
assert.deepEqual(heroLines,['アポは、任せる。','紹介は、仕組みに。'],'本人指定のトップのキャッチコピーを二行で掲載');
assert.equal((home.match(/class="pillar-panel"/g)||[]).length,2,'事業は二本柱');
const salesPanel=home.match(/<article class="pillar-panel" id="select-sales">[\s\S]*?<\/article>/)[0];
assert(salesPanel.includes('href="promotion"') && salesPanel.includes('href="gate/"'),'催事とアポ獲得は営業代行に含まれる');
const productNav=home.match(/<nav class="door-grid" aria-label="商品ページへ">[\s\S]*?<\/nav>/)[0];
assert.deepEqual([...productNav.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['base/#experience','gate/','front/'],'トップから既存LPを直接開く');
const firstStep = home.match(/<section\b[^>]*\bid="first-step"[^>]*>[\s\S]*?<\/section>/)?.[0] || '';
assert(home.includes('href="#first-step"'),'商品一覧の入口から優先順位の案内へ進める');
assert.deepEqual(new Set([...firstStep.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1])),
  new Set(['front/#examples','base/#try-introduce','gate/#guarantee','meeting/?s=priority']),
  '悩みが重なる場合は、制作例・紹介の実演・保証例・優先順位の相談へ直接進める');
assert(!home.match(/(?:神奈川県|平塚市)を拠点/), 'トップの代表紹介に拠点の前置きを入れない');
assert(!documents.get('message.html').match(/(?:神奈川県|平塚市)を拠点/), '代表メッセージに拠点の前置きを入れない');
const entryPoints = {
  'business-systems.html':'base', 'sales.html':'sales', 'promotion.html':'retail',
  'website.html':'website', 'lp.html':'lp', 'manual.html':'manual'
};
for(const [file,kind] of Object.entries(entryPoints)){
  const html = documents.get(file);
  assert(html.includes(`class="service-opening opening-${kind}`) && html.includes('class="opening-figure'), file + ' に業務別の表紙がある');
  assert(/class="opening-primary[^"]*" href="#[^"]+"/.test(html), file + ' の冒頭から依頼範囲に進める');
}
const cyclePage=documents.get('business.html');
const cycleStages = [['gate','gate/'],['site','website'],['lp','lp'],['base','base/']];
for(const [key,href] of cycleStages){
  assert(cyclePage.includes(`for="cycle-${key}"`),key+' を循環図で選べる');
  const detail=cyclePage.match(new RegExp(`<article id="cycle-detail-${key}"[\\s\\S]*?</article>`));
  assert(detail && detail[0].includes(`href="${href}"`),key+' の循環図からサービスに進める');
}
assert(cyclePage.includes('次のアポ獲得へ'),'顧客管理から次の開拓につながる');
const before = (html,first,second) => html.indexOf(first) >= 0 && html.indexOf(first) < html.indexOf(second);
assert(before(home,'id="products-home"','id="field-cases"') && before(home,'id="field-cases"','id="work-heading"'),'トップは課題別の商品選択、事例、事業全体の順に案内する');
assert(before(documents.get('lp.html'),'id="scope"','id="lp-example"'),'LP制作は範囲の後に制作例を掲載');
const directory = documents.get('fieldwork.html');
for (const guide of guides) {
  const file = 'work-' + guide.key + '.html';
  assert(directory.includes(`href="work-${guide.key}"`) && !home.includes(`href="work-${guide.key}"`), file + ' は仕事ガイドの一覧から開く（2026-12-06 トップの入口を減らすため、トップには並べない）');
  const article = documents.get(file);
  assert(article.includes(guide.title) && article.includes(guide.tool) && article.includes(guide.next) && article.includes('scope="row"'), file + ' に固有の解説と確認例がある');
}
{const contact=documents.get('contact.html');
 const direct=/id="contact-form"[^>]*data-endpoint="https:\/\/script\.google\.com\/macros\/s\/[^"]+\/exec"/.test(contact);
 assert(direct ? contact.includes('id="send-mail"') && contact.includes('id="mail-link"') && contact.includes('name="website"') && documents.get('privacy.html').includes('Google Apps Script') : contact.includes('このフォームから直接送信はされません'),'フォームの説明が送信方式と合っている（実送信なら送信ボタン・予備のメール・プライバシーポリシーの記載がある）');}
assert(documents.get('contact.html').includes('営業・勧誘・売り込みを目的としたお問い合わせはご遠慮ください。返信いたしません。'),'contact page declines sales pitches');
for(const [file,html] of documents) assert(html.includes('class="menu-toggle"') && html.includes('aria-label="メインナビゲーション"'),`${file}: hamburger menu`);
for(const [file,html] of documents) if(file!=='index.html') assert(html.includes('aria-label="パンくずリスト"'),`${file}: breadcrumbs`);
for(const [file,html] of documents) assert(html.includes('href="https://www.instagram.com/cdmlifesupport/"') && html.includes('href="https://lin.ee/u4CAtoE"'),`${file}: footer Instagram and LINE links`);
for(const term of ['トスアップ型','クロージング型','ご負担いただく費用はありません','全国']) assert(documents.get('partner.html').includes(term),`partner page: ${term}`);
assert(/<fieldset class="form-fields" disabled/.test(documents.get('contact.html')),'form remains disabled if its preventing-submit handler cannot initialize');
for(const product of products) assert(documents.get('contact.html').includes(`<option>${product.name}</option>`),`${product.key}: optional consultation service`);
assert((await readFile(resolve(root,'assets/site.js'),'utf8')).includes('ご相談サービス：${chosenService'), 'email draft identifies the selected service');
console.log(`PASS: ${files.length} pages, ${checkedLinks} local links/assets, unique titles/H1/IDs, JSON-LD, full reachability, sitemap, TOP/logo and mail-form copy.`);
