import {readFileSync} from 'node:fs';
import {contactEndpoint,directContact,ownerNote,page,section,paras,list,split,rows,columns,related,link,btn,arrow,serviceCards,services,strengths,values,caseCards,cases,newsRows,news,faq,faqGroups,faqItems,numbers,messageExcerpt,flow,radar} from './ui.mjs';
import {corporateNumber, registry, introduction} from './identity.mjs';
import {salesCycle} from './sales-cycle.mjs';
import {catalogHero} from './series.mjs';
import {homeNews} from './company-hero.mjs';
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
const businessLinks = [['business-systems.html','システム開発'],['sales.html','営業代行']];
const recruitLinks = [['recruit.html','採用情報'],['careers.html','働く環境・キャリア'],['jobs.html','募集要項']];
const jobEnquiry = title => consult('採用について') + '&message=' + encodeURIComponent(title + 'について相談したいです。') + '#contact-form';
const jobs = `<div class="job-grid">
<article id="internship"><span class="small-label">INTERNSHIP</span><h3>営業インターン</h3><p>営業の基礎を身につけ、就職活動で語れる実践経験を積みたい学生の方へ。顧客へのアプローチから提案まで、習熟度に応じて挑戦できます。</p><dl><dt>業務</dt><dd>新規開拓・アポイント獲得・営業活動の補助</dd><dt>働き方</dt><dd>フルリモート可</dd><dt>報酬</dt><dd>成果報酬制</dd><dt>ステップアップ</dt><dd>商談・クローザー業務への挑戦</dd></dl>${link(jobEnquiry('営業インターン'),'インターンについて相談')}</article>
<article id="contract"><span class="small-label">CONTRACT</span><h3>業務委託</h3><p>営業案件、または量販店・催事会場での販促案件。案件により、完全成果報酬または日給制の働き方があります。</p><dl><dt>完全成果報酬の営業案件</dt><dd>フルリモート可</dd><dt>日給制の販促案件</dt><dd>日給13,000円〜の案件あり</dd><dt>昇格後の報酬例</dt><dd>日給15,000円以上</dd><dt>稼働場所</dt><dd>日給制は量販店・催事会場など</dd></dl>${link(jobEnquiry('業務委託'),'業務委託について相談')}</article>
<article id="full-time"><span class="small-label">FULL-TIME</span><h3>正社員</h3><p>クローザーとして継続的に成果を出し、チームや事業の成長に関わりたい方へ。実務経験と意欲を踏まえて役割を相談します。</p><dl><dt>業務</dt><dd>商談・クロージング・案件管理・チーム運営</dd><dt>給与例</dt><dd>月給28万円〜</dd><dt>稼働例</dt><dd>月20日</dd><dt>キャリア</dt><dd>リーダー・プロジェクト責任者など</dd></dl>${link(jobEnquiry('正社員'),'正社員について相談')}</article>
</div><p class="note">掲載条件は募集・案件の例です。実際の業務、報酬、稼働日、勤務場所、契約・雇用条件は、案件・経験・評価によって異なります。募集状況を確認のうえ、面談時に最終条件を提示します。</p>`;
const careerSteps = [['営業の基礎を身につける','商材理解、ヒアリング、顧客対応、活動記録。まずは現場で必要な基本を習得します。'],['自分で成果を出す','アポイント、商談、クロージングへと担当範囲を広げ、行動と結果を振り返ります。'],['人を育て、チームを動かす','身につけた方法を共有し、後輩の育成や現場・チームの運営に取り組みます。'],['プロジェクト・事業を担う','成果と意欲に応じて、プロジェクトや事業部の立ち上げへ。子会社代表を任せるキャリアも視野に入れています。']];
const companyData = `<dl class="company-data"><div><dt>会社名</dt><dd>合同会社CDM（シーディーエム）</dd></div><div><dt>法人番号</dt><dd><a href="https://www.houjin-bangou.nta.go.jp/henkorireki-johoto.html?selHouzinNo=${corporateNumber}">${corporateNumber}</a>（<a href="${registry}">Gビズインフォで確認</a>）</dd></div><div><dt>インボイス登録番号</dt><dd><a href="https://www.invoice-kohyo.nta.go.jp/regno-search/detail?selRegNo=2021003015576">T2021003015576</a></dd></div><div><dt>代表社員</dt><dd><a href="message.html">岩男 大輝</a></dd></div><div><dt>設立</dt><dd>2025年2月</dd></div><div><dt>所在地</dt><dd>神奈川県平塚市東八幡2-9-29</dd></div><div><dt>事業内容</dt><dd><a href="business-systems.html">システム開発</a>／<a href="sales.html">営業代行</a>（催事・量販店での販促支援を含む）</dd></div><div><dt>主なサービス</dt><dd><a href="gate/">CDM GATE</a>（アポ獲得代行）<br><a href="base/">CDM BASE</a>（紹介営業の顧客管理）<br><a href="front/">CDM FRONT</a>（Web制作）</dd></div><div><dt>電話番号</dt><dd><a href="tel:05055865281">050-5586-5281</a></dd></div><div><dt>メール</dt><dd><a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a></dd></div><div><dt>公式LINE</dt><dd><a href="https://lin.ee/sDyfTJl" target="_blank" rel="noopener noreferrer">公式LINEからお問い合わせ</a></dd></div></dl>`;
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
const contactForm = `<div class="type-grid">${['事業のご相談','採用について','パートナー連携','その他'].map(t=>`<a href="#contact-form" data-contact-type="${t}">${t}${arrow}</a>`).join('')}</div><div class="form-layout"><div><form id="contact-form" class="contact-form"${directContact ? ` data-endpoint="${contactEndpoint}"` : ''}><fieldset class="form-fields" disabled aria-label="お問い合わせ内容">${directContact ? '<div aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden"><label>この欄は空のままにしてください<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' : ''}
<div class="field wide"><label for="category">お問い合わせ種別<span class="required">必須</span></label><select id="category" name="category" required><option>事業のご相談</option><option>採用について</option><option>パートナー連携</option><option>その他</option></select></div>
<div class="field wide"><label for="service">ご相談サービス<span class="required">任意</span></label><select id="service" name="service"><option value="">選択してください</option>${['CDM&nbsp;BASE（紹介営業）','CDM&nbsp;FRONT（ホームページ制作）','CDM&nbsp;FRONT（LP制作）','CDM&nbsp;GATE（アポ獲得代行）','業務マニュアル作成','営業代行','販促支援','その他'].map(name=>`<option>${name}</option>`).join('')}</select></div>
<div class="field"><label for="company">会社名<span class="required">任意</span></label><input id="company" name="company" autocomplete="organization" maxlength="150"></div>
<div class="field"><label for="name">お名前<span class="required">必須</span></label><input id="name" name="name" autocomplete="name" required maxlength="100"></div>
<div class="field"><label for="email">メールアドレス<span class="required">必須</span></label><input id="email" name="email" type="email" autocomplete="email" required maxlength="200"></div>
<div class="field"><label for="phone">電話番号<span class="required">任意</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" maxlength="40"></div>
<div class="field wide"><label for="message">お問い合わせ内容<span class="required">必須</span></label><textarea id="message" name="message" rows="7" maxlength="3000" required aria-describedby="message-help"></textarea><p id="message-help" class="note">相談したい業務や現在の課題、希望する時期などをお知らせください。採用の場合は、希望する働き方・経験・稼働可能日をご記入ください。</p></div>
<label class="form-privacy"><input type="checkbox" name="consent" required><span><a href="privacy.html" target="_blank" rel="noopener">プライバシーポリシー</a>を確認し、同意します。</span></label>
<div class="form-actions"><button class="btn" type="submit">入力内容を確認する${arrow}</button><p>${directContact ? '次の画面で内容を確認してから送信します。送信すると、合同会社CDMに届きます。' : 'このフォームから直接送信はされません。確認後にメールアプリを開き、最後にメールアプリで送信してください。入力内容はこのサイトに保存されません。'}</p></div>
</fieldset></form><noscript><p class="note">フォームの内容確認にはJavaScriptが必要です。直接 <a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a> へメールいただくか、公式LINEをご利用ください。</p></noscript>${directContact ? `<section id="mail-review" class="review" tabindex="-1" aria-label="送信内容の確認" hidden><h3>送信内容を確認</h3><pre id="mail-preview"></pre><p>まだ送信されていません。内容を確かめて「この内容で送信する」を押してください。</p><div class="actions"><button id="send-mail" class="btn" type="button">この内容で送信する${arrow}</button><button id="edit-mail" class="btn secondary" type="button">入力を修正</button></div><p id="copy-status" class="copy-status" role="status"></p><div id="send-fallback" hidden><p>うまく送れないときは、メールアプリか公式LINEからお送りください。</p><div class="actions"><a id="mail-link" class="btn secondary">メールアプリで送る${arrow}</a><button id="copy-mail" class="btn secondary" type="button">内容をコピー</button><a class="btn secondary" href="https://lin.ee/u4CAtoE" target="_blank" rel="noopener noreferrer">公式LINEで送る${arrow}</a></div></div></section><section id="mail-done" class="review" tabindex="-1" aria-label="送信完了" hidden><h3>送信しました</h3><p>お問い合わせありがとうございます。内容を確認し、入力いただいたメールアドレスへご連絡します。</p><div class="actions"><a class="btn secondary" href="meeting/">お急ぎの方は、相談日時を選べます${arrow}</a></div></section>` : `<section id="mail-review" class="review" tabindex="-1" aria-label="メール内容の確認" hidden><h3>メール内容を確認</h3><pre id="mail-preview"></pre><p>まだ送信されていません。「メールアプリを開く」でメールを作成し、内容を確認してメールアプリから送信してください。</p><div class="actions"><a id="mail-link" class="btn">メールアプリを開く${arrow}</a><button id="edit-mail" class="btn secondary" type="button">入力を修正</button><button id="copy-mail" class="btn secondary" type="button">内容をコピー</button></div><p id="copy-status" class="copy-status" role="status"></p></section>`}</div><aside class="contact-aside"><h3>メール・LINE・電話の窓口</h3><p>${directContact ? 'お使いのメールや公式LINEから、直接お送りいただくこともできます。' : 'お使いのメールで直接送ることもできます。フォームに入力した内容は、確認画面でコピーできます。'}</p><p><a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a></p><p>電話：<a href="tel:05055865281">050-5586-5281</a></p><a class="btn secondary" href="https://lin.ee/sDyfTJl" target="_blank" rel="noopener noreferrer">公式LINEで相談する${arrow}</a><p class="note">送信後は、メールまたはLINEにて内容を確認いたします。返信時期はご相談内容・稼働状況によって異なります。</p></aside></div>${noSales}`;
const serviceDetail = (title, tasks, prep, scenes) => section('売り場でお任せいただける業務',rows(tasks),{id:'retail-scope'})+section('ご相談の多い場面',columns(scenes),{tone:'soft'})+section('開始前に整理すること',split('目的・役割・条件を揃える',paras(['どこまでを担当し、何を成果として確認するか。実行前に認識を揃えることが、動きやすい現場につながります。','一律の方法を当てはめるのではなく、商材・対象顧客・現在の体制に合わせて支援内容を組み立てます。']),list(prep)))+section('ご相談から改善まで',rows(flow.slice(0,3)),{tone:'soft'})+section('関連ページ',related([['flow.html','支援の流れ'],['quality.html','品質管理'],['faq.html','よくあるご質問'],[consult('事業のご相談'),`${title}について相談`]]));

