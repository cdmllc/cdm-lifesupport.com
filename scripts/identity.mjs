// 商品ページの運営会社と公式サイトで同じ識別子を使う。
export const site = 'https://cdm-lifesupport.com';
const home = site + '/';
const publisher = {'@id':home + '#organization'};
const website = {'@id':home + '#website'};
const context = {'@context':'https://schema.org'};
export const corporateNumber = '2021003015576';
export const registry = 'https://info.gbiz.go.jp/hojin/ichiran?hojinBango=' + corporateNumber;
export const introduction = '合同会社CDM（シーディーエム）は、個人事業主や小さな会社の営業を支援する会社です。';
const company = {
  ...context, '@type':'Organization', ...publisher,
  name:'合同会社CDM', legalName:'合同会社CDM', alternateName:['CDM','シーディーエム'],
  url:home, logo:home+'assets/cdm-logo.png',
  email:'ceo@cdm-lifesupport.com', telephone:'050-5586-5281', foundingDate:'2025-02',
  address:{'@type':'PostalAddress',addressRegion:'神奈川県',addressLocality:'平塚市',streetAddress:'東八幡2-9-29',addressCountry:'JP'}
};
const profile = {
  ...company, description:introduction+'営業代行とシステム開発を手がけ、アポ獲得代行、紹介営業の顧客管理、Web制作を提供しています。',
  identifier:{'@type':'PropertyValue',propertyID:'法人番号',value:corporateNumber},
  sameAs:[registry,'https://www.instagram.com/cdmlifesupport/'],
  subjectOf:{'@id':home+'company#page'}
};
const representative = {
  ...context,'@type':'Person','@id':home+'message#person',name:'岩男大輝',
  jobTitle:'代表社員',worksFor:publisher,url:home+'message'
};
const services = [
  ['gate','Service','アポ獲得代行'],['base','SoftwareApplication','紹介営業の顧客管理システム'],
  ['front','Service','ホームページ・LP制作']
].map(([key,type,description])=>{
  const url = home+key+'/';
  return {'@type':type,'@id':url+(key==='base'?'#software':'#service'),
    name:'CDM '+key.toUpperCase(),url,description,provider:publisher};
});

export function identity(file,title,url) {
  const isHome = file==='index.html';
  const isCompany = file==='company.html' || file==='about.html';
  const isMessage = file==='message.html';
  if (!isHome && !isCompany && !isMessage) return [company];
  const page = {
    ...context,'@type':isCompany?'AboutPage':'WebPage','@id':url+'#page',
    name:title,url,inLanguage:'ja',isPartOf:website,publisher,
    mainEntity:isMessage?{'@id':representative['@id']}:publisher,
    ...(isHome?{mentions:services}:{})
  };
  const result = [profile,page];
  if (isHome) result.push({...context,'@type':'WebSite',...website,name:company.name,
    alternateName:company.alternateName,url:home,inLanguage:'ja',publisher});
  if (isMessage || isHome || file==='company.html') result.push(representative);
  return result;
}
