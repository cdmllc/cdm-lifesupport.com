import {news} from './ui.mjs';

export function homeNews(){
  const n=news[0];
  return `<aside class="home-news" aria-label="お知らせ"><div class="wrap"><strong>お知らせ</strong><time datetime="${n.date.replaceAll('.','-')}">${n.date}</time><a href="${n.url}">${n.title}</a><a class="news-index" href="news.html">一覧へ <span aria-hidden="true">↗</span></a></div></aside>`;
}
