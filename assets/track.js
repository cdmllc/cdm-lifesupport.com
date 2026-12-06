// 相談・問い合わせにつながる操作を数える（GA4）。入力内容や連絡先は送らない。
(function(){
  function kind(a){
    var h=a.getAttribute('href')||'';
    if(a.dataset&&a.dataset.track) return a.dataset.track;
    if(/calendar\.google\.com\/calendar\/appointments/.test(h)) return 'booking_open';
    if(/(^|\/)meeting\/?([?#].*)?$/.test(h)) return 'consult_click';
    if(/lin\.ee\//.test(h)) return 'line_click';
    if(/^mailto:/.test(h)) return 'mail_click';
    if(/^tel:/.test(h)) return 'tel_click';
    if(/(^|\/)contact(?:\.html)?(?:[?#]|$)/.test(h)) return 'contact_click';
    if(/cdm-base-demo/.test(h)) return 'demo_open';
    if(/#(booking|apply|consult)$/.test(h)) return 'consult_jump';
    return '';
  }
  document.addEventListener('click',function(e){
    var a=e.target&&e.target.closest?e.target.closest('a[href],[data-track]'):null;
    if(!a||typeof window.gtag!=='function') return;
    var k=kind(a); if(!k) return;
    var p={page_path:location.pathname};
    if(k!=='mail_click'&&k!=='tel_click') p.link_text=(a.textContent||'').replace(/\s+/g,' ').trim().slice(0,40);
    window.gtag('event',k,p);
  },true);
})();