export const pages = {
...fieldPages,
'index.html':page("合同会社CDM","合同会社CDM（シーディーエム）の公式サイトです。個人事業主や小さな会社向けに、アポ獲得代行のCDM GATE、紹介営業の顧客管理システムCDM BASE、ホームページ・LP制作のCDM FRONTを提供しています。",fragment("opening.html")+fragment("index.html").replace('<!-- 現場の仕事ガイド -->',directory(true)).replace('<!-- お知らせ -->',homeNews()),null,{noCta:true}),

'about.html':page('CDMについて',introduction+'新しい商談をつくる営業代行と、顧客管理やWeb制作を担うシステム開発が二つの事業です。',
section('一件の紹介が、次の商談になるまで。',`<div class="prose">${paras(['取引先から「一度話してみませんか」と紹介を受けた。商談の前には、相手が知りたいことを聞き、商品を説明するページを届ける。商談の後には、約束や次の連絡日を記録し、紹介者にも経過を伝える。','CDMが受け持つのは、そうした営業の仕事です。社内の仕組みが必要なら一緒につくり、人手が必要な工程は実際に担当します。'])}</div>`)+
section('どのサービスが合いますか？',rows([
  ['新しい商談相手を探したい','アポ獲得代行の<a href="gate/">CDM GATE</a>では、会いたい相手の条件を伺い、候補探しから声かけ、日程調整までを担当します。'],
  ['紹介後の連絡が抜けてしまう','顧客管理システム（CRM）の<a href="base/">CDM BASE</a>では、誰から誰への紹介か、次はいつ連絡するかを商談の記録と一緒に確認できます。'],
  ['紹介先に渡す資料がほしい','Web制作の<a href="front/">CDM FRONT</a>では、初対面の相手に会社全体を紹介するホームページや、商談後に一つの商品を説明するランディングページ（LP）を制作します。']
]))+
section('CDMに依頼できること',`<div class="columns two">
  <article><h3>システム開発</h3><p>顧客や案件を管理する仕組みと、会社や商品を知ってもらうWebサイトをつくります。</p>${link('business-systems.html','開発・制作の相談範囲を見る')}</article>
  <article><h3>営業代行</h3><p>相手探し・声かけ・商談を担い、現場で得た提案の進め方を引き継ぎます。催事や量販店での販売もご相談いただけます。</p>${link('sales.html','営業代行の担当範囲を見る')}</article>
</div>`,{tone:'soft'})+
section('提案から、実行と改善へ。',rows([['現状を知る','課題だけでなく、現在の業務、担当者、顧客接点、管理方法を確認します。'],['役割を決める','必要な工程と担当範囲を整理し、目標、条件、共有方法をすり合わせます。'],['動かして、整える','現場で実行し、状況を確認。続けやすい方法へ改善していきます。']])+related([['philosophy.html','理念・行動指針'],['message.html','代表メッセージ'],['company.html','会社概要']]))),

'philosophy.html':page('理念・行動指針','成果が生まれ続ける現場をつくる。CDMが大切にする考え方と、日々の行動の基準をご紹介します。',
section('MISSION',`<p class="statement">成果が生まれ続ける現場をつくる。</p><p>一時的な成果ではなく、継続して成果を生み出せる営業・販売・業務体制をつくる。</p>`)+
section('VISION',`<p class="statement">挑戦する企業と人が、<br>正しく報われる社会へ。</p><p>企業の挑戦と、現場で働く一人ひとりの行動が、成果と成長につながる環境を目指します。</p>`,{tone:'dark'})+
section('VALUES｜5つの行動指針',rows(values)+related([['strength.html','私たちの強み'],['careers.html','働く環境・キャリア']]))),

'message.html':page('代表メッセージ','代表社員・岩男大輝より。丁寧な積み重ねを、成果と長く続く信頼へ。',
section('小さな積み重ねが、大きな成果をつくる。',`<div class="prose">${paras(['営業という仕事に携わる中で、私は何度も「成果は突然生まれるものではない」と感じてきました。','一件電話すること。<br>一人のお客様と向き合うこと。<br>昨日より一つ改善すること。','そうした小さな行動の積み重ねによって、結果は変わっていきます。合同会社CDMも同じです。','私たちはまだ若い会社です。だからこそ、会社の規模や歴史だけで評価していただこうとは考えていません。','一つひとつの仕事に真剣に向き合い、結果と信頼を積み重ねることで、「CDMに任せてよかった」と思っていただける会社をつくっていきます。','若い会社だからこそ、速く動く。<br>小さな組織だからこそ、一つひとつの仕事に責任を持つ。','いただいた仕事に、誠実に結果で応える会社であり続けます。'])}<p class="signature">合同会社CDM<br>代表社員　岩男 大輝</p></div>`)+
section('営業を楽しみ、信頼を積み重ねる。',`<div class="prose">${paras(['私は個人事業主として5年間、営業に携わり、その経験をもとに合同会社CDMを立ち上げました。株式会社Talent Pathの役員として、人材領域にも取り組みを広げています。','CDMでは、営業を単に厳しい仕事として捉えるのではなく、工夫し、成長し、楽しむ姿勢を大切にしています。','取引先・お客様・スタッフが互いに向き合い、目先の数字だけにとらわれず、誰もが続けやすく、成果に向かって走り続けられる環境を整えていきます。','ご相談は、私が直接伺います。いまのやり方と困っていることを聞いたうえで、合うものだけをご案内します。'])}${link('meeting/','30分の無料相談を予約する')}${link('recruit.html','一緒に働きたい方は採用情報へ')}</div>`,{tone:'soft'})),

'strength.html':page('私たちの強み','自社で使い、代表が伺い、件数を約束する。ご依頼の前に確かめられる、CDMの5つの事実。',
section('任せる前に、確かめられる5つのこと。',rows(strengths),{tone:'dark'})+
section('二つの事業を、同じ現場目線で。',split('部分だけでなく、つながりを見る。',paras(['営業の成果は、アプローチだけで決まりません。提案の進め方、販売現場の体制、対応状況を把握する情報にも左右されます。','CDMは営業・販促・業務管理を、実際の担当者が動きやすいかという視点で考えます。']),list(['営業活動と、商談後の進捗共有をつなぐ','販売スタッフの動きと、現場の振り返りをつなぐ','案件・タスクと、次に取るべき行動をつなぐ']))+related([['business.html','事業内容'],['quality.html','品質管理'],['flow.html','支援の流れ']]))),

'business.html':page("事業内容","システム開発と営業代行（アポ獲得・催事・量販店での販促支援）。新規のお客様に出会うところから、その後の案件管理まで支援します。",fragment("business.html").replace("<!-- 営業の流れ -->",salesCycle()),"business"),

'business-systems.html':page('システム開発','個人事業主・小規模法人の営業に必要な仕組みを、顧客管理のCDM BASE、ホームページ・LP制作のCDM FRONTでつくります。アポ獲得代行のCDM GATEもご案内します。まずは30分のオンライン相談から。',fragment('business-systems.html')+fieldEntry('operations')+ownerNote(),'business',{serviceHub:true, ctaLead:'顧客管理、アポ獲得、ホームページ・LP制作のご相談はこちらから。どれが合うか決まっていなくても大丈夫です。'}),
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

'quality.html':page('品質管理・コンプライアンス','条件を明確にし、ルールを守り、状況を共有する。安心して継続できる現場づくりのために大切にしていること。',
section('実行の前に、認識を揃える。',rows([['業務・契約条件の明確化','業務範囲、役割、報酬発生条件、契約期間、報告方法を事前に確認します。曖昧な条件のまま実行を始めないことを大切にします。'],['商材・運営ルールの確認','商品・サービスの説明内容、会場ルール、顧客対応上の注意点を確認し、担当者に共有します。'],['状況の報告・課題の共有','実施した活動と現場の課題を共有し、気づきや懸念があれば確認と改善につなげます。'],['情報の取り扱い','個人情報や業務情報は、必要な目的・範囲に限定して取り扱う方針です。取り扱い条件は案件ごとに確認します。'],['誠実な顧客対応','お客様の意向と理解を尊重し、誤解を招く説明や、実態と異なる成果の提示を避けます。']]))+
section('事業ごとに確認すること',columns([['システム','機能範囲、利用権限、データの管理、保守・サポート、契約終了時の取り扱いを確認します。'],['営業代行','顧客情報の扱い、連絡方法、営業権限、商談・契約の確認手順、報告方法を揃えます。'],['販促支援','販売条件、会場ルール、担当業務、研修、当日の連絡・判断の体制を揃えます。']]),{tone:'soft'})+
section('方針・ご相談',related([['privacy.html','プライバシーポリシー'],['flow.html','支援の流れ'],[consult('事業のご相談'),'業務条件について相談']])), 'business'),

'flow.html':page('支援の流れ','最初の相談で伺うこと、お見積もりで決めること、開始後に共有すること。ご依頼までの流れを順にご案内します。',
section('初回の相談で伺うこと',columns([
  ['システム開発・Web制作','顧客管理なら、今使っている表と手間のかかる作業。Web制作なら、誰に何を伝えたいかと、サイトを見た方に取ってほしい行動を伺います。'],
  ['営業代行','商材と会いたい相手、今の営業方法を伺います。新規開拓から任せたいか、商談後は自社で対応するかも一緒に整理します。'],
  ['営業代行のうち、催事・店頭販売','開催予定の場所・日程・商材を伺います。会場や必要人数が未定の場合は、現在決まっている条件からご相談ください。']
]),{intro:'最初は、いちばん困っている場面を一つお聞かせください。資料の準備は任意です。'})+
section('お問い合わせから支援開始、その後まで',rows(flow),{tone:'soft'})+
section('相談方法を選ぶ',`<div class="columns two"><article><h3>直接話して整理したい</h3><p>30分または60分のオンライン相談です。空いている日時から選べます。</p>${link('meeting/','オンライン相談の日程を選ぶ')}</article><article><h3>条件や希望を文章で伝えたい</h3><p>希望する業務、現在の状況、開始時期など、分かる範囲でお知らせください。</p>${link(caseEnquiry(),'相談内容をメールで伝える')}</article></div>`), 'business'),

'faq.html':page('よくあるご質問','営業代行の担当範囲、システム開発とWeb制作、費用、働き方について。確認したいテーマからお選びください。',
section('確認したいテーマを選ぶ',`<nav class="type-grid" aria-label="よくある質問のテーマ">${faqGroups.map(group=>`<a href="#${group.id}">${group.title}${arrow}</a>`).join('')}</nav>`)+
faqGroups.map(group=>section(group.title,faqItems(group.items)+related({
  'faq-sales':[['gate/','GATEのアポ獲得代行'],['promotion.html','催事・店頭の支援範囲']],
  'faq-systems':[['base/#experience','BASEの画面を試す'],['front/','FRONTのWeb制作を見る']],
  'faq-terms':[['flow.html','契約までの流れ'],[caseEnquiry(),'依頼条件を個別に相談する']],
  'faq-people':[['jobs.html','募集要項'],['partner.html','パートナー募集'],['contact.html','お問い合わせ窓口']]
}[group.id]),{id:group.id})).join(''),'business',{schema:[{'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))}]}),

'company.html':page('会社概要','合同会社CDM（シーディーエム）は、神奈川県平塚市に本店を置く営業代行・システム開発の会社です。2025年2月設立、代表社員は岩男大輝です。',section('基本情報',companyData,{id:'company'})+section('CDMを知る',related([['history.html','沿革'],['message.html','代表メッセージ'],['partner.html','パートナー募集']]),{tone:'soft'}),'company'),
'history.html':page('沿革','営業の現場経験をもとにスタートしたCDM。営業・販売支援から業務システムへ、支援する領域を広げています。',section('CDMの歩み',history)+section('これからも、現場から。',paras(['一つひとつの仕事に真剣に向き合い、実行と改善を積み重ねる。会社の若さをスピードに変え、長くお付き合いいただける会社を目指します。'])+related([['philosophy.html','理念・行動指針'],['business.html','事業内容']]),{tone:'soft'}),'company'),

'news.html':page('お知らせ','CDMの会社情報、サービス、採用に関するお知らせを掲載しています。',section('最新のお知らせ',`<div class="filter-bar" role="group" aria-label="お知らせのカテゴリ">${['ALL','CORPORATE','SERVICE','RECRUIT','PRESS RELEASE'].map((c,i)=>`<button type="button" data-news-filter="${c}" aria-pressed="${i===0}">${c}</button>`).join('')}</div>${newsRows()}<p id="news-empty" class="empty-state" hidden>このカテゴリのお知らせは、現在ありません。</p><p id="news-status" class="note" role="status">3件のお知らせを表示しています。</p>`),'news'),

'news-base.html':page('顧客管理「CDM&nbsp;BASE」と日程調整ページを公開しました','紹介で仕事を回す人の顧客管理「CDM&nbsp;BASE」のご案内ページと、オンライン相談の日程調整ページを公開しました。',section('2026年11月11日',`<article class="prose"><div class="article-meta"><time datetime="2026-11-11">2026.11.11</time><span>SERVICE</span></div>${paras(['自社開発の顧客管理「CDM&nbsp;BASE」のご案内ページを公開しました。お客さん・紹介・案件・入金をひとつの画面にまとめ、紹介のつながりや紹介率、入金の遅れをすぐ確認できます。','あわせて、オンライン相談の日程調整ページを公開しました。30分・60分の空いている枠から、ご都合のよい日時を選んでご予約いただけます。CDM&nbsp;BASEの画面見学のほか、事業のご相談や協業のお話にもご利用ください。'])}${related([['base/','CDM&nbsp;BASEのご案内'],['meeting/','日程調整ページ'],['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),
'news-renewal.html':page('コーポレートサイトをリニューアルしました','事業・会社・採用の情報を整理し、必要な内容にたどり着きやすいサイトへリニューアルしました。',section('2026年9月28日',`<article class="prose"><div class="article-meta"><time datetime="2026-09-28">2026.09.28</time><span>CORPORATE</span></div>${paras(['合同会社CDMのコーポレートサイトをリニューアルしました。','TOPはロゴと事業紹介を中心としたシンプルな構成にし、詳しい情報は各ページへ整理しました。システム販売・営業代行・販促支援の詳細、会社紹介、品質管理、支援の流れ、よくあるご質問などをご覧いただけます。','採用情報では、インターン・業務委託・正社員の働き方と、キャリアのイメージをご紹介しています。','お問い合わせは、メール作成フォームと公式LINEから受け付けています。今後も、内容を更新しながらCDMの取り組みをお伝えしていきます。'])}${related([['about.html','CDMについて'],['business.html','事業内容'],['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),
'news-services.html':page('3事業の詳細ページを公開しました','システム販売・営業代行・販促支援の対応業務と、支援の進め方を掲載しました。',section('2026年9月28日',`<article class="prose"><div class="article-meta"><time datetime="2026-09-28">2026.09.28</time><span>SERVICE</span></div>${paras(['システム販売・営業代行・販促支援の各サービスページを公開しました。','営業代行では、新規開拓からアポイント獲得、商談・クロージング、活動管理・改善まで、支援する工程をご紹介しています。','販促支援では、量販店・催事会場での接客、商談、スタッフ育成、現場運営の内容をご紹介しています。','システム販売では、CRMなどで管理する顧客・案件・入金・タスクと、導入前に確認する内容を掲載しています。CRMの画面イメージ2点もボタンからご覧いただけます。'])}${related([...businessLinks,['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),
'news-recruit.html':page('採用情報・募集要項を更新しました','営業インターン・業務委託・正社員の情報と、働く環境・キャリアのページを公開しました。',section('2026年9月28日',`<article class="prose"><div class="article-meta"><time datetime="2026-09-28">2026.09.28</time><span>RECRUIT</span></div>${paras(['CDMの採用情報を更新し、働く環境・キャリアと募集要項のページを公開しました。','業務委託には完全成果報酬の営業案件と日給制の販促案件があり、完全成果報酬の営業案件ではフルリモートが可能です。','営業の基礎を学びたい方、実践経験を積みたい方、将来事業を立ち上げたい方からのご相談をお待ちしています。','応募前のご相談も受け付けています。希望する働き方、経験、稼働可能日を添えて、メールまたは公式LINEからお問い合わせください。'])}${related([...recruitLinks,['news.html','お知らせ一覧へ']])}</article>`),'news',{article:true}),

'recruit.html':page('採用情報','新しいお客様に声をかける営業と、売り場で商品を伝える販売。どんな仕事をしたいか、どんな働き方が合うかを選べます。',
fragment('recruit-movie.html')+section('働く場面を知る',`<div class="columns two"><article><h3>人と話すきっかけをつくる</h3><p>商材を理解し、興味を持ちそうな方に声をかけます。相手が何を知りたいかを聞き、商談の担当者に渡します。</p>${link('work-sales-outreach.html','アポイントを取る仕事を読む')}</article><article><h3>売り場で、お客様の相談に乗る</h3><p>催事や量販店で、商品を比較している方に使い方や条件をご案内します。詳しい相談は商談の担当者へつなぎます。</p>${link('work-retail-conversation.html','店頭での接客例を読む')}</article></div>`)+
section('希望する働き方から選ぶ',`<div class="columns"><article><h3>営業インターン</h3><p>新規開拓やアポイント獲得から、在学中に営業の実務を経験したい方へ。</p>${link('jobs.html#internship','インターンの条件を見る')}</article><article><h3>業務委託</h3><p>営業案件と量販店・催事の販促案件があります。報酬や稼働場所は案件ごとに異なります。</p>${link('jobs.html#contract','業務委託の条件を見る')}</article><article><h3>正社員</h3><p>商談・クロージングを担当し、案件管理やチーム運営にも関わりたい方へ。</p>${link('jobs.html#full-time','正社員の条件を見る')}</article></div>`,{tone:'soft'})+
section('仕事を始めた後のキャリア',`<div class="prose"><p>商材理解、顧客対応、提案の振り返りから始め、習熟度と意欲に応じて担当を広げます。後輩の育成やチーム運営に進む道もあります。</p>${link('careers.html','役割が広がるステップを見る')}</div>`),'recruit'),

'careers.html':page('働く環境・キャリア','基礎を学び、自分で成果を出し、チームや事業を担う。実務の習熟度と意欲に合わせて、役割を広げます。',
section('現場で学び、振り返り、次へ。',columns([['営業を前向きに楽しむ','ただ数をこなすだけでなく、お客様を理解し、提案を工夫する。その改善と成長を楽しむ姿勢を大切にしています。'],['行動と成果で向き合う','活動の内容と結果を確認し、できたことと次の課題を整理。肩書きだけでなく、実際の成長を見ていきます。'],['一人で抱え込まない','商材や対応方法を共有し、現場で起きた課題を相談する。続けやすい環境を一緒に整えます。']]))+
section('キャリアのイメージ',fragment('steps3d.html')+rows(careerSteps),{tone:'soft'})+
section('働き方と役割の考え方',`<div class="prose">${paras(['インターン・業務委託・正社員の選択肢があります。完全成果報酬の営業案件ではフルリモートが可能です。一方、日給制の販促案件は、量販店・催事会場での稼働が中心になります。','どの役割へ、どの時期に進むかは、一律ではありません。商材理解、顧客対応、成果、チームへの関わりなどを踏まえて相談します。','成果と意欲に応じて、事業部設立や子会社代表など、事業を任せるキャリアも視野に入れています。昇格や独立を自動的に保証するものではありません。'])}${related([['jobs.html','募集要項'],[consult('採用について'),'希望するキャリアを相談']])}</div>`),'recruit'),

'jobs.html':page('募集要項','インターン・業務委託・正社員。希望する働き方と経験に合わせてご相談ください。最終条件は面談時に提示します。',
section('募集ポジション',jobs)+
section('応募・相談の流れ',rows([['お問い合わせ','希望するポジション、経験、稼働できる日数・時間、希望する働き方をお知らせください。'],['面談・条件確認','仕事内容、案件、報酬・雇用条件、勤務場所、開始時期を説明し、双方の希望を確認します。'],['参加・業務開始','条件に合意した後、商材や担当業務を確認し、実務の習熟度に合わせて開始します。']]),{tone:'soft'})+
section('応募前の相談も歓迎します。',paras(['「未経験でもできるか知りたい」「リモートの条件を聞きたい」「まずは話を聞いてみたい」でも大丈夫です。確認したいことを添えてご連絡ください。'])+btn(consult('採用について')+'#contact-form','採用について問い合わせる')+related([['careers.html','働く環境・キャリア'],['faq.html#faq-people','働き方についての質問']])),'recruit'),

'partner.html':page('パートナー募集','取次パートナー（代理店）のご相談を受け付けています。光回線・電気・ガスなど、新生活のライフラインを一緒に取り次ぐパートナーを全国で募集しています。',
section('関わり方を選べます。',`<div class="columns two">${[['トスアップ型','お客様をCDMにつないでいただく形です。そのあとのご案内はCDMが行います。'],['クロージング型','ご案内からお申込みまで、ご自身で担当していただく形です。']].map(([title,text])=>`<article><h3>${title}</h3><p>${text}</p></article>`).join('')}</div><p class="note">どちらの形が合うかは、面談でご相談しながら決められます。</p>`,{intro:'いまのお仕事やお客様との接点に合わせて、2つの形から選べます。'})+
section('取り扱う分野',`<div class="prose">${paras(['光回線・電気・ガスなど、新生活に必要なライフラインの商材を取り扱っています。複数の事業者の商材があり、詳しくは面談でご説明します。'])}</div>`,{tone:'soft'})+
section('安心して始めていただくために',list(['登録料・研修費・商材の購入など、ご負担いただく費用はありません','全国対応です。面談はオンラインで行います','個人事業主の方も、法人の方もご相談いただけます'])+`<p class="note">報酬などの条件は、商材と関わり方によって異なるため、面談で個別にご説明します。</p>`)+
section('面談までの流れ',rows([['公式LINEかフォームでご連絡','公式LINEの「面談を予約する」か、お問い合わせフォームからご連絡ください。'],['日程の調整','平日13時〜23時で、ご都合のいい日時を伺います。'],['オンライン面談（30分）','Google Meetで、仕組みや条件を個別にご説明します。'],['ご検討','持ち帰ってご検討ください。その場で契約をお願いすることはありません。']]),{tone:'soft'})+
section('よくある質問',faqItems(partnerFaq))+
section('会社情報',companyData,{tone:'soft'})+
section('ご相談はこちらから',`<div class="prose">${paras(['公式LINEから、仕組みやよくある質問を見られます。話を聞いてみたい方は「面談を予約する」からどうぞ。LINEを使わない方は、お問い合わせフォームからご連絡ください。'])}</div><div class="actions"><a class="btn" href="${lineUrl}" target="_blank" rel="noopener noreferrer">公式LINEで相談する${arrow}</a>${btn(consult('パートナー連携'),'フォームで問い合わせる',true)}</div><p class="note">※クロージング型で光回線を取り扱う場合、電気通信事業法の届出が必要になることがあります。面談でご案内します。</p>`)+
section('そのほかの事業連携',`<div class="prose">${paras(['営業・販促会社、システム会社、案件をお持ちの企業など、取次以外の連携のご相談も受け付けています。会社・事業の概要と、希望する連携の内容をお知らせください。'])}</div>`+`<p class="note">${link(consult('パートナー連携'),'事業連携について相談')}</p>`,{tone:'soft'}),'company',{heading:'新生活のライフライン取次を、<br class="mobile-break">一緒に。'}),

'contact.html':page('お問い合わせ','オンラインで相談したい方は、空いている日時をお選びください。事業・採用・協業について文章で伝えたい方は、メールか公式LINEをご利用いただけます。',section('メールで相談する',contactForm),'contact',{noCta:true}),

'privacy.html':page('プライバシーポリシー','合同会社CDMは、お問い合わせや事業活動を通じてお預かりする個人情報を、適切に取り扱うことを大切にしています。',section('個人情報の取り扱い',`<div class="prose"><p class="policy-date">制定：2026年9月28日／改定：2026年10月8日</p><h2>1. 取得する情報</h2><p>お問い合わせ、採用へのご応募、お取引に関するご連絡などの際に、氏名、会社名、メールアドレス、電話番号、ご相談内容その他ご本人から提供いただく情報を取得することがあります。</p><h2>2. 利用目的</h2>${list(['お問い合わせへの回答と、必要なご連絡','サービスのご提案、契約、業務の実施・管理','採用に関する連絡と、選考・条件の確認','パートナー連携の検討と、お取引の管理'])}<h2>3. 管理と第三者への提供</h2><p>取得した情報は、利用目的に必要な範囲で取り扱い、漏えい・紛失・不正利用の防止に努めます。ご本人の同意がある場合や法令に基づく場合などを除き、個人情報を第三者に提供しません。業務を委託する場合は、必要な範囲を確認し、適切な管理を行うよう努めます。</p><h2>4. このサイトのお問い合わせフォーム</h2><p>${directContact ? 'フォームに入力された内容は、確認画面で「この内容で送信する」を押したときに、Google LLCのサービス（Google Apps Script・Gmail）を通じて合同会社CDMにメールで届きます。確認画面を開いただけで送信されることはなく、入力内容をこのサイトに保存することもありません。届いた内容は、お問い合わせへの対応に利用します。メールアプリや公式LINEからお送りいただくこともできます。' : 'フォームは、入力内容をもとにお客様のメールアプリでメールを作成する方式です。フォームの確認ボタンだけでCDMへ送信されることはなく、入力内容をこのサイトに保存することもありません。メールアプリで送信された内容を、CDMがお問い合わせの対応に利用します。'}</p><h2>5. アクセス解析・外部サービス</h2><p>当サイトでは、利用状況の把握とサイト改善のために、Google LLCが提供するGoogle アナリティクス4（GA4）を利用しています。GA4はCookie等を使用し、閲覧したページ、アクセス日時、参照元、端末・ブラウザに関する情報などを収集します。お問い合わせフォームに入力された氏名、メールアドレス、ご相談内容をアクセス解析のために送信することはありません。広告のパーソナライズには利用しません。</p><p>Googleによるデータの取り扱いについては、<a href="https://policies.google.com/technologies/partner-sites">Googleのサービスを使用するサイトやアプリから収集した情報の使用</a>をご確認ください。ブラウザのCookie設定や<a href="https://tools.google.com/dlpage/gaoptout?hl=ja">Google アナリティクス オプトアウト アドオン</a>により、情報の収集を制限できます。</p><p>公式LINEなどの外部サービスへ移動した場合は、各サービスのプライバシーポリシーや利用条件もご確認ください。このサイトから外部サービスへのリンクを開く際は、ご自身の判断でご利用ください。</p><h2>6. 開示・訂正・削除等のご相談</h2><p>お預かりした個人情報の開示、訂正、削除、利用停止などのご相談は、下記窓口へご連絡ください。ご本人の確認を行い、適用される法令と情報の取り扱い状況に応じて対応いたします。</p><h2>7. お問い合わせ窓口</h2><p>合同会社CDM<br>神奈川県平塚市東八幡2-9-29<br>メール：<a href="mailto:ceo@cdm-lifesupport.com">ceo@cdm-lifesupport.com</a><br>電話：<a href="tel:05055865281">050-5586-5281</a></p><h2>8. 方針の見直し</h2><p>業務内容や関連する法令の変更などに応じて、本方針を見直すことがあります。変更後の内容はこのページに掲載します。</p></div>`),'policy',{noCta:true}),

'site-policy.html':page('サイトポリシー','合同会社CDMのコーポレートサイトをご利用いただく際のご案内です。',section('サイトのご利用について',`<div class="prose"><h2>掲載情報について</h2><p>掲載内容は正確な情報の提供に努めていますが、サービス内容や募集条件は変更される場合があります。実際の業務範囲、機能、費用、契約・雇用条件は、個別のご提案や面談時の説明、契約内容をご確認ください。</p><h2>画面イメージ・支援内容について</h2><p>CRMの画面画像はデモイメージです。画像内の企業名・数値は、CDMの取引実績や成果を示すものではありません。支援事例のページは業務内容と進め方を紹介しており、特定の成果を保証するものではありません。</p><h2>著作権について</h2><p>このサイトに掲載される文章、画像、ロゴなどの権利は、合同会社CDMまたは正当な権利者に帰属します。法令で認められる範囲を除き、無断での転載・複製・利用はお控えください。</p><h2>外部リンクについて</h2><p>公式LINEなどの外部サイトは、それぞれの運営者によって管理されています。外部サービスの内容と利用条件をご確認のうえ、ご利用ください。</p><h2>ご利用環境</h2><p>最新の一般的なブラウザでの閲覧を想定しています。一部のメニュー、画面画像の表示、${directContact ? 'お問い合わせフォームにはJavaScriptを使用しています。' : 'メール作成フォームにはJavaScriptを使用しています。フォームはメールアプリでの送信が必要です。'}</p><h2>お問い合わせ</h2><p>掲載情報やこのサイトについてのご質問は、<a href="contact.html">お問い合わせページ</a>よりご連絡ください。</p></div>`),'policy',{noCta:true}),

'404.html':page('ページが見つかりません','お探しのページは、URLが変更されたか、見つからない可能性があります。TOPまたは事業内容からご確認ください。',section('こちらからご覧ください。',`<div class="actions">${btn('index.html','TOPへ戻る')}${btn('business.html','事業内容を見る',true)}</div>${related([['company.html','会社概要'],['recruit.html','採用情報'],['contact.html','お問い合わせ']])}`),'error',{noCta:true})
};
