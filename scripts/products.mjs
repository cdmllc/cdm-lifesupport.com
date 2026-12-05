import {arrow, btn, link, list, ownerNote, page, paras, related, rows, section} from './ui.mjs';
import {readFileSync} from 'node:fs';
// bodyFile がある商品は、本番で手直しした本文を scripts/body/ の部品から読む（下の scope などは使わない）
const fragment = file => readFileSync(new URL(`./body/${file}`, import.meta.url), 'utf8');

const consult = service => `contact.html?type=${encodeURIComponent('事業のご相談')}&service=${encodeURIComponent(service.replace(/&nbsp;/g,' '))}`;

// Official-site prices are before tax. All product leads stay on this site.
// 2026-12-06 本人指示：サイトには金額を出さない（料金は商談で伝える）。下の price / tax は控えで、ページには表示しない。
export const products = [
  {
    key:'crm', number:'01', label:'CUSTOMER MANAGEMENT', name:'CDM&nbsp;BASE（紹介営業）', url:'base/',
    summary:'一件の紹介を、次の紹介につなげる。紹介元・案件・次にやること・紹介者への報告を1つの画面でつなぎ、月1回の相談で紹介が続く仕組みをつくります。',
    price:'ライト 月10,000円（1名分込み）', tax:'初期費用50,000円、2人目から月1,000円／名（すべて税別）。月払いは最低3か月。'
  },
  {
    key:'website', number:'02', label:'WEBSITE', name:'CDM&nbsp;FRONT（ホームページ制作）', url:'website.html',
    summary:'会社紹介とサービス案内を、スマートフォンでも読みやすい3ページまでのサイトに。',
    price:'50,000円', tax:'税別／税込55,000円',
    lead:'会う前に調べられても、信頼される会社の正面を。「CDM&nbsp;FRONT」のホームページ制作。個人事業主・小規模法人向けに、会社紹介とサービス案内を、スマートフォンでも見やすいホームページに整理します。',
    intro:'「事業を説明できるサイトがほしい」「名刺に載せるページがほしい」という方へ。いただいた原稿と素材をもとに、訪問した人が内容と問い合わせ先を理解しやすい構成にします。',
    scope:['トップ・サービス紹介・会社概要など、日本語で合計3ページまで','1デザイン案、パソコン・スマートフォン対応','ご提供原稿の見出し整理と簡単な文章調整','ページタイトル・説明文・見出し・画像代替文の基本設定','メールや既存の予約・問い合わせ先への導線','合意した構成内の修正2回'],
    deliverables:['HTML/CSS/JavaScriptによる静的サイト一式と使用素材','簡易更新手順書','事前に合意した、対応可能な公開先1か所への設置支援'],
    exclusions:['追加ページ、全面的な構成変更、長文原稿の新規作成','独自フォーム、会員登録、決済・予約機能、CMS・WordPress、翻訳','ドメイン・サーバー・有料素材の実費、納品後の継続保守'],
    prep:['業種・屋号とサイトの目的','希望するページと掲載内容、参考イメージ','使用権のある原稿・ロゴ・写真の有無','公開先の有無と希望時期'],
    caution:'掲載する会社情報・料金などの事実は、お客様に最終確認をお願いします。検索順位や問い合わせ件数を保証するものではありません。',
    cross:{title:'GATEで出会う。<br>FRONTで選ばれる。<br>BASEで育てる。',text:'一度の出会いを、次の紹介へ。ホームページは、見てもらえて初めて働きます。会いたい相手を探してアポを組むところは、アポ獲得代行の「CDM&nbsp;GATE」に任せられます。会う前に調べられても伝わるサイトと組み合わせると、商談がスムーズになります。'}
  },
  {
    key:'lp', number:'03', label:'LANDING PAGE', name:'CDM&nbsp;FRONT（LP制作）', url:'lp.html',
    summary:'商品・サービスの説明から問い合わせ先まで、1ページにまとめたLPを制作します。',
    price:'30,000円', tax:'税別／税込33,000円',
    lead:'「CDM&nbsp;FRONT」のLP制作。商品やサービスの魅力と、問い合わせ・申込みまでの流れを、スマートフォン対応の1ページにまとめます。',
    intro:'新サービスの紹介、資料請求、イベント案内などに。誰に何を伝え、次に何をしてほしいかを整理してから制作します。',
    scope:['日本語のLP1ページ・8セクションまで','1デザイン案、パソコン・スマートフォン対応','ご提供情報をもとにした見出し・短い説明文の調整','既存の申込み先・問い合わせ先へのボタン設置','ページタイトル・説明文・見出しの基本設定','合意した構成内の修正2回'],
    deliverables:['HTML/CSS/JavaScriptによる静的LP一式と使用素材','簡単な編集手順','事前に合意した、対応可能な公開先1か所への設置支援'],
    cross:{title:'GATEで出会う。<br>FRONTで選ばれる。<br>BASEで育てる。',text:'一度の出会いを、次の紹介へ。LPは、商談のあとに送る資料としても使えます。その商談の相手探しとアポ取りは、アポ獲得代行の「CDM&nbsp;GATE」に任せられます。'},
    exclusions:['9セクション目以降、追加ページ、長文セールスコピーの新規作成','撮影・取材、広告運用、アクセス解析運用、A/Bテスト','独自フォーム、決済・予約機能、CMS、サーバー・ドメイン等の実費'],
    prep:['商品・サービスと想定するお客様','LPの目的、掲載したい情報と申込み先','参考イメージ、原稿・画像の有無','公開先の有無と希望時期'],
    caution:'効果・実績・比較表現は確認できる資料に基づいて掲載します。売上・成約率などの成果を保証するものではありません。'
  },
  {
    key:'gate', number:'04', label:'APPOINTMENT SETTING', name:'CDM&nbsp;GATE（アポ獲得代行）', url:'gate/',
    summary:'小規模事業者や個人事業主向けの商材を扱う方に特化。相手探し・声かけ・日程調整まで、アポ取りをまるごと代行します。月平均20アポが目安で、標準条件では月5アポを保証します。',
    price:'1アポ1,500円〜', tax:'初期費用0円。詳しくは無料相談で。',
    heading:'会いたい相手に、<br class="mobile-break">会いに行くだけ。',
    lead:'アポ獲得の代行サービス「CDM GATE」。探す・声をかける・日程を組む。その面倒は、ぜんぶCDMが。',
    description:'会いたい相手に、会いに行くだけ。アポ獲得の代行サービス「CDM GATE」。小規模事業者や個人事業主向けの商材を扱う方に特化し、相手探し・声かけ・日程調整までCDMが代行。月平均20アポが目安。標準条件で月5アポを保証し、届かない月は届くまで続けます。まずは30分の無料相談から。'
  },
  {
    key:'manual', number:'05', label:'OPERATIONS GUIDE', name:'業務マニュアル作成', url:'manual.html',
    summary:'メモや既存資料を、引き継ぎや新人説明に使える手順書へ整理します。',
    price:'制作まで40,000円〜', tax:'分析30,000円＋成果物10,000円〜（税別）。合計で税込44,000円〜。', bodyFile:'manual.html',
    lead:'業務の再現性を一緒に見つけ、誰にでもできるところまで一緒に落とし込みます。',
    intro:'「説明が担当者任せになっている」「同じ質問が繰り返される」。そんな業務を、目的・準備物・手順・確認事項が分かる形にまとめます。',
    scope:['1業務を対象としたA4換算10ページまでの手順書','元資料は合計5,000字または10ページ程度まで','目次、目的、担当、準備物、手順、確認事項の整理','ご提供画像10点までの配置とチェックリスト1点','合意した内容の修正2回'],
    deliverables:['編集可能なWordファイル（docx）','確認・配布用のPDF','本文に含むチェックリスト'],
    exclusions:['現地取材や実作業の代行、動画撮影、長時間音声の文字起こし','外国語翻訳、法務・医療・安全に関する専門監修','新しい業務の追加、元資料やページ数の大幅な増加'],
    prep:['対象業務と読む人、利用目的','元資料の種類と分量、必要ページ数','掲載する画像の利用権限','機密情報を除いた資料と希望時期'],
    caution:'資料から確認できない手順は推測で補いません。実際の業務との整合は、お客様の確認を経て仕上げます。'
  }
];

