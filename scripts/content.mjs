import {readFileSync} from 'node:fs';
import {page,section,paras,list,split,rows,columns,related,link,btn,arrow,serviceCards,services,strengths,values,caseCards,cases,newsRows,news,faq,faqItems,numbers,messageExcerpt,flow,radar} from './ui.mjs';
import {catalogHero} from './series.mjs';
import {companyHero, homeNews} from './company-hero.mjs';
import {fieldPages, fieldEntry, directory} from './fieldwork.mjs';
import {productList,productPages,productRail} from './products.mjs';
// 2026-11-14の新デザイン化で本番を直接手直ししたページは、本文を scripts/body/ の部品から読む
const fragment = file => readFileSync(new URL(`./body/${file}`, import.meta.url), 'utf8');

const consult = (type, service = '') => `contact.html?type=${encodeURIComponent(type)}${service ? `&service=${encodeURIComponent(service.replace(/&nbsp;/g,' '))}` : ''}`;
const caseEnquiry = service => consult('事業のご相談', service) + '#contact-form';
const caseConcerns = [
  {title:'管理の負担を減らしたい', text:'顧客・案件の情報や次の対応日を、まとめて管理したい方へ。', service:'CDM BASE（紹介営業）', label:'CDM BASEについて相談する'},
  {title:'新しいお客様に届けたい', text:'見込み客の探し方、最初の声かけ、商談の進め方を相談したい方へ。', service:'営業代行', label:'営業代行について相談する'},
  {title:'販売現場を強くしたい', text:'催事や量販店のスタッフ配置、当日の接客・商談を任せたい方へ。', service:'販促支援', label:'販促支援について相談する'}
];
const caseConsultation = section(link(caseEnquiry(), '自社の課題に合わせて相談する', 'case-consult-title'),
  `<div class="case-consult-grid">${caseConcerns.map(({title,text,service,label}) => `
    <a class="case-consult-card" href="${caseEnquiry(service)}">
      <h3>${title}</h3><p>${text}</p><span>${label}${arrow}</span>
    </a>`).join('')}</div>
    ${related([['business-systems.html','システム開発の詳細'],['sales.html','営業代行の詳細'],['promotion.html','販促支援の詳細']])}`,
  {id:'case-consultation',tone:'soft'});
