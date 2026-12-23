if (window.top !== window.self) {
  try {
    window.top.location = window.self.location;
  } catch (_) {
    document.documentElement.innerHTML = '';
  }
}
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
if (window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search);
}
window.scrollTo(0, 0);
