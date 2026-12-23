import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve, dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile, readdir} from 'node:fs/promises';
import {publicDocument, publicPath} from './public-urls.mjs';
import {site, identity} from './identity.mjs';
import {pages} from './content.mjs';
import {serviceCover, sectionCover} from './service-covers.mjs';
import {esc, arrow, btn} from './ui.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const stylesheet = await readFile(resolve(root,'assets/site.css'),'utf8');
const experienceHash = createHash('sha256');
for (const asset of ['series.css','series.js','media-state.js']) experienceHash.update(await readFile(resolve(root,'assets',asset)));
const experienceVersion = experienceHash.digest('hex').slice(0,10);
const workVersion = createHash('sha256').update(await readFile(resolve(root,'assets/fieldwork.css'))).digest('hex').slice(0,10);
const endpaperVersion = createHash('sha256').update(await readFile(resolve(root,'assets/endpaper.css'))).digest('hex').slice(0,10);
const interiorVersion = createHash('sha256').update(await readFile(resolve(root,'assets/interior-polish.css'))).digest('hex').slice(0,10);
const hubVersion = createHash('sha256').update(await readFile(resolve(root,'assets/service-hubs.css'))).digest('hex').slice(0,10);
const cycleHash = createHash('sha256');
for (const asset of ['sales-cycle.css','sales-cycle.js']) cycleHash.update(await readFile(resolve(root,'assets',asset)));
const cycleVersion = cycleHash.digest('hex').slice(0,10);
const coverVersion = createHash('sha256').update(await readFile(resolve(root,'assets/editorial.css'))).digest('hex').slice(0,10);
const photoVersion = createHash('sha256').update(await readFile(resolve(root,'assets/case-photos.css'))).digest('hex').slice(0,10);
const homeHash = createHash('sha256');
for (const asset of ['home.css','home.js']) homeHash.update(await readFile(resolve(root,'assets',asset)));
const homeVersion = homeHash.digest('hex').slice(0,10);
const themeColor = stylesheet.match(/--ink:\s*(#[0-9a-f]{6})/i)[1];
const assetVersion = createHash('sha256').update(stylesheet).update(await readFile(resolve(root,'assets/site.js'))).digest('hex').slice(0,10);
// ロゴを差し替えたときに古い画像が残らないよう、ロゴのURLに中身から作った番号を付ける
const logoVersion = createHash('sha256').update(await readFile(resolve(root,'assets/brand/cdm-yoko.svg'))).digest('hex').slice(0,10);
const trackVersion = createHash('sha256').update(await readFile(resolve(root,'assets/track.js'))).digest('hex').slice(0,10);
// 検索結果に出るタイトル。ページ内の見出しは変えず、何のページかが分かる言葉を足す
const seoTitles = {'about.html':'CDMとは？営業支援の内容とサービスの選び方','company.html':'会社概要・法人番号（神奈川県平塚市）','message.html':'代表社員 岩男大輝のメッセージ','business.html':'事業内容（システム開発・営業代行）','business-systems.html':'システム開発（顧客管理・ホームページ制作）','sales.html':'営業代行（新規開拓・アポ獲得・商談）','cases.html':'支援事例（顧客管理・営業代行・販促支援）','contact.html':'お問い合わせ・無料相談','flow.html':'ご相談から支援開始までの流れ','faq.html':'よくあるご質問（営業代行・顧客管理・Web制作）','strength.html':'CDMの強み（自社運用・代表対応・アポ保証）'};
const analyticsTag = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ZR0EH3ST4D"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ZR0EH3ST4D', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
</script>
`;
const plain = s => String(s).replace(/&nbsp;/g,' ');
const escT = s => esc(s).replace(/&amp;nbsp;/g,'&nbsp;');
const groups = [
  ['about','CDMについて','about.html', [['about.html','CDMについて'],['philosophy.html','理念・行動指針'],['message.html','代表メッセージ'],['strength.html','私たちの強み']]],
  ['business','事業内容','business.html', [['business.html','事業一覧'],['business-systems.html','システム開発'],['sales.html','営業代行'],['fieldwork.html','現場の仕事ガイド'],['quality.html','品質管理'],['flow.html','支援の流れ'],['faq.html','よくあるご質問']]],
  ['products','商品','index.html#products-home', [['gate/','CDM&nbsp;GATE（アポ獲得代行）'],['base/','CDM&nbsp;BASE（紹介営業の顧客管理）'],['front/','CDM&nbsp;FRONT（ホームページ・LP制作）'],['manual.html','業務マニュアル作成']]],
  ['cases','支援事例','cases.html', [['cases.html','支援事例一覧'],['case-crm.html','CDM&nbsp;BASEの導入事例'],['case-sales.html','営業代行の事例（サロン開業）'],['case-promotion.html','販促支援の取り組み']]],
  ['company','会社情報','company.html', [['company.html','会社概要'],['history.html','沿革'],['partner.html','パートナー募集'],['meeting/','日程調整（オンライン相談）']]],
  ['news','お知らせ','news.html', [['news.html','お知らせ一覧']]],
  ['recruit','採用情報','recruit.html', [['recruit.html','採用情報'],['careers.html','働く環境・キャリア'],['jobs.html','募集要項']]]
];
const header = p => `<a class="skip-link" href="#main">本文へ移動</a><svg class="svg-defs" aria-hidden="true" focusable="false"><filter id="logo-light" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .93 0 0 0 0 .95 0 0 0 0 .96 -.41 -.81 -.15 0 1.2" result="ink"/><feComposite in="ink" in2="SourceGraphic" operator="in"/></filter></svg><div class="scroll-progress" aria-hidden="true"></div><header class="site-header"><div class="wrap nav"><a class="brand" href="index.html" aria-label="合同会社CDM トップへ"><svg class="header-monogram" viewBox="-24 -24 1348 1500" aria-hidden="true" focusable="false"><use href="assets/brand/cdm-yoko.svg?v=${logoVersion}#mark"/></svg><span class="header-brand-name">合同会社CDM</span></a><div class="nav-actions"><a class="nav-entry" href="business.html"${p.file==='business.html'?' aria-current="page"':''}>事業内容</a><a class="nav-entry nav-product" href="gate/">GATE</a><a class="nav-entry nav-product" href="base/">BASE</a><a class="nav-entry nav-product" href="front/">FRONT</a><a class="nav-book" href="meeting/">無料相談</a><a class="nav-cta" href="contact.html"${p.file==='contact.html'?' aria-current="page"':''}>お問い合わせ</a><button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="メニューを開く"><span class="menu-label">MENU</span><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button></div></div></header><nav id="site-nav" class="main-nav" aria-label="メインナビゲーション"><div class="wrap nav-inner"><ol class="nav-groups"><li class="nav-group" style="--i:0"><span class="nav-index">00</span><a class="nav-main${p.file==='index.html'?' active':''}" href="index.html"${p.file==='index.html'?' aria-current="page"':''}>TOP</a></li>${groups.map(([g,name,url,links],i) => `<li class="nav-group" style="--i:${i+1}"><span class="nav-index">${String(i+1).padStart(2,'0')}</span><a class="nav-main${p.group===g ? ' active' : ''}" href="${url}"${p.file===url ? ' aria-current="page"' : ''}>${name}</a><div class="nav-sub">${links.filter(([u])=>u!==url).map(([u,label])=>`<a href="${u}"${p.file===u?' aria-current="page"':''}>${label}</a>`).join('')}</div></li>`).join('')}</ol><div class="nav-side"><p class="nav-side-label">CONTACT</p><p>システム・営業代行・販促支援・制作のご相談、採用・パートナー連携はこちらから。</p><a class="btn" href="meeting/">日程を選んで相談する${arrow}</a><a class="btn secondary" href="contact.html">お問い合わせ${arrow}</a><p><a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a><br><a href="tel:05055865281">050-5586-5281</a></p></div></div></nav>`;
const footer = () => `<footer class="site-footer compact-footer"><div class="wrap"><div class="footer-top"><a class="brand brand-footer" href="index.html" aria-label="合同会社CDM トップへ"><svg class="brand-logo" viewBox="0 0 4367 1452" aria-hidden="true" focusable="false"><use href="assets/brand/cdm-yoko.svg?v=${logoVersion}#logo"/></svg></a><div class="footer-tagline"><p>現場から、事業を前へ。</p><div class="footer-social"><a href="https://www.instagram.com/cdmlifesupport/" target="_blank" rel="noopener noreferrer">Instagram${arrow}</a><a href="https://lin.ee/u4CAtoE" target="_blank" rel="noopener noreferrer">公式LINE${arrow}</a></div></div></div><details class="footer-map"><summary>サイト内のページ一覧</summary><div class="footer-links">${groups.map(([,name,,links]) => `<div><h2>${name}</h2>${links.map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}</div>`).join('')}</div></details><div class="footer-bottom"><small>© 2026 CDM LLC.</small><div><a href="meeting/">無料相談の予約</a><a href="base/">CDM&nbsp;BASE</a><a href="gate/">CDM&nbsp;GATE</a><a href="front/">CDM&nbsp;FRONT</a><a href="contact.html">お問い合わせ</a><a href="privacy.html">プライバシーポリシー</a><a href="site-policy.html">サイトポリシー</a></div></div></div></footer><a class="back-top" href="#main" aria-label="ページの先頭へ戻る"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 20V5M5 11l7-7 7 7"/></svg></a>`;
const cta = p => {
  const hiring = p.group === 'recruit';
  const headings = {cases:'同じ課題を、相談する。', products:'自社に合う商品を、相談する。'};
  const title = hiring ? '働き方から、相談する。' : headings[p.group] || 'まずは、話してみる。';
  const lead = hiring ? '気になる職種や、稼働できる時間をお知らせください。応募前の質問も受け付けています。' :
    p.ctaLead || (p.group === 'products' ? '商品の提供範囲や、CDM BASEの実画面についてご案内します。' :
      '営業や顧客管理でいまお困りのことを伺い、CDMが担当できるところを一緒に整理します。');
  const actions = hiring ? btn('contact.html?type=採用について#contact-form','採用について問い合わせる') +
    (p.file === 'jobs.html' ? btn('careers.html','働く環境を見る',true) : btn('jobs.html','募集職種を見る',true)) :
    btn('meeting/','日程を選んで相談する') + btn('contact.html','フォームで問い合わせる',true) +
    '<a class="contact-band-line" href="https://lin.ee/u4CAtoE" target="_blank" rel="noopener noreferrer">公式LINEで相談する'+arrow+'</a>';
  return `<section class="contact-band"><div class="wrap"><div class="contact-band-copy"><h2>${title}</h2><p>${lead}</p>${hiring ? '' :
    '<p class="contact-time">オンライン相談　30分 / 60分　代表の岩男が伺います</p>'}</div><div class="contact-band-actions">${actions}</div></div></section>`;
};
const demo = () => `<dialog id="crm-demo" aria-labelledby="demo-title"><div class="demo-head"><h2 id="demo-title">CDM&nbsp;BASEの画面</h2><button type="button" data-close-demo aria-label="画面を閉じる"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></div><div class="demo-body"><p>画面は架空データのデモです。実在のお客様・金額ではありません。実際に触れる画面は、30分の画面見学でご案内します。</p><figure><figcaption>01　ダッシュボード｜営業の数字・売上と粗利の予定</figcaption><img src="assets/base-dashboard.jpg" width="1600" height="1426" loading="lazy" alt="CDM BASEのダッシュボード。アポ数・成約率・紹介率などの営業KPIと、業種別の売上・粗利予定を表示（架空データのデモ）。"></figure><figure><figcaption>02　紹介ツリー｜誰が誰を紹介してくれたか</figcaption><img src="assets/base-tree.jpg" width="1600" height="1222" loading="lazy" alt="CDM BASEの紹介ツリー。紹介でつながった人数、紹介が多い人のランキングを表示（架空データのデモ）。"></figure><p class="demo-direct">画像を大きく表示：<a href="assets/base-dashboard.jpg" target="_blank" rel="noopener">ダッシュボード</a> / <a href="assets/base-tree.jpg" target="_blank" rel="noopener">紹介ツリー</a> ／ <a href="meeting/">30分の画面見学を予約</a></p></div></dialog>`;

for (const [file, p] of Object.entries(pages)) {
  p.file=file;
  const canonical = `${site}/${file==='index.html'?'':file}`;
  const title = file==='index.html' ? '合同会社CDM（シーディーエム）公式サイト｜営業代行・顧客管理・Web制作' : `${seoTitles[file] || p.title}｜合同会社CDM`;
  const showcase = file==='index.html' || file==='products.html';
  const systemDetail = ['website.html','lp.html','manual.html'].includes(file);
  const experience = showcase || systemDetail;
  const experienceAssets = experience ? `<link rel="stylesheet" href="assets/series.css?v=${experienceVersion}"><script defer src="assets/media-state.js?v=${experienceVersion}"></script>${showcase ? `<script defer src="assets/series.js?v=${experienceVersion}"></script>` : ''}${file==='index.html' ? `<link rel="stylesheet" href="assets/home.css?v=${homeVersion}"><script defer src="assets/home.js?v=${homeVersion}"></script>` : ''}` : '';
  const returnMenu = systemDetail ? `<nav class="hub-return" aria-label="目的からサービスを選び直す"><a class="text-link" href="business-systems.html#capabilities"><span aria-hidden="true">←</span> システム開発のサービス一覧</a>${['website.html','lp.html'].includes(file) ? '<a class="text-link" href="front/">CDM FRONTの制作メニューへ</a>' : ''}${file !== 'website.html' ? '<a class="text-link" href="sales.html#capabilities"><span aria-hidden="true">←</span> 営業代行のサービス一覧</a>' : ''}</nav>` : '';
  const hubAssets = p.serviceHub || systemDetail ? `<link rel="stylesheet" href="assets/service-hubs.css?v=${hubVersion}">${p.serviceHub ? `<script defer src="assets/media-state.js?v=${experienceVersion}"></script>` : ''}` : '';
  const opening = serviceCover(file);
  const heading = p.heading || escT(p.title);
  const cover = opening || (!showcase && sectionCover(file,p,heading));
  // 動画（PR・採用）と、3商材・段階の立体図解を置くページ
  const movieAssets = ['index.html','recruit.html','careers.html'].includes(file) ? '<link rel="stylesheet" href="assets/pr-video.css?v=7"><script defer src="assets/pr-video.js?v=3"></script><link rel="stylesheet" href="assets/connect3d.css?v=1"><script defer src="assets/connect3d.js?v=1"></script>' : '';
  const cycleAssets = file === 'business.html' ? `<link rel="stylesheet" href="assets/sales-cycle.css?v=${cycleVersion}"><script defer src="assets/sales-cycle.js?v=${cycleVersion}"></script><script defer src="assets/media-state.js?v=${experienceVersion}"></script>` : '';
  const casePhotoAssets = (p.group==='cases' || file==='index.html') ? `<link rel="stylesheet" href="assets/case-photos.css?v=${photoVersion}">${file!=='index.html' ? `<script defer src="assets/media-state.js?v=${experienceVersion}"></script>` : ''}` : '';
  const group = groups.find(([g]) => g===p.group);
  const guideCrumb = p.guide ? [{name:'現場の仕事ガイド',url:`${site}/fieldwork.html`}] : [];
  const breadcrumbs = file==='index.html' ? [] : [{name:'TOP',url:`${site}/`},...(group && group[2]!==file ? [{name:group[1],url:`${site}/${group[2]}`}] : []),...guideCrumb,...(file==='promotion.html'?[{name:'営業代行',url:site+'/sales.html'}]:[]),{name:p.title,url:canonical}];
  const schema = [...identity(file,plain(title),site+publicPath('/'+file)),...(breadcrumbs.length ? [{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbs.map((b,i)=>({'@type':'ListItem',position:i+1,name:b.name,item:b.url}))}] : []),...(p.schema||[])];
  const hero = file==='index.html' ? '' : `<div class="wrap page-top${opening?' has-service-opening':''}${p.serviceHub?' hub-top':file==='products.html'?' catalog-crumb':''}"><nav class="breadcrumbs" aria-label="パンくずリスト"><ol>${breadcrumbs.map((b,i)=>`<li style="--i:${i}">${i===breadcrumbs.length-1 ? `<span aria-current="page">${escT(b.name)}</span>` : `<a href="${b.url.slice(site.length + 1) || 'index.html'}">${escT(b.name)}</a>`}</li>`).join('')}</ol></nav>${file==='products.html'?'':cover || `<div class="page-hero"><h1>${heading}</h1><p>${p.lead}</p></div>`}${returnMenu}${group && file!=='products.html' && !p.workGuide && !p.serviceHub && !opening ? `<nav class="section-nav" aria-label="${group[1]}のページ">${group[3].map(([url,name])=>`<a href="${url}"${url===file?' aria-current="page"':''}>${name}</a>`).join('')}</nav>` : ''}</div>`;
  const document = `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">${analyticsTag}<meta name="viewport" content="width=device-width, initial-scale=1"><title>${escT(title)}</title><meta name="description" content="${esc(plain(p.description||p.lead.replace(/<[^>]*>/g,'')))}"><meta name="robots" content="${file==='404.html'?'noindex,follow':'index,follow'}"><link rel="canonical" href="${canonical}"><link rel="icon" type="image/png" sizes="500x500" href="/favicon.png?v=cdm"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><meta property="og:type" content="${p.article?'article':'website'}"><meta property="og:site_name" content="合同会社CDM"><meta property="og:title" content="${esc(plain(title))}"><meta property="og:description" content="${esc(plain(p.description||p.lead.replace(/<[^>]*>/g,'')))}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site}/${p.share && p.share.includes('/') ? p.share : `assets/share/${p.share||'cdm'}.png`}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="${themeColor}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Noto+Sans+JP:wght@400;500;700;800;900&family=Shippori+Mincho+B1:wght@700;800&display=swap"><link rel="stylesheet" href="assets/site.css?v=${assetVersion}"><link rel="stylesheet" href="assets/apple.css?v=12"><script src="assets/site.js?v=${assetVersion}" defer></script><script src="assets/track.js?v=${trackVersion}" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/&nbsp;/g," ").replace(/</g,'\\u003c')}</script>${file==='sales.html'?'<link rel="stylesheet" href="assets/sales-method.css">':''}${file==='gate/'?'<link rel="stylesheet" href="assets/gate.css?v='+assetVersion+'">':''}${experienceAssets}${hubAssets}${cover || cycleAssets ? `<link rel="stylesheet" href="assets/editorial.css?v=${coverVersion}">` : ''}${cycleAssets}${movieAssets}${casePhotoAssets}${file==='index.html' || p.workGuide ? `<link rel="stylesheet" href="assets/fieldwork.css?v=${workVersion}">${p.workGuide ? `<script defer src="assets/media-state.js?v=${experienceVersion}"></script>` : ''}` : ''}${file === 'index.html' ? '' : `<link rel="stylesheet" href="assets/interior-polish.css?v=${interiorVersion}">`}<link rel="stylesheet" href="assets/endpaper.css?v=${endpaperVersion}"><link rel="stylesheet" href="assets/wordmarks.css?v=1"></head><body${file === 'index.html' ? '' : ` class="interior-page" data-section="${p.group || 'general'}"`}>${header(p)}<main id="main" tabindex="-1">${hero}${p.body}</main>${p.noCta?'':cta(p)}${footer()}${p.demo?demo():''}</body></html>\n`;
  const formatted = document.replace(/(<\/(?:head|header|main|section|article|div|footer|nav|form|aside|details|h[1-6]|figure|fieldset)>)/g, '$1\n').replace(/(<(?:head|header|main|section|article|div|footer|nav|form|aside|details|h[1-6]|figure|fieldset)\b)/g, '\n$1').replace(/^[ \t]+$/gm, '');
  await writeFile(resolve(root,file),publicDocument(file==='404.html' ? formatted.replace('<meta charset="utf-8">','<meta charset="utf-8"><base href="/">') : formatted,file));
}
// 実際にHTMLを更新した日を使う。履歴のない環境では更新日を推測しない。
function sitemapEntry(file) {
  const source = file.endsWith('/') ? file+'index.html' : file;
  let date = '';
  try {
    date = execFileSync('git',['-C',root,'log','-1','--format=%cs','--',source],{encoding:'utf8'}).trim();
  } catch {}
  return `<url><loc>${site}${publicPath('/'+file)}</loc>${date?`<lastmod>${date}</lastmod>`:''}</url>`;
}
const indexed = new Set(['index.html','company.html','about.html',...Object.keys(pages),'base/','gate/','front/']);
indexed.delete('404.html');
await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...indexed].map(sitemapEntry).join('\n')}
</urlset>\n`);
console.log(`Built ${Object.keys(pages).length} static pages (${assetVersion}).`);