const businessLinks = [['business-systems.html','システム'],['sales.html','営業代行'],['promotion.html','販促支援（催事・量販店）']];
const recruitLinks = [['recruit.html','採用情報'],['careers.html','働く環境・キャリア'],['jobs.html','募集要項']];
const jobs = `<div class="job-grid">
<article><span class="small-label">INTERNSHIP</span><h3>営業インターン</h3><p>営業の基礎を身につけ、就職活動で語れる実践経験を積みたい学生の方へ。顧客へのアプローチから提案まで、習熟度に応じて挑戦できます。</p><dl><dt>業務</dt><dd>新規開拓・アポイント獲得・営業活動の補助</dd><dt>働き方</dt><dd>フルリモート可</dd><dt>報酬</dt><dd>成果報酬制</dd><dt>ステップアップ</dt><dd>商談・クローザー業務への挑戦</dd></dl>${link(consult('採用について'),'インターンについて相談')}</article>
<article><span class="small-label">CONTRACT</span><h3>業務委託</h3><p>営業案件、または量販店・催事会場での販促案件。案件により、完全成果報酬または日給制の働き方があります。</p><dl><dt>完全成果報酬の営業案件</dt><dd>フルリモート可</dd><dt>日給制の販促案件</dt><dd>日給13,000円〜の案件あり</dd><dt>昇格後の報酬例</dt><dd>日給15,000円以上</dd><dt>稼働場所</dt><dd>日給制は量販店・催事会場など</dd></dl>${link(consult('採用について'),'業務委託について相談')}</article>
<article><span class="small-label">FULL-TIME</span><h3>正社員</h3><p>クローザーとして継続的に成果を出し、チームや事業の成長に関わりたい方へ。実務経験と意欲を踏まえて役割を相談します。</p><dl><dt>業務</dt><dd>商談・クロージング・案件管理・チーム運営</dd><dt>給与例</dt><dd>月給28万円〜</dd><dt>稼働例</dt><dd>月20日</dd><dt>キャリア</dt><dd>リーダー・プロジェクト責任者など</dd></dl>${link(consult('採用について'),'正社員について相談')}</article>
</div><p class="note">掲載条件は募集・案件の例です。実際の業務、報酬、稼働日、勤務場所、契約・雇用条件は、案件・経験・評価によって異なります。募集状況を確認のうえ、面談時に最終条件を提示します。</p>`;
const careerSteps = [['営業の基礎を身につける','商材理解、ヒアリング、顧客対応、活動記録。まずは現場で必要な基本を習得します。'],['自分で成果を出す','アポイント、商談、クロージングへと担当範囲を広げ、行動と結果を振り返ります。'],['人を育て、チームを動かす','身につけた方法を共有し、後輩の育成や現場・チームの運営に取り組みます。'],['プロジェクト・事業を担う','成果と意欲に応じて、プロジェクトや事業部の立ち上げへ。子会社代表を任せるキャリアも視野に入れています。']];
const companyData = `<dl class="company-data"><div><dt>会社名</dt><dd>合同会社CDM</dd></div><div><dt>法人番号</dt><dd><a href="https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=2021003015576">2021003015576</a></dd></div><div><dt>インボイス登録番号</dt><dd><a href="https://www.invoice-kohyo.nta.go.jp/regno-search/detail?selRegNo=2021003015576">T2021003015576</a></dd></div><div><dt>代表社員</dt><dd>岩男 大輝</dd></div><div><dt>設立</dt><dd>2025年2月</dd></div><div><dt>所在地</dt><dd>神奈川県平塚市東八幡2-9-29</dd></div><div><dt>事業内容</dt><dd>システム販売／営業代行／販促支援</dd></div><div><dt>電話番号</dt><dd><a href="tel:05055865281">050-5586-5281</a></dd></div><div><dt>メール</dt><dd><a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a></dd></div><div><dt>公式LINE</dt><dd><a href="https://lin.ee/sDyfTJl" target="_blank" rel="noopener noreferrer">公式LINEからお問い合わせ</a></dd></div></dl>`;
const lineUrl = 'https://lin.ee/u4CAtoE';
const partnerFaq = [
  ['費用はかかりますか？','登録料・研修費・商材の購入など、パートナーさんにご負担いただく費用はありません。'],
  ['報酬はどうなっていますか？','成果に応じた報酬です。金額は商材と関わり方（トスアップ型・クロージング型）によって違うので、面談で個別にご説明します。'],
  ['個人でも大丈夫ですか？','個人事業主の方も法人の方も大丈夫です。'],
  ['住んでいる地域は関係ありますか？','全国どこからでも大丈夫です。面談もオンラインです。'],
  ['本業と並行できますか？','はい。いまのお客様との接点を生かす形で始められます。']
];
const history = `<ol class="timeline"><li><time>2025.02</time><div><h3>合同会社CDM 設立</h3><p>企業の営業・販売活動を支援する会社として設立。</p></div></li><li><time>2025</time><div><h3>営業・販売支援事業を開始</h3><p>新規開拓の営業活動や、量販店・催事会場での販売現場を支援。</p></div></li><li><time>2026</time><div><h3>システム販売事業を開始</h3><p>CRMなど、顧客・案件・入金・タスクの管理を支えるシステムの提案・販売へ展開。</p></div></li><li><time datetime="2026-09-28">2026.09</time><div><h3>コーポレートサイトをリニューアル</h3><p>事業詳細、会社紹介、支援の流れ、採用情報などのページを拡充。</p></div></li><li><time datetime="2026-11">2026.11</time><div><h3>顧客管理「CDM&nbsp;BASE」の案内を開始</h3><p>紹介で仕事を回す人向けの顧客管理を、自社開発・月額制で提供。オンライン相談の日程調整ページも公開。</p></div></li></ol>`;
const noSales = `<div class="no-sales-notice" role="note"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></svg><div><strong>営業・勧誘のご連絡はお断りしています</strong><p>営業・勧誘・売り込みを目的としたお問い合わせはご遠慮ください。返信いたしません。</p><p>パートナー連携のご相談は、種別「パートナー連携」からお送りください。</p></div></div>`;
const contactForm = `${noSales}<div class="type-grid">${['事業のご相談','採用について','パートナー連携','その他'].map(t=>`<a href="#contact-form" data-contact-type="${t}">${t}${arrow}</a>`).join('')}</div><div class="form-layout"><div><form id="contact-form" class="contact-form"><fieldset class="form-fields" disabled aria-label="お問い合わせ内容">
<div class="field wide"><label for="category">お問い合わせ種別<span class="required">必須</span></label><select id="category" name="category" required><option>事業のご相談</option><option>採用について</option><option>パートナー連携</option><option>その他</option></select></div>
<div class="field wide"><label for="service">ご相談サービス<span class="required">任意</span></label><select id="service" name="service"><option value="">選択してください</option>${['CDM&nbsp;BASE（紹介営業）','CDM&nbsp;FRONT（ホームページ制作）','CDM&nbsp;FRONT（LP制作）','CDM&nbsp;GATE（アポ獲得代行）','業務マニュアル作成','営業代行','販促支援','その他'].map(name=>`<option>${name}</option>`).join('')}</select></div>
<div class="field"><label for="company">会社名<span class="required">任意</span></label><input id="company" name="company" autocomplete="organization" maxlength="150"></div>
<div class="field"><label for="name">お名前<span class="required">必須</span></label><input id="name" name="name" autocomplete="name" required maxlength="100"></div>
<div class="field"><label for="email">メールアドレス<span class="required">必須</span></label><input id="email" name="email" type="email" autocomplete="email" required maxlength="200"></div>
<div class="field"><label for="phone">電話番号<span class="required">任意</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>
<div class="field wide"><label for="message">お問い合わせ内容<span class="required">必須</span></label><textarea id="message" name="message" rows="7" maxlength="3000" required aria-describedby="message-help"></textarea><p id="message-help" class="note">相談したい業務や現在の課題、希望する時期などをお知らせください。採用の場合は、希望する働き方・経験・稼働可能日をご記入ください。</p></div>
<label class="form-privacy"><input type="checkbox" name="consent" required><span><a href="privacy.html" target="_blank" rel="noopener">プライバシーポリシー</a>を確認し、同意します。</span></label>
<div class="form-actions"><button class="btn" type="submit">入力内容を確認する${arrow}</button><p>このフォームから直接送信はされません。確認後にメールアプリを開き、最後にメールアプリで送信してください。入力内容はこのサイトに保存されません。</p></div>
</fieldset></form><noscript><p class="note">フォームの内容確認にはJavaScriptが必要です。直接 <a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a> へメールいただくか、公式LINEをご利用ください。</p></noscript><section id="mail-review" class="review" tabindex="-1" aria-label="メール内容の確認" hidden><h3>メール内容を確認</h3><pre id="mail-preview"></pre><p>まだ送信されていません。「メールアプリを開く」でメールを作成し、内容を確認してメールアプリから送信してください。</p><div class="actions"><a id="mail-link" class="btn">メールアプリを開く${arrow}</a><button id="edit-mail" class="btn secondary" type="button">入力を修正</button><button id="copy-mail" class="btn secondary" type="button">内容をコピー</button></div><p id="copy-status" class="copy-status" role="status"></p></section></div><aside class="contact-aside"><h3>メール・LINEでも<br>ご相談いただけます。</h3><p class="no-sales-mini">営業・勧誘・売り込みを目的としたご連絡は、メール・電話・LINEでもお断りしています。</p><p>メールアプリが設定されていない場合は、宛先と確認画面の本文をコピーして、ご利用のメールから送信してください。</p><p><a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a></p><p>電話：<a href="tel:05055865281">050-5586-5281</a></p><a class="btn secondary" href="https://lin.ee/sDyfTJl" target="_blank" rel="noopener noreferrer">公式LINEで相談する${arrow}</a><p class="note">送信後は、メールまたはLINEにて内容を確認いたします。返信時期はご相談内容・稼働状況によって異なります。</p></aside></div>`;
const serviceDetail = (title, tasks, prep, scenes) => section('売り場でお任せいただける業務',rows(tasks),{id:'retail-scope'})+section('ご相談の多い場面',columns(scenes),{tone:'soft'})+section('開始前に整理すること',split('目的・役割・条件を揃える',paras(['どこまでを担当し、何を成果として確認するか。実行前に認識を揃えることが、動きやすい現場につながります。','一律の方法を当てはめるのではなく、商材・対象顧客・現在の体制に合わせて支援内容を組み立てます。']),list(prep)))+section('ご相談から改善まで',rows(flow.slice(0,3)),{tone:'soft'})+section('関連ページ',related([['flow.html','支援の流れ'],['quality.html','品質管理'],['faq.html','よくあるご質問'],[consult('事業のご相談'),`${title}について相談`]]));

