const site = 'https://cdm-lifesupport.com';
export function publicPath(path) {
  if (path === 'index.html') return '/';
  return path.replace(/\/index\.html$/, '/').replace(/\.html$/, '');
}

// GitHub Pages は同じ HTML を拡張子なしでも配信する。旧形式で開いた時だけ転送する。
export function publicDocument(html, file) {
  const old = '/' + file;
  const paths = [old];
  if (old.endsWith('/index.html')) paths.push(old.slice(0, -5));
  const condition = paths.map(path => 'location.pathname===' + JSON.stringify(path)).join('||');
  const redirect = '<script>if(' + condition +
    ')location.replace(' + JSON.stringify(publicPath(old)) + '+location.search+location.hash)</script>';
  return html.replace(/<head>/i, '$&' + redirect)
    .replace(/https:\/\/cdm-lifesupport\.com\/[\w/-]+\.html\b/g, url => site + publicPath(url.slice(site.length)))
    .replace(/(href=")((?![a-z]+:|\/\/)[\w./-]+\.html)(?=["?#])/gi,
      (_, prefix, path) => prefix + publicPath(path));
}
