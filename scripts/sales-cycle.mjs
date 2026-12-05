import {link} from './ui.mjs';

const stages = [
  {key:'gate', name:'アポ獲得', product:'CDM GATE', lead:'会いたい企業と', action:'商談をつくる', next:'ホームページへ',
   work:'商談したい相手の条件を伺い、候補探しから声かけ、日程調整までを担います。',
   handoff:'商談前に会社のホームページを案内し、どんな会社かを知ってもらいます。', url:'gate/', detail:'アポ獲得代行の内容を見る'},
  {key:'site', name:'ホームページ制作', product:'CDM FRONT', lead:'会社の仕事を', action:'ひと目で伝える', next:'商品LPへ',
   work:'会社の仕事、考え方、相談先がひと目で分かるホームページを制作します。',
   handoff:'興味を持った事業から商品別のLPへ。相手が必要な情報を自分で選べます。', url:'website.html', detail:'ホームページ制作の内容を見る'},
  {key:'lp', name:'LP制作', product:'CDM FRONT', lead:'商品の魅力を', action:'申込みにつなぐ', next:'CDM BASEへ',
   work:'一つの商品に絞り、特長、料金、問い合わせ先を順に伝えるページを制作します。',
   handoff:'問い合わせ内容や商談で聞いた質問を、顧客・案件ごとにCDM BASEへ記録します。', url:'lp.html', detail:'LP制作の内容を見る'},
  {key:'base', name:'CDM BASE', product:'顧客・案件管理', lead:'商談の反応を', action:'次の提案に活かす', next:'次のアポ獲得へ',
   work:'紹介元、商談の反応、次に連絡する相手と日付を一つの画面で確認できます。',
   handoff:'反応の良かった相手や響いた伝え方を振り返り、次の声かけと提案に活かします。', url:'base/', detail:'CDM BASEの機能を見る'}
];

// リングの中央で各サービスの成果物を描く。意味は隣の見出しと説明でも伝える。
const scenes = {
  gate:'<span class="cycle-calendar"><i></i></span><span class="cycle-confirm"></span>',
  site:'<span class="cycle-browser"><i class="cycle-masthead"></i><i class="cycle-columns"></i></span>',
  lp:'<span class="cycle-poster"><i class="cycle-product"></i><i class="cycle-cta"></i></span><i class="cycle-pointer"></i>',
  base:'<span class="cycle-board"><i></i><i></i><i></i><b class="cycle-deal"></b></span>'
};

export function salesCycle() {
  const controls = stages.map((s,i)=>`<input class="cycle-radio" id="cycle-${s.key}" type="radio" name="cycle-service" value="${s.key}" aria-controls="cycle-detail-${s.key}" aria-describedby="cycle-summary-${s.key}"${i?'':' checked'}>`).join('');
  const points = stages.map((s,i)=>`<label class="cycle-point point-${s.key}" for="cycle-${s.key}"><span class="cycle-number">0${i+1}</span><strong>${s.name}</strong></label>`).join('');
  const centers = stages.map(s=>`<div data-cycle="${s.key}"><div class="cycle-scene scene-${s.key}">${scenes[s.key]}</div><small>${s.lead}</small><strong>${s.action}</strong></div>`).join('');
  const routes = stages.map((s,i)=>`<span class="cycle-route" data-cycle="${s.key}"><span>${s.name}</span><span class="sr-only">から</span><i class="cycle-route-arrow" aria-hidden="true"></i><strong>${stages[(i+1)%stages.length].name}へ</strong></span>`).join('');
  const panels = stages.map((s,i)=>`<article id="cycle-detail-${s.key}" data-cycle="${s.key}" class="cycle-detail"><div class="cycle-detail-name"><span>0${i+1} / 04</span><h3>${s.name}</h3><small>${s.product}</small></div><p id="cycle-summary-${s.key}">${s.work}</p><p class="cycle-handoff"><strong><span aria-hidden="true">↳</span> ${s.next}</strong>${s.handoff}</p>${link(s.url,s.detail,'cycle-link')}</article>`).join('');
  return `<div class="wrap"><section class="service-opening opening-systems cycle-opening" aria-labelledby="cycle-title"><fieldset class="cycle-control"><legend class="sr-only">営業の循環図でサービスを選ぶ</legend>${controls}
    <div class="opening-text"><p class="opening-label">アポ獲得から顧客管理まで</p><h2 id="cycle-title"><span>商談をつくり、</span><span>次の紹介につなげる。</span></h2>
    <p class="opening-lead">個人事業主・小規模法人の方へ。アポ獲得で商談をつくり、ホームページとLPで会社と商品を伝え、商談で聞いた声はCDM BASEに残して次の提案に活かします。必要なものだけ選べます。</p>
    <div class="cycle-actions">${link('meeting/','30分の相談を予約','cycle-book')}${link('index.html#products-home','商品を見る','opening-primary cycle-index')}</div></div>
    <figure class="opening-figure cycle-figure"><div class="opening-stage cycle-map">
      <div class="cycle-wheel"><div class="cycle-material" data-media-frame><div class="cycle-ribbon"><img src="assets/editorial/cycle-1200.webp" srcset="assets/editorial/cycle-600.webp 600w, assets/editorial/cycle-1200.webp 1200w" sizes="(max-width:720px) 100vw, 580px" width="1200" height="800" alt="" decoding="async" loading="lazy"></div></div>
      <div class="cycle-orbit" aria-hidden="true"></div><div class="cycle-current" aria-hidden="true"></div><div class="cycle-beacon" aria-hidden="true"></div>
      <div class="cycle-verb" aria-hidden="true">${centers}</div>${points}</div>
      </div><figcaption class="cycle-caption">${routes}</figcaption></figure>
    <div class="cycle-panels">${panels}</div></fieldset></section></div>`;
}