export const pages = {
...fieldPages,
'index.html':page("合同会社CDM","仕組みと現場で営業を支援する、合同会社CDMの公式サイト。システム、営業代行、催事・量販店での販促支援をご紹介します。アポ獲得代行「CDM GATE」とLP制作「CDM FRONT」の支援内容・料金もご覧いただけます。",companyHero()+fragment("index.html").replace('<!-- 現場の仕事ガイド -->',directory(true)).replace('<!-- お知らせ -->',homeNews()),null,{noCta:true}),

'about.html':page('CDMについて','システム・営業代行・販促支援。事業の成果に直結する現場を、実行と改善で支えるパートナーです。',
section('成果が生まれる「現場」をつくる。',`<div class="prose">${paras(['どれだけ優れた商品やサービスでも、届ける仕組みがなければ顧客には届きません。','CDMは、業務管理・営業活動・販売現場という、事業の成果に直結する領域を支援しています。','情報が整理され、担当者が次の営業活動に移れる。','その一つひとつを改善し、企業が継続的に成果を生み出せる状態をつくることが、私たちの仕事です。'])}</div>`)+
section('三つの事業で、営業を支える。',columns([['整える｜システム','顧客、案件、入金、タスクを整理。必要な情報を確認し、次の対応を決めやすくします。'],['売る｜営業代行','見込み顧客との接点をつくり、課題を聞き、提案へつなぐ。営業の各工程を実際に動かします。'],['届ける｜販促支援','量販店・催事会場で商品やサービスをわかりやすく伝え、納得して選べる販売現場を支えます。']])+related(businessLinks),{tone:'soft'})+
section('提案から、実行と改善へ。',rows([['現状を知る','課題だけでなく、現在の業務、担当者、顧客接点、管理方法を確認します。'],['役割を決める','必要な工程と担当範囲を整理し、目標、条件、共有方法をすり合わせます。'],['動かして、整える','現場で実行し、状況を確認。続けやすい方法へ改善していきます。']])+related([['philosophy.html','理念・行動指針'],['message.html','代表メッセージ'],['company.html','会社概要']]))),

'philosophy.html':page('理念・行動指針','成果が生まれ続ける現場をつくる。CDMが大切にする考え方と、日々の行動の基準をご紹介します。',
section('MISSION',`<p class="statement">成果が生まれ続ける現場をつくる。</p><p>一時的な成果ではなく、継続して成果を生み出せる営業・販売・業務体制をつくる。</p>`)+
section('VISION',`<p class="statement">挑戦する企業と人が、<br>正しく報われる社会へ。</p><p>企業の挑戦と、現場で働く一人ひとりの行動が、成果と成長につながる環境を目指します。</p>`,{tone:'dark'})+
section('VALUES｜5つの行動指針',rows(values)+related([['strength.html','私たちの強み'],['careers.html','働く環境・キャリア']]))),

'message.html':page('代表メッセージ','代表社員・岩男大輝より。丁寧な積み重ねを、成果と長く続く信頼へ。',
section('小さな積み重ねが、大きな成果をつくる。',`<div class="prose">${paras(['営業という仕事に携わる中で、私は何度も「成果は突然生まれるものではない」と感じてきました。','一件電話すること。<br>一人のお客様と向き合うこと。<br>昨日より一つ改善すること。','そうした小さな行動の積み重ねによって、結果は変わっていきます。合同会社CDMも同じです。','私たちはまだ若い会社です。だからこそ、会社の規模や歴史だけで評価していただこうとは考えていません。','一つひとつの仕事に真剣に向き合い、結果と信頼を積み重ねることで、「CDMに任せてよかった」と思っていただける会社をつくっていきます。','若い会社だからこそ、速く動く。<br>小さな組織だからこそ、一つひとつの仕事に責任を持つ。','いただいた仕事に、誠実に結果で応える会社であり続けます。'])}<p class="signature">合同会社CDM<br>代表社員　岩男 大輝</p></div>`)+
section('営業を楽しみ、信頼を積み重ねる。',`<div class="prose">${paras(['私は個人事業主として5年間、営業に携わり、その経験をもとに合同会社CDMを立ち上げました。株式会社Talent Pathの役員として、人材領域にも取り組みを広げています。','CDMでは、営業を単に厳しい仕事として捉えるのではなく、工夫し、成長し、楽しむ姿勢を大切にしています。','取引先・お客様・スタッフが互いに向き合い、目先の数字だけにとらわれず、誰もが続けやすく、成果に向かって走り続けられる環境を整えていきます。','営業の基礎を学びたい方、実践経験を積みたい方、将来自分で事業を立ち上げたい方へ。成果と意欲に応じて、事業部の立ち上げや子会社代表など、事業を任せるキャリアも視野に入れています。','向上心のある仲間と、一緒に成長していきましょう。'])}${link('recruit.html','採用情報を見る')}</div>`,{tone:'soft'})),

'strength.html':page('私たちの強み','現場経験を行動へ。人の力を仕組みへ。実行と改善を積み重ねる5つの強み。',
section('現場を動かす、5つの力。',rows(strengths),{tone:'dark'})+
section('3つの事業を、同じ現場目線で。',split('部分だけでなく、つながりを見る。',paras(['営業の成果は、アプローチだけで決まりません。提案の進め方、販売現場の体制、対応状況を把握する情報にも左右されます。','CDMは営業・販促・業務管理を、実際の担当者が動きやすいかという視点で考えます。']),list(['営業活動と、商談後の進捗共有をつなぐ','販売スタッフの動きと、現場の振り返りをつなぐ','案件・タスクと、次に取るべき行動をつなぐ']))+related([['business.html','事業内容'],['quality.html','品質管理'],['flow.html','支援の流れ']]))),

'business.html':page("事業内容","システム、営業代行、催事・量販店での販促支援。新規のお客様に出会うところから、その後の案件管理まで支援します。",fragment("business.html"),"business"),

'business-systems.html':page('システム開発','商談をつくる。商品の魅力を伝える。顧客とのつながりを育てる。営業のどこを整えたいかに合わせて、CDMのサービスを選べます。',fragment('business-systems.html')+fieldEntry('operations'),'business',{serviceHub:true}),
'sales.html':page("営業代行","商材を理解し、営業の仕組みをつくり、まずはCDMが運用します。実際の商談で得た知見を整理し、御社のチームに引き継ぎます。",fragment("sales-services.html")+fragment("sales.html")+fieldEntry("sales"),"business",{serviceHub:true}),

'promotion.html':page('催事・量販店での販促支援','量販店・商業施設・催事会場で、商品やサービスの魅力を届ける。接客から商談、現場運営まで支援します。',
serviceDetail('販促支援',[
['会場・商材の理解','販売場所のルール、商品の特徴、来場されるお客様、説明すべき条件を確認します。'],
['接客・お声がけ','お客様の状況を伺い、必要な情報をわかりやすくお伝えします。会場ルールとお客様の意向を尊重して対応します。'],
['商談・クロージング','商品・サービスの価値と契約条件を説明し、お客様が納得して選べる提案を行います。'],
['スタッフ育成・現場運営','商材理解、接客の進め方、役割分担、当日の情報共有など、現場が動くための体制を整えます。'],
['販売状況の共有・改善','現場での反応と販売状況を振り返り、説明方法や運営を見直します。']
],['会場の所在地・開催日・稼働時間','商品・サービスと販売条件','必要人数と担当する役割','会場の運営ルール・研修要件','報告方法・日給等の条件'],[['量販店で販売を支えたい','常設・期間限定の店頭業務など、販売場所と必要な役割を確認して支援を検討します。'],['催事を運営したい','会場でのお声がけから商談・運営まで、開催条件と体制に合わせてご相談いただけます。'],['スタッフの対応を揃えたい','説明すべき内容と業務の流れを整理し、スタッフ間の共有・育成につなげます。']])+
section('現場経験を、商材に合わせて活かす。',`<div class="prose">${paras(['通信関連を含む販売現場での経験を活かし、お客様との会話、条件の説明、商談へのつなぎ方を考えます。','特定の商材だけを前提とするのではなく、商品の内容、会場条件、必要な知識を確認したうえで対応可否をご案内します。'])}${link('case-promotion.html','販促支援の取り組みを見る')}</div>`,{tone:'soft'})+fieldEntry('promotion'),'business',{serviceHub:true}),

'systems.html':page('システム販売','自社開発の「CDM&nbsp;BASE」を提供。紹介元・案件・次にやること・紹介者への報告を1つの画面でつなぎ、一件の紹介を次の紹介につなげます。',
section('一件の紹介を、次の紹介につなげる。',split('紹介してくれた人に、「その後」を返す仕組み。',paras(['紹介してくれた人へのお礼や経過の報告が遅れると、その人からの次の紹介は出にくくなります。顧客情報は表計算シート、紹介はLINE、次の連絡は頭の中、と分かれていると、ここが一番漏れます。','CDM&nbsp;BASEは、紹介元・案件・次にやること・紹介者への報告を1つの画面でつなぐ道具と、月1回の相談（希望者）で、紹介が続く仕組みを一緒につくるサービスです。CDM自身が、営業・ライフラインの仕事で2026年9月から使いながら改善しています。']),`<div class="screen-media" data-media-frame><img src="assets/base-dashboard.jpg" width="1600" height="1426" alt="CDM BASEのダッシュボード画面（架空データのデモ）" loading="lazy"></div><button class="text-link" data-open-demo type="button">画面をもっと見る${arrow}</button><p class="note">画面は架空データのデモです。</p>`))+
section('できること',rows([['紹介のつながりがたどれる','誰が誰を紹介してくれたかをツリーで表示。紹介が多い人もすぐ分かります。'],['紹介者への報告を忘れない','「紹介してくれた人に経過を伝える」を、案件ごとの次の行動として期限つきで残せます。'],['次の連絡を放っておかない','「また連絡します」を期限つきのやることに。期限が近いもの・過ぎたものが上に出ます。'],['入金の遅れを知らせる','案件ごとの入金予定と未入金を管理し、遅れているものを目立たせます。'],['あなたの仕事の言葉で使える','項目・ステータス・報酬の計算方法を、今のやり方に合わせて初期設定します。'] ]),{id:'base-functions',tone:'soft'})+
section('80秒でわかる、CDM&nbsp;BASE。',`<figure class="base-shot base-movie"><video controls playsinline preload="none" poster="assets/cdm-base-intro-poster.jpg" width="1920" height="1080"><source src="assets/cdm-base-intro.mp4" type="video/mp4"><a href="assets/cdm-base-intro.mp4">紹介動画を開く</a></video><figcaption>音が出ます。画面はデモ環境の架空データです。</figcaption></figure>`)+
section('紹介者・代理店を抱える会社の方へ',split('紹介者に「その後」が見える。だから、次も紹介してくれる。',paras(['誰の紹介で何件決まったか、紹介料はいくらか。表計算やLINEで追っていると、計算の間違いや「あの件どうなった？」が紹介者の信頼を下げます。','CDM&nbsp;BASEでは、紹介者・代理店ごとの画面で、本人がお客様を登録し、送った紹介の状況・成約日・紹介料を確かめられます（見えるのは自分が送った分だけ）。手数料は1件いくら・売上の何％など、紹介者ごとの決め方で計算します。']),`<p class="note">紹介者・代理店向けの画面は、人数や手数料の決め方を伺ってから、導入の範囲と料金を個別にご提案します。</p>`))+
section('料金',`<div class="crm-plans"><article><p class="small-label">MONTHLY</p><h3>ライトプラン</h3><p class="crm-price">月額 <strong>10,000円</strong><br>（税別・1名分込み）</p><p>2人目から1名につき月1,000円（税別）。月払いは最低3か月です。1社ずつ専用の環境で、業種に合わせた初期設定は代行します。</p></article><article><p class="small-label">SUPPORT</p><h3>使い方の相談</h3><p class="crm-price"><strong>月1回</strong><br>担当者と定例面談</p><p>担当者と、次に誰に・いつ・何を伝えるかを振り返ります。岩男との面談条件は商品ページでご確認ください。</p></article></div><p class="note">ライト1名・月払いの場合、初期費用55,000円と初月利用料11,000円で、初回のお支払いは66,000円です。最低3か月の合計は88,000円です（いずれも税込）。人数・支払方法ごとの総額は<a href="base/apply/">お申し込み画面</a>で確認できます。</p>${btn('base/','CDM&nbsp;BASEを詳しく見る')}`,{id:'base-price'})+
section('まずは30分、画面を見てみませんか。',`<div class="product-contact"><div><p>オンラインで実際の画面を触っていただきながら、今の管理のしかたを伺い、抜けている所を一緒に見つけます。面談だけでも大丈夫です。</p><p>日程調整ページから、空いている30分・60分の枠を選んでご予約ください。</p></div><div class="product-contact-actions">${btn('meeting/','30分の画面見学を予約')}${btn(consult('事業のご相談','CDM&nbsp;BASE（紹介営業）'),'フォームで問い合わせる',true)}</div></div>${related([['base/','CDM&nbsp;BASEの詳細'],['case-crm.html','紹介営業の活用イメージ'],['products.html','商品・料金一覧']])}`,{tone:'soft'}),'business',{demo:true}),

'products.html':page('商品・料金','個人事業主・小規模法人向け。CRM、ホームページ、LP、アポ獲得代行、業務マニュアルの内容と料金をご案内します。',
catalogHero()+section('5商品の内容と料金',productList()+`<p class="note">CDM BASEの初期費用・支払総額は<a href="base/apply/">お申し込み画面</a>で確認できます。制作の追加作業は、着手前にお見積もりします。</p>`,{id:'series-guide',intro:'まず必要なものを一緒に整理します。掲載の基本範囲を超える場合は、内容を伺ってからお見積もりします。'})+
section('ご相談から納品まで',rows([['商品・課題を選ぶ','現在の管理方法や、作りたいものを大まかにお知らせください。どの商品が合うか分からない段階でもご相談いただけます。'],['仕様と条件を確認','対象業務、納品範囲、素材、利用環境、費用、納期を確認します。CDM BASEのミニ・ライトは、<a href="base/">製品の実画面と料金</a>を確認し、そのままお申し込みいただけます。紹介営業フルサポートは個別にご相談ください。'],['お見積もり・お申込み','制作・業務支援はお問い合わせフォームからご連絡ください。ご相談内容に合わせて、お見積もりをご案内します。'],['制作・受入確認','表示・動作・記載内容を確認し、合意した範囲内の修正を経て納品します。']])+btn(consult('事業のご相談'),'商品について相談する'),{tone:'soft'}),'products'),
...productPages,

'cases.html':page("支援事例","システム・営業代行・販促支援で、どのような業務を支えるか。取り組みの内容と活用イメージをご紹介します。",fragment("cases.html")+caseConsultation,"cases"),

'case-promotion.html':page('量販店・催事会場での販促支援','CDMが会場と商材に合わせてスタッフの役割を決め、当日は声かけ・商品説明・商談を担当します。終了後はお客様の反応を振り返り、次の接客に活かします。',
section('販売現場の課題',`<div class="prose">${paras(['開催場所やお客様の流れによって、接客や説明の進め方は変わります。人員の確保だけでなく、商材理解、役割分担、当日の情報共有が重要です。','CDMでは、通信関連を含む量販店・催事会場での経験をもとに、接客・商談・クロージングや現場運営を支援します。'])}</div>`)+
section('支援する業務',rows([['準備','商品と販売条件、会場ルールを確認。担当する役割と当日の進め方を共有します。'],['実行','接客、お声がけ、商談、クロージングを、合意した範囲で担当します。'],['共有・改善','現場での反応や課題を共有し、説明の仕方や配置・動きを振り返ります。']]),{tone:'soft',id:'retail-work'})+
section('ご相談時に伺いたいこと',list(['会場の所在地と開催日程','商材と販売条件、必要な研修','必要人数と担当する業務','会場での運営・管理の役割','報酬条件、成果の確認方法'])+related([['promotion.html','販促支援の詳細'],[caseEnquiry('販促支援'),'販促支援を相談']]),{intro:'こちらは支援内容の紹介です。特定案件の成果や売上向上を保証するものではありません。'}),'cases',{caseCover:{label:'販促支援 ／ 催事・量販店', headline:'催事の売り場で、<wbr>声かけから商談まで。', photo:'retail', alt:'量販店の催事ブースで商品を案内するスタッフ', caption:'催事売り場のイメージ（生成画像）', links:[['#retail-work','現場で担当する業務を見る']]}}),

'case-sales.html':page('サロン開業の集客を支援した事例','開業直後のオーナーと、どんなお客様に何を伝えるかを整理。CDMが新規のお客様へのアプローチを支援し、開業初月に10名が来店しました。',fragment('case-sales.html'),'cases',{
  caseCover:{label:'営業代行 ／ サロン開業', headline:'開業したサロンの、<wbr>新規集客を支援。', photo:'case-salon', alt:'鏡と施術用の椅子が並ぶサロンの店内', caption:'サロン店内のイメージ写真', links:[['#salon-work','集客支援の流れを見る']]}
}),

'case-crm.html':page('CDM&nbsp;BASEの導入事例','企業ではCDM BASEで案件ごとの次回対応日を見えるようにしました。ジムでは経営者と人脈を整理し、紹介者にお礼を伝える時期を一緒に決めました。',fragment('case-crm.html'),'cases',{
  demo:true, caseCover:{label:'システム ／ CDM BASE導入事例', headline:'案件と紹介を、<wbr>CDM&nbsp;BASEで管理。', photo:'case-gym', alt:'ラックに並ぶパーソナルジムのダンベル', caption:'パーソナルジムのイメージ写真', links:[['#company-story','企業の案件管理'],['#gym-story','ジムの紹介営業']]}
}),

'numbers.html':page('数字で見るCDM','2025年2月設立。システム販売・営業代行・販促支援の3領域から、現場と事業を支援します。',
section('CDMの現在',numbers(),{tone:'accent-band'})+
section('数字の先にある、仕事。',columns([['2025年2月に設立','営業の現場経験をもとにスタートした若い会社です。'],['3つの事業領域','システム、営業代行、販促支援を通じて、現場の課題に向き合います。'],['積み重ねを大切に','会社の規模ではなく、一つひとつの仕事と信頼を積み重ねる姿勢を大切にしています。']])+related([['company.html','会社概要'],['history.html','沿革'],['business.html','事業内容']])),'company'),

'quality.html':page('品質管理・コンプライアンス','条件を明確にし、ルールを守り、状況を共有する。安心して継続できる現場づくりのために大切にしていること。',
section('実行の前に、認識を揃える。',rows([['業務・契約条件の明確化','業務範囲、役割、報酬発生条件、契約期間、報告方法を事前に確認します。曖昧な条件のまま実行を始めないことを大切にします。'],['商材・運営ルールの確認','商品・サービスの説明内容、会場ルール、顧客対応上の注意点を確認し、担当者に共有します。'],['状況の報告・課題の共有','実施した活動と現場の課題を共有し、気づきや懸念があれば確認と改善につなげます。'],['情報の取り扱い','個人情報や業務情報は、必要な目的・範囲に限定して取り扱う方針です。取り扱い条件は案件ごとに確認します。'],['誠実な顧客対応','お客様の意向と理解を尊重し、誤解を招く説明や、実態と異なる成果の提示を避けます。']]))+
section('事業ごとに確認すること',columns([['システム','機能範囲、利用権限、データの管理、保守・サポート、契約終了時の取り扱いを確認します。'],['営業代行','顧客情報の扱い、連絡方法、営業権限、商談・契約の確認手順、報告方法を揃えます。'],['販促支援','販売条件、会場ルール、担当業務、研修、当日の連絡・判断の体制を揃えます。']]),{tone:'soft'})+
section('方針・ご相談',related([['privacy.html','プライバシーポリシー'],['flow.html','支援の流れ'],[consult('事業のご相談'),'業務条件について相談']])), 'business'),

'flow.html':page('支援の流れ','お問い合わせから、ヒアリング・ご提案・支援開始・改善まで。合意した条件と役割に沿って進めます。',
section('6つのステップ',rows(flow))+
section('ご相談時にあると、話が進みやすい情報。',columns([['営業代行','商材、対象顧客、現在の営業方法、依頼したい工程、希望する開始時期。'],['販促支援','会場、日程、商材、必要人数、担当してほしい業務、現在の運営体制。'],['システム販売','現在の管理方法、困っていること、必要な管理項目、利用人数、希望する導入時期。']]),{tone:'soft'})+
section('まだ整理できていなくても、ご相談ください。',paras(['すべての情報が揃っている必要はありません。現在困っていることや、実現したい状態から一緒に整理します。契約前に費用と支援範囲を確認し、合意した内容で進めます。'])+related([['faq.html','よくあるご質問'],[consult('事業のご相談'),'事業について相談']])), 'business'),

'faq.html':page('よくあるご質問','事業のご依頼、CRM、採用、働き方、パートナー連携について、よくいただくご質問にお答えします。',section('ご相談の前に',faqItems())+section('個別の条件は、お気軽にご相談ください。',paras(['商材や地域、希望時期、稼働条件、システム要件に応じて、ご案内する内容は異なります。現在の課題や希望をお知らせください。'])+btn('contact.html','お問い合わせ'),{tone:'soft'}),'business',{schema:[{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}]}),

'company.html':page('会社概要','合同会社CDMの会社情報。オンラインで全国に対応し、システム販売・営業代行・販促支援を展開しています。',section('基本情報',companyData,{id:'company'})+section('CDMを知る',related([['history.html','沿革'],['numbers.html','数字で見るCDM'],['message.html','代表メッセージ'],['partner.html','パートナー募集']]),{tone:'soft'}),'company'),
'history.html':page('沿革','営業の現場経験をもとにスタートしたCDM。営業・販売支援から業務システムへ、支援する領域を広げています。',section('CDMの歩み',history)+section('これからも、現場から。',paras(['一つひとつの仕事に真剣に向き合い、実行と改善を積み重ねる。会社の若さをスピードに変え、長くお付き合いいただける会社を目指します。'])+related([['philosophy.html','理念・行動指針'],['business.html','事業内容']]),{tone:'soft'}),'company'),

'news.html':page('お知らせ','CDMの会社情報、サービス、採用に関するお知らせを掲載しています。',section('最新のお知らせ',`<div class="filter-bar" role="group" aria-label="お知らせのカテゴリ">${['ALL','CORPORATE','SERVICE','RECRUIT','PRESS RELEASE'].map((c,i)=>`<button type="button" data-news-filter="${c}" aria-pressed="${i===0}">${c}</button>`).join('')}</div>${newsRows()}<p id="news-empty" class="empty-state" hidden>このカテゴリのお知らせは、現在ありません。</p><p id="news-status" class="note" role="status">3件のお知らせを表示しています。</p>`),'news'),

'news-base.html':page('顧客管理「CDM&nbsp;BASE」と日程調整ページを公開しました','紹介で仕事を回す人の顧客管理「CDM&nbsp;BASE」のご案内ページと、オンライン相談の日程調整ページを公開しました。',section('2026年11月11日',`<article class="prose"><div class="article-meta"><time datetime="2026-11-11">2026.11.11</time><span>SERVICE</span></div>${paras(['自社開発の顧客管理「CDM&nbsp;BASE」のご案内ページを公開しました。お客さん・紹介・案件・入金をひとつの画面にまとめ、紹介のつながりや紹介率、入金の遅れをすぐ確認できます。','あわせて、オンライン相談の日程調整ページを公開しました。30分・60分の空いている枠から、ご都合のよい日時を選んでご予約いただけます。CDM&nbsp;BASEの画面見学のほか、事業のご相談や協業のお話にもご利用ください。'])}${related([['base/','CDM&nbsp;BASEのご案内'],['meeting/','日程調整ページ'],['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),
'news-renewal.html':page('コーポレートサイトをリニューアルしました','事業・会社・採用の情報を整理し、必要な内容にたどり着きやすいサイトへリニューアルしました。',section('2026年9月28日',`<article class="prose"><div class="article-meta"><time datetime="2026-09-28">2026.09.28</time><span>CORPORATE</span></div>${paras(['合同会社CDMのコーポレートサイトをリニューアルしました。','TOPはロゴと事業紹介を中心としたシンプルな構成にし、詳しい情報は各ページへ整理しました。システム販売・営業代行・販促支援の詳細、会社紹介、品質管理、支援の流れ、よくあるご質問などをご覧いただけます。','採用情報では、インターン・業務委託・正社員の働き方と、キャリアのイメージをご紹介しています。','お問い合わせは、メール作成フォームと公式LINEから受け付けています。今後も、内容を更新しながらCDMの取り組みをお伝えしていきます。'])}${related([['about.html','CDMについて'],['business.html','事業内容'],['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),
'news-services.html':page('3事業の詳細ページを公開しました','システム販売・営業代行・販促支援の対応業務と、支援の進め方を掲載しました。',section('2026年9月28日',`<article class="prose"><div class="article-meta"><time datetime="2026-09-28">2026.09.28</time><span>SERVICE</span></div>${paras(['システム販売・営業代行・販促支援の各サービスページを公開しました。','営業代行では、新規開拓からアポイント獲得、商談・クロージング、活動管理・改善まで、支援する工程をご紹介しています。','販促支援では、量販店・催事会場での接客、商談、スタッフ育成、現場運営の内容をご紹介しています。','システム販売では、CRMなどで管理する顧客・案件・入金・タスクと、導入前に確認する内容を掲載しています。CRMの画面イメージ2点もボタンからご覧いただけます。'])}${related([...businessLinks,['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),
'news-recruit.html':page('採用情報・募集要項を更新しました','営業インターン・業務委託・正社員の情報と、働く環境・キャリアのページを公開しました。',section('2026年9月28日',`<article class="prose"><div class="article-meta"><time datetime="2026-09-28">2026.09.28</time><span>RECRUIT</span></div>${paras(['CDMの採用情報を更新し、働く環境・キャリアと募集要項のページを公開しました。','業務委託には完全成果報酬の営業案件と日給制の販促案件があり、完全成果報酬の営業案件ではフルリモートが可能です。','営業の基礎を学びたい方、実践経験を積みたい方、将来事業を立ち上げたい方からのご相談をお待ちしています。','応募前のご相談も受け付けています。希望する働き方、経験、稼働可能日を添えて、メールまたは公式LINEからお問い合わせください。'])}${related([...recruitLinks,['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),

'recruit.html':page('採用情報','営業の基礎を学ぶ。実践経験を積む。将来、事業をつくる。向上心のある仲間と、現場で成長する環境です。',
section('実力をつけるなら、実際の現場へ。',`<div class="prose">${paras(['営業は、丁寧な積み重ねが成果につながる仕事です。商材を理解し、お客様の話を聞き、提案し、昨日より一つ改善する。実際の経験を通じて力をつけていきます。','CDMでは、年齢や肩書きだけでなく、成果と成長を大切にします。営業を前向きに楽しみながら、チームで学び、役割を広げていきましょう。'])}${btn('jobs.html','募集要項を見る')}</div>`)+
section('こんな方と、働きたい。',list(['営業の基礎を学び、実務で力をつけたい方','就職活動で語れる、具体的な経験を積みたい方','成果と改善に向き合い、自分の市場価値を高めたい方','チームを動かす仕事や、人の育成に挑戦したい方','将来、自分で事業を立ち上げたい方']),{tone:'soft'})+
section('働き方の選択肢',jobs)+
section('成長のステップ',rows(careerSteps)+related([['careers.html','働く環境・キャリア'],['jobs.html','募集要項'],[consult('採用について'),'採用について相談']]),{tone:'soft'}),'recruit'),

'careers.html':page('働く環境・キャリア','基礎を学び、自分で成果を出し、チームや事業を担う。実務の習熟度と意欲に合わせて、役割を広げます。',
section('現場で学び、振り返り、次へ。',columns([['営業を前向きに楽しむ','ただ数をこなすだけでなく、お客様を理解し、提案を工夫する。その改善と成長を楽しむ姿勢を大切にしています。'],['行動と成果で向き合う','活動の内容と結果を確認し、できたことと次の課題を整理。肩書きだけでなく、実際の成長を見ていきます。'],['一人で抱え込まない','商材や対応方法を共有し、現場で起きた課題を相談する。続けやすい環境を一緒に整えます。']]))+
section('キャリアのイメージ',rows(careerSteps),{tone:'soft'})+
section('働き方と役割の考え方',`<div class="prose">${paras(['インターン・業務委託・正社員の選択肢があります。完全成果報酬の営業案件ではフルリモートが可能です。一方、日給制の販促案件は、量販店・催事会場での稼働が中心になります。','どの役割へ、どの時期に進むかは、一律ではありません。商材理解、顧客対応、成果、チームへの関わりなどを踏まえて相談します。','成果と意欲に応じて、事業部設立や子会社代表など、事業を任せるキャリアも視野に入れています。昇格や独立を自動的に保証するものではありません。'])}${related([['jobs.html','募集要項'],[consult('採用について'),'希望するキャリアを相談']])}</div>`),'recruit'),

'jobs.html':page('募集要項','インターン・業務委託・正社員。希望する働き方と経験に合わせてご相談ください。最終条件は面談時に提示します。',
section('募集ポジション',jobs)+
section('応募・相談の流れ',rows([['お問い合わせ','希望するポジション、経験、稼働できる日数・時間、希望する働き方をお知らせください。'],['面談・条件確認','仕事内容、案件、報酬・雇用条件、勤務場所、開始時期を説明し、双方の希望を確認します。'],['参加・業務開始','条件に合意した後、商材や担当業務を確認し、実務の習熟度に合わせて開始します。']]),{tone:'soft'})+
section('応募前の相談も歓迎します。',paras(['「未経験でもできるか知りたい」「リモートの条件を聞きたい」「まずは話を聞いてみたい」でも大丈夫です。確認したいことを添えてご連絡ください。'])+btn(consult('採用について'),'採用について問い合わせる')+related([['careers.html','働く環境・キャリア'],['faq.html','よくあるご質問']])),'recruit'),

'partner.html':page('パートナー募集','取次パートナー（代理店）のご相談を受け付けています。光回線・電気・ガスなど、新生活のライフラインを一緒に取り次ぐパートナーを全国で募集しています。',
section('関わり方を選べます。',`<div class="columns two">${[['トスアップ型','お客様をCDMにつないでいただく形です。そのあとのご案内はCDMが行います。'],['クロージング型','ご案内からお申込みまで、ご自身で担当していただく形です。']].map(([title,text])=>`<article><h3>${title}</h3><p>${text}</p></article>`).join('')}</div><p class="note">どちらの形が合うかは、面談でご相談しながら決められます。</p>`,{intro:'いまのお仕事やお客様との接点に合わせて、2つの形から選べます。'})+
section('取り扱う分野',`<div class="prose">${paras(['光回線・電気・ガスなど、新生活に必要なライフラインの商材を取り扱っています。複数の事業者の商材があり、詳しくは面談でご説明します。'])}</div>`,{tone:'soft'})+
section('安心して始めていただくために',list(['登録料・研修費・商材の購入など、ご負担いただく費用はありません','全国対応です。面談はオンラインで行います','個人事業主の方も、法人の方もご相談いただけます'])+`<p class="note">報酬などの条件は、商材と関わり方によって異なるため、面談で個別にご説明します。</p>`)+
section('面談までの流れ',rows([['公式LINEかフォームでご連絡','公式LINEの「面談を予約する」か、お問い合わせフォームからご連絡ください。'],['日程の調整','平日13時〜23時で、ご都合のいい日時を伺います。'],['オンライン面談（30分）','Google Meetで、仕組みや条件を個別にご説明します。'],['ご検討','持ち帰ってご検討ください。その場で契約をお願いすることはありません。']]),{tone:'soft'})+
section('よくある質問',faqItems(partnerFaq))+
section('会社情報',companyData,{tone:'soft'})+
section('ご相談はこちらから',`<div class="prose">${paras(['公式LINEから、仕組みやよくある質問を見られます。話を聞いてみたい方は「面談を予約する」からどうぞ。LINEを使わない方は、お問い合わせフォームからご連絡ください。'])}</div><div class="actions"><a class="btn" href="${lineUrl}" target="_blank" rel="noopener noreferrer">公式LINEで相談する${arrow}</a>${btn(consult('パートナー連携'),'フォームで問い合わせる',true)}</div><p class="note">※クロージング型で光回線を取り扱う場合、電気通信事業法の届出が必要になることがあります。面談でご案内します。</p>`)+
section('そのほかの事業連携',`<div class="prose">${paras(['営業・販促会社、システム会社、案件をお持ちの企業など、取次以外の連携のご相談も受け付けています。会社・事業の概要と、希望する連携の内容をお知らせください。'])}</div>`+`<p class="note">${link(consult('パートナー連携'),'事業連携について相談')}</p>`,{tone:'soft'}),'company',{heading:'新生活のライフライン取次を、<br class="mobile-break">一緒に。'}),

'contact.html':page('お問い合わせ','事業のご相談、採用、パートナー連携など。メール作成フォーム、メール、公式LINEからご相談いただけます。',section('ご相談内容を<br class="mobile-break">お知らせください。',contactForm),'contact',{noCta:true}),

'privacy.html':page('プライバシーポリシー','合同会社CDMは、お問い合わせや事業活動を通じてお預かりする個人情報を、適切に取り扱うことを大切にしています。',section('個人情報の取り扱い',`<div class="prose"><p class="policy-date">制定：2026年9月28日／改定：2026年10月8日</p><h2>1. 取得する情報</h2><p>お問い合わせ、採用へのご応募、お取引に関するご連絡などの際に、氏名、会社名、メールアドレス、電話番号、ご相談内容その他ご本人から提供いただく情報を取得することがあります。</p><h2>2. 利用目的</h2>${list(['お問い合わせへの回答と、必要なご連絡','サービスのご提案、契約、業務の実施・管理','採用に関する連絡と、選考・条件の確認','パートナー連携の検討と、お取引の管理'])}<h2>3. 管理と第三者への提供</h2><p>取得した情報は、利用目的に必要な範囲で取り扱い、漏えい・紛失・不正利用の防止に努めます。ご本人の同意がある場合や法令に基づく場合などを除き、個人情報を第三者に提供しません。業務を委託する場合は、必要な範囲を確認し、適切な管理を行うよう努めます。</p><h2>4. このサイトのお問い合わせフォーム</h2><p>フォームは、入力内容をもとにお客様のメールアプリでメールを作成する方式です。フォームの確認ボタンだけでCDMへ送信されることはなく、入力内容をこのサイトに保存することもありません。メールアプリで送信された内容を、CDMがお問い合わせの対応に利用します。</p><h2>5. アクセス解析・外部サービス</h2><p>当サイトでは、利用状況の把握とサイト改善のために、Google LLCが提供するGoogle アナリティクス4（GA4）を利用しています。GA4はCookie等を使用し、閲覧したページ、アクセス日時、参照元、端末・ブラウザに関する情報などを収集します。お問い合わせフォームに入力された氏名、メールアドレス、ご相談内容をアクセス解析のために送信することはありません。広告のパーソナライズには利用しません。</p><p>Googleによるデータの取り扱いについては、<a href="https://policies.google.com/technologies/partner-sites">Googleのサービスを使用するサイトやアプリから収集した情報の使用</a>をご確認ください。ブラウザのCookie設定や<a href="https://tools.google.com/dlpage/gaoptout?hl=ja">Google アナリティクス オプトアウト アドオン</a>により、情報の収集を制限できます。</p><p>公式LINEなどの外部サービスへ移動した場合は、各サービスのプライバシーポリシーや利用条件もご確認ください。このサイトから外部サービスへのリンクを開く際は、ご自身の判断でご利用ください。</p><h2>6. 開示・訂正・削除等のご相談</h2><p>お預かりした個人情報の開示、訂正、削除、利用停止などのご相談は、下記窓口へご連絡ください。ご本人の確認を行い、適用される法令と情報の取り扱い状況に応じて対応いたします。</p><h2>7. お問い合わせ窓口</h2><p>合同会社CDM<br>神奈川県平塚市東八幡2-9-29<br>メール：<a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a><br>電話：<a href="tel:05055865281">050-5586-5281</a></p><h2>8. 方針の見直し</h2><p>業務内容や関連する法令の変更などに応じて、本方針を見直すことがあります。変更後の内容はこのページに掲載します。</p></div>`),'policy',{noCta:true}),

'site-policy.html':page('サイトポリシー','合同会社CDMのコーポレートサイトをご利用いただく際のご案内です。',section('サイトのご利用について',`<div class="prose"><h2>掲載情報について</h2><p>掲載内容は正確な情報の提供に努めていますが、サービス内容や募集条件は変更される場合があります。実際の業務範囲、機能、費用、契約・雇用条件は、個別のご提案や面談時の説明、契約内容をご確認ください。</p><h2>画面イメージ・支援内容について</h2><p>CRMの画面画像はデモイメージです。画像内の企業名・数値は、CDMの取引実績や成果を示すものではありません。支援事例のページは業務内容と進め方を紹介しており、特定の成果を保証するものではありません。</p><h2>著作権について</h2><p>このサイトに掲載される文章、画像、ロゴなどの権利は、合同会社CDMまたは正当な権利者に帰属します。法令で認められる範囲を除き、無断での転載・複製・利用はお控えください。</p><h2>外部リンクについて</h2><p>公式LINEなどの外部サイトは、それぞれの運営者によって管理されています。外部サービスの内容と利用条件をご確認のうえ、ご利用ください。</p><h2>ご利用環境</h2><p>最新の一般的なブラウザでの閲覧を想定しています。一部のメニュー、画面画像の表示、メール作成フォームにはJavaScriptを使用しています。フォームはメールアプリでの送信が必要です。</p><h2>お問い合わせ</h2><p>掲載情報やこのサイトについてのご質問は、<a href="contact.html">お問い合わせページ</a>よりご連絡ください。</p></div>`),'policy',{noCta:true}),

'404.html':page('ページが見つかりません','お探しのページは、URLが変更されたか、見つからない可能性があります。TOPまたは事業内容からご確認ください。',section('こちらからご覧ください。',`<div class="actions">${btn('index.html','TOPへ戻る')}${btn('business.html','事業内容を見る',true)}</div>${related([['company.html','会社概要'],['recruit.html','採用情報'],['contact.html','お問い合わせ']])}`),'error',{noCta:true})
};