export const productRail = () => `<div class="product-rail">${products.map(item => `<a href="${item.url}"><span>${item.number}</span><strong>${item.name}</strong>${arrow}</a>`).join('')}</div>${link('index.html#products-home','ほかの商品を見る')}`;

export function productList() {
  const groups = [
    {id:'gate', keys:['gate']},
    {id:'front', keys:['website','lp']},
    {id:'base', keys:['crm']},
    {id:'manual', keys:['manual']}
  ];
  const rows = groups.map(({id,keys},index) => {
    const items = keys.map(key=>products.find(item=>item.key===key));
    const item = items[0];
    const front = id==='front';
    const heading = front ? '<a href="front/">CDM&nbsp;FRONT（ホームページ・LP制作）</a>' : `<a href="${item.url}">${item.name}</a>`;
    const summary = front ? '会社の事業や相談先を案内するホームページと、一つの商品に関心を持った方を問い合わせへつなぐLPを制作します。' : item.summary;
    const actions = front
      ? link(items[0].url,'ホームページ制作を見る') + '<div id="guide-lp">'+link(items[1].url,'LP制作を見る')+'</div>'
      : link(item.url,'詳しく見る');
    return `<article class="product-row" id="guide-${id}"><div class="product-row-id"><span>0${index+1}</span><span>${front?'Web制作':item.label}</span></div><div class="product-row-main"><h3>${heading}</h3><p>${summary}</p></div><div class="product-row-price">${actions}</div></article>`;
  });
  return `<div class="product-list">${rows.join('')}</div>`;
}

