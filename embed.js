(() => {
  const script = document.currentScript;
  const source = new URL('widget.html', script.src);
  source.searchParams.set('parentOrigin', location.origin);
  const frame = document.createElement('iframe');
  frame.src = source.href;
  frame.title = 'Fender MIX 耳機自由配色';
  frame.loading = 'lazy';
  frame.style.cssText = 'display:block;width:100%;height:1250px;border:0;';
  window.addEventListener('message', event => {
    if (event.origin !== source.origin || event.source !== frame.contentWindow) return;
    const data = event.data;
    if (data && data.type === 'fender-mix-resize' &&
        Number.isFinite(data.height) && data.height > 0 && data.height < 10000) {
      frame.style.height = Math.ceil(data.height) + 'px';
    }
  });
  script.insertAdjacentElement('beforebegin', frame);
})();
