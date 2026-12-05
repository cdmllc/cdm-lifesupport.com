import {writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve, dirname} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFile, readdir} from 'node:fs/promises';
import {pages} from './content.mjs';
import {serviceCover, sectionCover} from './service-covers.mjs';
import {esc, arrow, btn} from './ui.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const site = 'https://cdm-lifesupport.com';
const stylesheet = await readFile(resolve(root,'assets/site.css'),'utf8');
const experienceHash = createHash('sha256');
for (const asset of ['series.css','series.js','media-state.js']) experienceHash.update(await readFile(resolve(root,'assets',asset)));
const experienceVersion = experienceHash.digest('hex').slice(0,10);
const workVersion = createHash('sha256').update(await readFile(resolve(root,'assets/fieldwork.css'))).digest('hex').slice(0,10);
const hubVersion = createHash('sha256').update(await readFile(resolve(root,'assets/service-hubs.css'))).digest('hex').slice(0,10);
const coverVersion = createHash('sha256').update(await readFile(resolve(root,'assets/editorial.css'))).digest('hex').slice(0,10);
const cycleHash = createHash('sha256');
for (const asset of ['sales-cycle.css','sales-cycle.js']) cycleHash.update(await readFile(resolve(root,'assets',asset)));
const cycleVersion = cycleHash.digest('hex').slice(0,10);
const photoVersion = createHash('sha256').update(await readFile(resolve(root,'assets/case-photos.css'))).digest('hex').slice(0,10);
const homeHash = createHash('sha256');
for (const asset of ['home.css','home.js']) homeHash.update(await readFile(resolve(root,'assets',asset)));
const homeVersion = homeHash.digest('hex').slice(0,10);
const themeColor = stylesheet.match(/--ink:\s*(#[0-9a-f]{6})/i)[1];
const assetVersion = createHash('sha256').update(stylesheet).update(await readFile(resolve(root,'assets/site.js'))).digest('hex').slice(0,10);
// ロゴを差し替えたときに古い画像が残らないよう、ロゴのURLに中身から作った番号を付ける
const logoVersion = createHash('sha256').update(await readFile(resolve(root,'assets/brand/cdm-yoko.svg'))).digest('hex').slice(0,10);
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
  ['business','事業内容','business.html', [['business.html','事業一覧'],['business-systems.html','システム'],['sales.html','営業代行'],['promotion.html','販促支援（催事・量販店）'],['fieldwork.html','現場の仕事ガイド'],['quality.html','品質管理'],['flow.html','支援の流れ'],['faq.html','よくあるご質問']]],
  ['products','商品','products.html', [['products.html','商品一覧'],['systems.html','CDM&nbsp;BASE（紹介営業）'],['website.html','CDM&nbsp;FRONT（ホームページ制作）'],['lp.html','CDM&nbsp;FRONT（LP制作）'],['gate.html','CDM&nbsp;GATE（アポ獲得代行）'],['manual.html','業務マニュアル作成']]],
  ['cases','支援事例','cases.html', [['cases.html','支援事例一覧'],['case-crm.html','CDM&nbsp;BASEの導入事例'],['case-sales.html','営業代行の事例（サロン開業）'],['case-promotion.html','販促支援の取り組み']]],
  ['company','会社情報','company.html', [['company.html','会社概要'],['history.html','沿革'],['partner.html','パートナー募集'],['meeting/','日程調整（オンライン相談）']]],
  ['news','お知らせ','news.html', [['news.html','お知らせ一覧']]],
  ['recruit','採用情報','recruit.html', [['recruit.html','採用情報'],['careers.html','働く環境・キャリア'],['jobs.html','募集要項']]]
];
const header = p => `<a class="skip-link" href="#main">本文へ移動</a><svg class="svg-defs" aria-hidden="true" focusable="false"><filter id="logo-light" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 .93 0 0 0 0 .95 0 0 0 0 .96 -.41 -.81 -.15 0 1.2" result="ink"/><feComposite in="ink" in2="SourceGraphic" operator="in"/></filter></svg><div class="scroll-progress" aria-hidden="true"></div><header class="site-header"><div class="wrap nav"><a class="brand" href="index.html" aria-label="合同会社CDM トップへ"><svg class="header-monogram" viewBox="-24 -24 1348 1500" aria-hidden="true" focusable="false"><use href="assets/brand/cdm-yoko.svg?v=${logoVersion}#mark"/></svg><span class="header-brand-name">合同会社CDM</span></a><div class="nav-actions"><a class="nav-entry" href="business.html"${p.file==='business.html'?' aria-current="page"':''}>事業内容</a><a class="nav-entry" href="products.html"${p.file==='products.html'?' aria-current="page"':''}>商品</a><a class="nav-book" href="meeting/">日程調整</a><a class="nav-cta" href="contact.html"${p.file==='contact.html'?' aria-current="page"':''}>お問い合わせ</a><button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="メニューを開く"><span class="menu-label">MENU</span><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button></div></div></header><nav id="site-nav" class="main-nav" aria-label="メインナビゲーション"><div class="wrap nav-inner"><ol class="nav-groups"><li class="nav-group" style="--i:0"><span class="nav-index">00</span><a class="nav-main${p.file==='index.html'?' active':''}" href="index.html"${p.file==='index.html'?' aria-current="page"':''}>TOP</a></li>${groups.map(([g,name,url,links],i) => `<li class="nav-group" style="--i:${i+1}"><span class="nav-index">${String(i+1).padStart(2,'0')}</span><a class="nav-main${p.group===g ? ' active' : ''}" href="${url}"${p.file===url ? ' aria-current="page"' : ''}>${name}</a><div class="nav-sub">${links.filter(([u])=>u!==url).map(([u,label])=>`<a href="${u}"${p.file===u?' aria-current="page"':''}>${label}</a>`).join('')}</div></li>`).join('')}</ol><div class="nav-side"><p class="nav-side-label">CONTACT</p><p>システム・営業代行・販促支援・制作のご相談、採用・パートナー連携はこちらから。</p><a class="btn" href="meeting/">日程を選んで相談する${arrow}</a><a class="btn secondary" href="contact.html">お問い合わせ${arrow}</a><p><a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a><br><a href="tel:05055865281">050-5586-5281</a></p><p class="no-sales-mini">営業・勧誘・売り込みを目的としたお問い合わせはご遠慮ください。</p></div></div></nav>`;
const footer = () => `<footer class="site-footer compact-footer"><div class="wrap"><div class="footer-top"><a class="brand brand-footer" href="index.html" aria-label="合同会社CDM トップへ"><svg class="brand-logo" viewBox="0 0 4367 1452" aria-hidden="true" focusable="false"><use href="assets/brand/cdm-yoko.svg?v=${logoVersion}#logo"/></svg></a><div class="footer-tagline"><p>現場から、事業を前へ。</p><div class="footer-social"><a href="https://www.instagram.com/cdmlifesupport/" target="_blank" rel="noopener noreferrer">Instagram${arrow}</a><a href="https://lin.ee/u4CAtoE" target="_blank" rel="noopener noreferrer">公式LINE${arrow}</a></div></div></div><details class="footer-map"><summary>サイト内のページ一覧</summary><div class="footer-links">${groups.map(([,name,,links]) => `<div><h2>${name}</h2>${links.map(([url,label])=>`<a href="${url}">${label}</a>`).join('')}</div>`).join('')}</div></details><div class="footer-bottom"><small>© 2026 CDM LLC.</small><div><a href="meeting/">日程調整</a><a href="base/">CDM&nbsp;BASE</a><a href="contact.html">お問い合わせ</a><a href="privacy.html">プライバシーポリシー</a><a href="site-policy.html">サイトポリシー</a></div></div></div></footer><a class="back-top" href="#main" aria-label="ページの先頭へ戻る"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 20V5M5 11l7-7 7 7"/></svg></a>`;
const cta = p => `<section class="contact-band"><div class="marquee" aria-hidden="true"><div class="marquee-track" data-marquee="-1"><span>Let’s talk</span><span>Contact us</span><span>Let’s talk</span><span>Contact us</span></div></div><div class="wrap"><div><h2>次の一歩を、<br class="mobile-break">一緒につくる。</h2><p>${p.ctaLead || (p.group==='products'||p.file==='systems.html'?'商品の提供範囲や料金、CDM&nbsp;BASEの画面見学についてご相談いただけます。':'システム、営業代行、催事・量販店での販促支援のご相談や協業はこちらから。')}30分・60分のオンライン相談は、空いている日時を選んでそのまま予約できます。</p><p class="no-sales-line">※営業・勧誘・売り込みを目的としたお問い合わせはご遠慮ください。</p></div><div class="contact-band-actions">${btn('meeting/','日程を選んで相談する')}${btn('contact.html','フォームで問い合わせる',true)}<a class="contact-band-line" href="https://lin.ee/u4CAtoE" target="_blank" rel="noopener noreferrer">公式LINEで相談する${arrow}</a></div></div></section>`;
const demo = () => `<dialog id="crm-demo" aria-labelledby="demo-title"><div class="demo-head"><h2 id="demo-title">CDM&nbsp;BASEの画面</h2><button type="button" data-close-demo aria-label="画面を閉じる"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></button></div><div class="demo-body"><p>画面は架空データのデモです。実在のお客様・金額ではありません。実際に触れる画面は、30分の画面見学でご案内します。</p><figure><figcaption>01　ダッシュボード｜営業の数字・売上と粗利の予定</figcaption><img src="assets/base-dashboard.jpg" width="1600" height="1426" loading="lazy" alt="CDM BASEのダッシュボード。アポ数・成約率・紹介率などの営業KPIと、業種別の売上・粗利予定を表示（架空データのデモ）。"></figure><figure><figcaption>02　紹介ツリー｜誰が誰を紹介してくれたか</figcaption><img src="assets/base-tree.jpg" width="1600" height="1222" loading="lazy" alt="CDM BASEの紹介ツリー。紹介でつながった人数、紹介が多い人のランキングを表示（架空データのデモ）。"></figure><p class="demo-direct">画像を大きく表示：<a href="assets/base-dashboard.jpg" target="_blank" rel="noopener">ダッシュボード</a> / <a href="assets/base-tree.jpg" target="_blank" rel="noopener">紹介ツリー</a> ／ <a href="meeting/">30分の画面見学を予約</a></p></div></dialog>`;

// .html を付けずに見せるページ（GitHub Pages は /gate で gate.html を返す）。2026-12-05 本人「URLからHTMLを消したい」
const cleanUrls=['gate.html'];
const pretty=f=>cleanUrls.includes(f)?f.replace(/\.html$/,''):f;
const cleanLinks=html=>cleanUrls.reduce((h,f)=>h.replaceAll(`href="${f}"`,`href="${pretty(f)}"`).replaceAll(`href="${f}#`,`href="${pretty(f)}#`),html);
for (const [file, p] of Object.entries(pages)) {
  p.file=file;
  const canonical = `${site}/${file==='index.html'?'':pretty(file)}`;
  const title = file==='index.html' ? '合同会社CDM｜仕組みと現場で営業を支援する' : `${p.title}｜合同会社CDM`;
  const showcase = file==='index.html' || file==='products.html';
  const systemDetail = ['gate.html','website.html','lp.html','systems.html','manual.html'].includes(file);
  const experience = showcase || systemDetail;
  const experienceAssets = experience ? `<link rel="stylesheet" href="assets/series.css?v=${experienceVersion}"><script defer src="assets/media-state.js?v=${experienceVersion}"></script>${showcase ? `<script defer src="assets/series.js?v=${experienceVersion}"></script>` : ''}${file==='index.html' ? `<link rel="stylesheet" href="assets/home.css?v=${homeVersion}"><script defer src="assets/home.js?v=${homeVersion}"></script>` : ''}` : '';
  const returnMenu = systemDetail ? `<nav class="hub-return" aria-label="目的からサービスを選び直す"><a class="text-link" href="business-systems.html#capabilities"><span aria-hidden="true">←</span> システム開発のサービス一覧</a>${file !== 'website.html' ? '<a class="text-link" href="sales.html#capabilities"><span aria-hidden="true">←</span> 営業代行のサービス一覧</a>' : ''}</nav>` : '';
  const hubAssets = p.serviceHub || systemDetail ? `<link rel="stylesheet" href="assets/service-hubs.css?v=${hubVersion}">${p.serviceHub ? `<script defer src="assets/media-state.js?v=${experienceVersion}"></script>` : ''}` : '';
  const opening = serviceCover(file);
  const heading = p.heading || escT(p.title);
  const cover = opening || (!showcase && sectionCover(file,p,heading));
  const cycleAssets = file === 'business-systems.html' ? `<link rel="stylesheet" href="assets/sales-cycle.css?v=${cycleVersion}"><script defer src="assets/sales-cycle.js?v=${cycleVersion}"></script>` : '';
  const casePhotoAssets = (p.group==='cases' || file==='index.html') ? `<link rel="stylesheet" href="assets/case-photos.css?v=${photoVersion}">${file!=='index.html' ? `<script defer src="assets/media-state.js?v=${experienceVersion}"></script>` : ''}` : '';
  const group = groups.find(([g]) => g===p.group);
  const guideCrumb = p.guide ? [{name:'現場の仕事ガイド',url:`${site}/fieldwork.html`}] : [];
  const breadcrumbs = file==='index.html' ? [] : [{name:'TOP',url:`${site}/`},...(group && group[2]!==file ? [{name:group[1],url:`${site}/${group[2]}`}] : []),...guideCrumb,{name:p.title,url:canonical}];
  const schema = [{'@context':'https://schema.org','@type':'Organization',name:'合同会社CDM',url:site,logo:`${site}/assets/cdm-logo.png`,email:'ceo@cdm-lifesupport.com',telephone:'050-5586-5281',foundingDate:'2025-02',address:{'@type':'PostalAddress',addressRegion:'神奈川県',addressLocality:'平塚市',streetAddress:'東八幡2-9-29',addressCountry:'JP'}},...(breadcrumbs.length ? [{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:breadcrumbs.map((b,i)=>({'@type':'ListItem',position:i+1,name:b.name,item:b.url}))}] : []),...(p.schema||[])];
  const hero = file==='index.html' ? '' : `<div class="wrap page-top${opening?' has-service-opening':''}${p.serviceHub?' hub-top':file==='products.html'?' catalog-crumb':''}"><nav class="breadcrumbs" aria-label="パンくずリスト"><ol>${breadcrumbs.map((b,i)=>`<li style="--i:${i}">${i===breadcrumbs.length-1 ? `<span aria-current="page">${escT(b.name)}</span>` : `<a href="${b.url.slice(site.length + 1) || 'index.html'}">${escT(b.name)}</a>`}</li>`).join('')}</ol></nav>${file==='products.html'?'':cover || `<div class="page-hero"><h1>${heading}</h1><p>${p.lead}</p></div>`}${returnMenu}${group && file!=='products.html' && !p.workGuide && !p.serviceHub && !opening ? `<nav class="section-nav" aria-label="${group[1]}のページ">${group[3].map(([url,name])=>`<a href="${url}"${url===file?' aria-current="page"':''}>${name}</a>`).join('')}</nav>` : ''}</div>`;
  const document = `<!doctype html>
<html lang="ja"><head><meta charset="utf-8">${analyticsTag}<meta name="viewport" content="width=device-width, initial-scale=1"><title>${escT(title)}</title><meta name="description" content="${esc(plain(p.description||p.lead.replace(/<[^>]*>/g,'')))}"><meta name="robots" content="${file==='404.html'?'noindex,follow':'index,follow'}"><link rel="canonical" href="${canonical}"><link rel="icon" type="image/png" sizes="500x500" href="/favicon.png?v=cdm"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest"><meta property="og:type" content="${p.article?'article':'website'}"><meta property="og:site_name" content="合同会社CDM"><meta property="og:title" content="${esc(plain(title))}"><meta property="og:description" content="${esc(plain(p.description||p.lead.replace(/<[^>]*>/g,'')))}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site}/${p.share && p.share.includes('/') ? p.share : `assets/share/${p.share||'cdm'}.png`}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="theme-color" content="${themeColor}"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Noto+Sans+JP:wght@400;500;700;800;900&family=Shippori+Mincho+B1:wght@700;800&display=swap"><link rel="stylesheet" href="assets/site.css?v=${assetVersion}"><link rel="stylesheet" href="assets/apple.css?v=12"><script src="assets/site.js?v=${assetVersion}" defer></script><script type="application/ld+json">${JSON.stringify(schema).replace(/&nbsp;/g," ").replace(/</g,'\\u003c')}</script>${file==='sales.html'?'<link rel="stylesheet" href="assets/sales-method.css">':''}${file==='gate.html'?'<link rel="stylesheet" href="assets/gate.css?v='+assetVersion+'">':''}${experienceAssets}${hubAssets}${cover ? `<link rel="stylesheet" href="assets/editorial.css?v=${coverVersion}">` : ''}${cycleAssets}${casePhotoAssets}${file==='index.html' || p.workGuide ? `<link rel="stylesheet" href="assets/fieldwork.css?v=${workVersion}">${p.workGuide ? `<script defer src="assets/media-state.js?v=${experienceVersion}"></script>` : ''}` : ''}</head><body>${header(p)}<main id="main" tabindex="-1">${hero}${p.body}</main>${p.noCta?'':cta(p)}${footer()}${p.demo?demo():''}</body></html>\n`;
  const formatted = document.replace(/(<\/(?:head|header|main|section|article|div|footer|nav|form|aside|details|h[1-6]|figure|fieldset)>)/g, '$1\n').replace(/(<(?:head|header|main|section|article|div|footer|nav|form|aside|details|h[1-6]|figure|fieldset)\b)/g, '\n$1').replace(/^[ \t]+$/gm, '');
  await writeFile(resolve(root,file),file==='404.html' ? cleanLinks(formatted).replace('<meta charset="utf-8">','<meta charset="utf-8"><base href="/">') : cleanLinks(formatted));
}
// 社長の相談室（soudan/）のトップと記事もサイトマップに載せる
// フォルダ型のページ（base/・soudan/）には、そのページの最終コミット日を lastmod として付ける
const lastmod=f=>{try{return execFileSync('git',['-C',root,'log','-1','--format=%cs','--',`${f}index.html`],{encoding:'utf8'}).trim()}catch{return ''}};
const soudanPages=['soudan/',...(await readdir(resolve(root,'soudan/articles'),{withFileTypes:true})).filter(d=>d.isDirectory()).map(d=>`soudan/articles/${d.name}/`).sort()];
await writeFile(resolve(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...new Set([...Object.keys(pages).filter(f=>f!=='404.html'),'base/',...soudanPages])].map(f=>`<url><loc>${site}/${f==='index.html'?'':pretty(f)}</loc>${f.endsWith('/')&&lastmod(f)?`<lastmod>${lastmod(f)}</lastmod>`:''}</url>`).join('')}</urlset>\n`);
console.log(`Built ${Object.keys(pages).length} static pages (${assetVersion}).`);