const detailPage = item => page(item.name,item.lead,item.bodyFile ? fragment(item.bodyFile).replace('<!-- 運営者 -->', ownerNote('無料相談は代表の岩男が直接伺います。会いたい相手と今の営業の状況を聞いたうえで、どんな相手にどれくらい会えそうかをお伝えします。')) :
  section('このサービスで整えること',`<div class="prose">${paras([item.intro])}</div>`)+
  section('基本プランに含む内容',`${list(item.scope)}<p class="note">料金は、作業範囲・素材・公開環境などを伺ったうえでご案内します。範囲外の作業は、着手前に別途お見積もりします。</p>`,{id:'scope',tone:'soft'})+
  (item.key==='lp' ? section('パソコンとスマホで見る制作例',`<figure class="sample-devices" data-media-frame><picture><source media="(max-width:720px)" srcset="assets/company/hero-landing-small.webp?v=2"><img src="assets/company/hero-landing-wide.webp?v=2" width="1500" height="860" alt="CDM BASEの紹介ページをパソコンとスマホで開いた画面。" loading="lazy"></picture><figcaption>CDM BASEの販売ページ。商品説明から料金・申込みまでを1ページにまとめています。 <a href="base/">実際のページを見る →</a></figcaption></figure>`,{id:'lp-example'}) : '')+
  section('納品物と対象外',`<div class="product-detail-grid"><div><h3>納品物</h3>${list(item.deliverables)}</div><div><h3>基本プランに含まない内容</h3>${list(item.exclusions)}</div></div><p class="note">${item.caution}</p>`)+
  section('ご相談から納品まで',rows([['事前相談',`${item.prep.join('、')}を伺います。`],['範囲と条件の確認','仕様、作業範囲、費用、納期、納品方法をすり合わせます。'],['制作・確認','合意した内容に沿って制作し、表示・動作・記載内容を確認します。'],['修正・納品','合意した範囲内で修正し、最終確認後に納品します。']]),{tone:'soft'})+
  // HP・LPから CDM GATE（アポ獲得代行）へつなぐ欄。2026-12-05 本人「HPとLPの制作にも繋げたいね」
  (item.cross ? section(item.cross.title,`<div class="product-contact"><div><p>${item.cross.text}</p></div><div class="product-contact-actions">${btn('gate/','CDM&nbsp;GATEを見る',true)}</div></div>`,{tone:'soft'}) : '')+
  section('まずは、内容をお聞かせください。',`<div class="product-contact"><div><p>公式サイトのお問い合わせフォームから、${item.prep.join('、')}を分かる範囲でお知らせください。商品名を選んだ状態でフォームを開きます。</p><p>ご相談内容を確認し、対応範囲・費用・納期をご案内します。条件にご納得いただいてから制作を進めます。</p></div><div class="product-contact-actions">${btn(consult(item.name),`${item.name}を問い合わせる`)}</div></div><p class="note">制作にはAIを補助的に活用します。納品内容を確認し、掲載情報や業務上の事実はお客様にも最終確認をお願いします。</p>${related([['index.html#products-home','ほかの商品を見る'],['flow.html','ご相談の流れ']])}`),
  'products', {...(item.heading?{heading:item.heading}:{}), ...(item.description?{description:item.description}:{}), ...(item.key==='gate'?{share:'gate'}:{})});

export const productPages = Object.fromEntries(products.filter(item => !['crm','gate'].includes(item.key)).map(item => [item.url,detailPage(item)]));
