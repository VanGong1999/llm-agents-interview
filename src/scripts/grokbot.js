const root = document.querySelector('[data-grokbot]');
const toolbar = root?.querySelector('[data-grok-toolbar]');
if (toolbar) {
  const storageKey = 'en-grokbot-reading';
  const days = [...root.querySelectorAll('[data-grok-day]')];
  const cards = [...root.querySelectorAll('[data-grok-card]')];
  const topic = root.querySelector('[data-grok-topic]');
  const category = root.querySelector('[data-grok-category]');
  const savedOnly = root.querySelector('[data-grok-saved-only]');
  const savedCount = root.querySelector('[data-grok-saved-count]');
  const copySaved = root.querySelector('[data-grok-copy-saved]');
  const empty = root.querySelector('[data-grok-empty]');
  const status = root.querySelector('[data-grok-status]');
  const dialog = root.querySelector('[data-grok-dialog]');
  const textarea = dialog.querySelector('textarea');
  let saved = new Set();
  try {
    const values = JSON.parse(localStorage.getItem(storageKey) || '[]');
    if (Array.isArray(values)) saved = new Set(values);
  } catch { /* The page can still use an in-memory reading list. */ }
  let filtering = false;

  function labelEditions() {
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' }).format(new Date());
    for (const day of days) {
      const heading = day.querySelector('[data-grok-featured-heading]');
      if (heading) heading.textContent = day.dataset.grokDay === today ? '今日必读' : '本期必读';
    }
  }

  function showList() {
    const filtered = Boolean(topic.value || category.value || savedOnly.checked);
    const changeArchive = filtered !== filtering;
    filtering = filtered;
    let anyVisible = false;
    for (const day of days) {
      const featured = day.querySelector('[data-grok-featured]');
      const featuredHeading = day.querySelector('[data-grok-featured-heading]');
      const more = day.querySelector('[data-grok-more]');
      const buttons = day.querySelectorAll('[data-grok-save]');
      for (const button of buttons) {
        const card = button.closest('[data-grok-card]');
        const isSaved = saved.has(card.dataset.url);
        button.setAttribute('aria-pressed', String(isSaved));
        card.hidden = (savedOnly.checked && !isSaved) ||
          (topic.value !== '' && !card.dataset.topics.split('|').includes(topic.value)) ||
          (category.value === 'practice' ? card.dataset.practice !== 'true' :
            category.value !== '' && card.dataset.category !== category.value);
      }
      for (const group of day.querySelectorAll('[data-grok-group]')) {
        group.hidden = !group.querySelector('[data-grok-card]:not([hidden])');
      }
      if (featured) featured.hidden = featuredHeading.hidden = !featured.querySelector('[data-grok-card]:not([hidden])');
      if (more) {
        more.hidden = !more.querySelector('[data-grok-group]:not([hidden])');
        if (filtering || changeArchive) more.open = filtering || !featured;
      }
      day.hidden = !day.querySelector('[data-grok-card]:not([hidden])');
      if (filtering || changeArchive) day.open = filtering ? !day.hidden : day === days[0];
      anyVisible ||= !day.hidden;
    }
    const count = cards.filter(card => saved.has(card.dataset.url)).length;
    savedCount.textContent = String(count);
    copySaved.disabled = count === 0;
    empty.hidden = anyVisible;
  }

  async function copy(links) {
    const text = links.join('\n');
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = `已复制 ${links.length} 条链接。`;
    } catch {
      textarea.value = text;
      dialog.showModal();
      textarea.select();
    }
  }

  toolbar.hidden = false;
  for (const button of root.querySelectorAll('[data-grok-save], [data-grok-copy-day]')) button.hidden = false;
  toolbar.addEventListener('change', showList);
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.matches('[data-grok-save]')) {
      const { url } = button.closest('[data-grok-card]').dataset;
      if (saved.has(url)) saved.delete(url);
      else saved.add(url);
      try { localStorage.setItem(storageKey, JSON.stringify([...saved])); }
      catch { status.textContent = '当前浏览器无法保存精读标记，刷新后可能丢失。'; }
      showList();
    }
    if (button.matches('[data-grok-copy-day]')) {
      const day = button.closest('[data-grok-day]');
      void copy([...day.querySelectorAll('[data-grok-card]')].map(card => card.dataset.url));
    }
    if (button === copySaved) {
      void copy(cards.filter(card => saved.has(card.dataset.url)).map(card => card.dataset.url));
    }
  });
  labelEditions();
  document.addEventListener('visibilitychange', labelEditions);
  showList();
}
