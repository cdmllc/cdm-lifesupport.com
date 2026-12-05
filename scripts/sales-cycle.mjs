import {link} from './ui.mjs';

const stages = [
  {key:'gate', name:'アポ獲得', product:'CDM GATE', verb:'出会う', next:'ホームページへ',
   work:'会いたい相手を絞り、候補探しから声かけ、商談の日程調整までを担います。',
   handoff:'商談前に会社のホームページを案内し、どんな会社かを知ってもらいます。', url:'gate.html', detail:'アポ獲得代行の内容を見る'},
  {key:'site', name:'ホームページ制作', product:'CDM FRONT', verb:'会社を知る', next:'商品LPへ',
   work:'会社の仕事、考え方、相談先がひと目で分かるホームページを制作します。',
   handoff:'興味を持った事業から商品別のLPへ。相手が必要な情報を自分で選べます。', url:'website.html', detail:'ホームページ制作の内容を見る'},
  {key:'lp', name:'LP制作', product:'CDM FRONT', verb:'商品を知る', next:'CDM BASEへ',
   work:'一つの商品に絞り、特長、料金、問い合わせ先を順に伝えるページを制作します。',
   handoff:'問い合わせ内容や商談で聞いた質問を、顧客・案件ごとにCDM BASEへ記録します。', url:'lp.html', detail:'LP制作の内容を見る'},
  {key:'base', name:'CDM BASE', product:'顧客・案件管理', verb:'次に活かす', next:'次のアポ獲得へ',
   work:'紹介元、商談の反応、次に連絡する相手と日付を一つの画面で確認できます。',
   handoff:'反応の良かった相手や響いた伝え方を振り返り、次の声かけと提案に活かします。', url:'systems.html', detail:'CDM BASEの機能を見る'}
];

export function salesCycle() {
  const controls = stages.map((s,i)=>`<input class="cycle-radio" id="cycle-${s.key}" type="radio" name="cycle-service" value="${s.key}" aria-controls="cycle-detail-${s.key}" aria-describedby="cycle-summary-${s.key}"${i?'':' checked'}>`).join('');
  const points = stages.map((s,i)=>`<label class="cycle-point point-${s.key}" for="cycle-${s.key}"><span class="cycle-number">0${i+1}</span><strong>${s.name}</strong></label>`).join('');
  const centers = stages.map(s=>`<span data-cycle="${s.key}">${s.verb}</span>`).join('');
  const panels = stages.map((s,i)=>`<article id="cycle-detail-${s.key}" data-cycle="${s.key}" class="cycle-detail"><div class="cycle-detail-name"><span>0${i+1} / 04</span><h2>${s.name}</h2><small>${s.product}</small></div><p id="cycle-summary-${s.key}">${s.work}</p><p class="cycle-handoff"><strong><span aria-hidden="true">↳</span> ${s.next}</strong>${s.handoff}</p>${link(s.url,s.detail,'cycle-link')}</article>`).join('');
  return `<header class="service-opening opening-systems cycle-opening"><fieldset class="cycle-control"><legend class="sr-only">営業の循環図でサービスを選ぶ</legend>${controls}
    <div class="opening-text"><p class="opening-label">システム開発</p><h1><span>商談の声を、</span><span>次の出会いへ。</span></h1>
    <p class="opening-lead">アポ獲得、ホームページ制作、LP制作、CDM BASE。出会いをつくり、会社と商品を伝え、商談で得た声を次の営業に活かします。</p>
    ${link('#capabilities','4サービスの一覧へ','opening-primary cycle-index')}</div>
    <figure class="opening-figure cycle-figure"><div class="opening-stage cycle-map">
      <div class="cycle-wheel"><div class="cycle-material" data-media-frame><img src="assets/editorial/cycle-1200.webp" srcset="assets/editorial/cycle-600.webp 600w, assets/editorial/cycle-1200.webp 1200w" sizes="(max-width:720px) 100vw, 580px" width="1200" height="800" alt="" decoding="async" fetchpriority="high"></div>
      <div class="cycle-orbit" aria-hidden="true"></div><div class="cycle-beacon" aria-hidden="true"></div><span aria-hidden="true" class="cycle-arrow arrow-top"></span><span aria-hidden="true" class="cycle-arrow arrow-right"></span><span aria-hidden="true" class="cycle-arrow arrow-bottom"></span><span aria-hidden="true" class="cycle-arrow arrow-left"></span>
      <div class="cycle-verb" aria-hidden="true"><small>営業の循環</small><strong>${centers}</strong></div>${points}</div>
      </div><figcaption class="cycle-caption"><span>4つのサービスを選んで役割を見る</span><button class="cycle-play" type="button" hidden aria-pressed="false"><span aria-hidden="true">▶</span> <span data-play-label>一周再生</span></button></figcaption></figure>
    <div class="cycle-panels">${panels}</div></fieldset></header>`;
}
