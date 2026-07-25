export function matchRoute(url, routes) {
  const pathname = String(url || '/').split(/[?#]/, 1)[0] || '/';
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
  return routes.includes(path) ? path : routes[0];
}

export function createRouter(routes, onRender) {
  let activeRoute = matchRoute(window.location.pathname, routes);

  function render() {
    activeRoute = matchRoute(window.location.pathname, routes);
    onRender(activeRoute);
  }

  function navigate(path) {
    history.pushState({}, '', path);
    render();
  }

  function onClick(event) {
    if (event.defaultPrevented || event.button > 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest?.('[data-link]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('/')) return;
    event.preventDefault();
    navigate(href);
  }

  function start() {
    window.addEventListener('popstate', render);
    document.addEventListener('click', onClick);
    render();
  }

  return { navigate, start, current: () => activeRoute };
}
