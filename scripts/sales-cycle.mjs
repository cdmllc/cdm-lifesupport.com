import {link} from './ui.mjs';

const stages = [
  {key:'gate', name:'アポ獲得', product:'CDM GATE', lead:'会いたい企業と', action:'商談をつくる', next:'ホームページへ',
   work:'商談したい相手の条件を伺い、候補探しから声かけ、日程調整までを担います。',
   handoff:'商談前に会社のホームページを案内し、どんな会社かを知ってもらいます。', url:'gate.html', detail:'アポ獲得代行の内容を見る'},
  {key:'site', name:'ホームページ制作', product:'CDM FRONT', lead:'会社の仕事を', action:'ひと目で伝える', next:'商品LPへ',
   work:'会社の仕事、考え方、相談先がひと目で分かるホームページを制作します。',
   handoff:'興味を持った事業から商品別のLPへ。相手が必要な情報を自分で選べます。', url:'website.html', detail:'ホームページ制作の内容を見る'},
  {key:'lp', name:'LP制作', product:'CDM FRONT', lead:'商品の魅力を', action:'申込みにつなぐ', next:'CDM BASEへ',
   work:'一つの商品に絞り、特長、料金、問い合わせ先を順に伝えるページを制作します。',
   handoff:'問い合わせ内容や商談で聞いた質問を、顧客・案件ごとにCDM BASEへ記録します。', url:'lp.html', detail:'LP制作の内容を見る'},
  {key:'base', name:'CDM BASE', product:'顧客・案件管理', lead:'商談の反応を', action:'次の提案に活かす', next:'次のアポ獲得へ',
   work:'紹介元、商談の反応、次に連絡する相手と日付を一つの画面で確認できます。',
   handoff:'反応の良かった相手や響いた伝え方を振り返り、次の声かけと提案に活かします。', url:'systems.html', detail:'CDM BASEの機能を見る'}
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
  const panels = stages.map((s,i)=>`<article id="cycle-detail-${s.key}" data-cycle="${s.key}" class="cycle-detail"><div class="cycle-detail-name"><span>0${i+1} / 04</span><h2>${s.name}</h2><small>${s.product}</small></div><p id="cycle-summary-${s.key}">${s.work}</p><p class="cycle-handoff"><strong><span aria-hidden="true">↳</span> ${s.next}</strong>${s.handoff}</p>${link(s.url,s.detail,'cycle-link')}</article>`).join('');
  return `<header class="service-opening opening-systems cycle-opening"><fieldset class="cycle-control"><legend class="sr-only">営業の循環図でサービスを選ぶ</legend>${controls}
    <div class="opening-text"><p class="opening-label">システム開発</p><h1><span>商談をつくる。</span><span>次の提案を磨く。</span></h1>
    <p class="opening-lead">会いたい企業に声をかけ、ホームページで会社を、LPで商品を伝える。商談で聞いた声はCDM BASEに残し、次に会う相手や提案を考えます。</p>
    ${link('#capabilities','4サービスの一覧へ','opening-primary cycle-index')}</div>
    <figure class="opening-figure cycle-figure"><div class="opening-stage cycle-map">
      <div class="cycle-wheel"><div class="cycle-material" data-media-frame><div class="cycle-ribbon"><img src="assets/editorial/cycle-1200.webp" srcset="assets/editorial/cycle-600.webp 600w, assets/editorial/cycle-1200.webp 1200w" sizes="(max-width:720px) 100vw, 580px" width="1200" height="800" alt="" decoding="async" fetchpriority="high"></div></div>
      <div class="cycle-orbit" aria-hidden="true"></div><div class="cycle-current" aria-hidden="true"></div><div class="cycle-beacon" aria-hidden="true"></div><span aria-hidden="true" class="cycle-arrow arrow-top"></span><span aria-hidden="true" class="cycle-arrow arrow-right"></span><span aria-hidden="true" class="cycle-arrow arrow-bottom"></span><span aria-hidden="true" class="cycle-arrow arrow-left"></span>
      <div class="cycle-verb" aria-hidden="true">${centers}</div>${points}</div>
      </div><figcaption class="cycle-caption"><span>サービスを選んで役割を見る</span><div class="cycle-actions"><button class="cycle-play" type="button" hidden aria-pressed="false"><span aria-hidden="true">▶</span> <span data-play-label>一周再生</span></button><button class="cycle-motion" type="button" hidden><span aria-hidden="true">Ⅱ</span> <span data-motion-label>動きを止める</span></button></div></figcaption></figure>
    <div class="cycle-panels">${panels}</div></fieldset></header>`;
}
