'use strict';

const root = document.documentElement;
const byId = (id) => document.getElementById(id);
const theme = byId('theme');
theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  theme.setAttribute('aria-pressed', root.dataset.theme === 'dark');
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

const dialog = byId('search');
const menu = byId('menu');
const more = byId('more');
function expanded(button) {
  if (!button) return false;
  return button.getAttribute('aria-expanded') === 'true';
}
function setExpanded(button, state) {
  if (!button) return;
  button.setAttribute('aria-expanded', state);
  const target = byId(button.getAttribute('aria-controls'));
  if (target) target.classList.toggle('open', state);
}
for (const button of [menu, more]) {
  if (!button) continue;
  button.addEventListener('click', event => {
    setExpanded(button, !expanded(button));
    if (button === menu && expanded(menu) && event.detail === 0) {
      byId('nav').querySelector('a').focus();
    }
  });
}
function closeOutside(event) {
  if (!event.target.closest('.personal-nav')) setExpanded(more, false);
  if (menu && !event.target.closest('#menu, #nav')) setExpanded(menu, false);
}
window.matchMedia('(max-width: 1010px)').addEventListener('change', () => {
  setExpanded(menu, false);
  setExpanded(more, false);
});
document.addEventListener('click', closeOutside);
document.addEventListener('focusin', closeOutside);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.isComposing) return;
  if (dialog.open) {
    event.preventDefault();
    dialog.close();
    return;
  }
  for (const button of [more, menu]) {
    if (!expanded(button)) continue;
    setExpanded(button, false);
    button.focus();
    break;
  }
});

const input = dialog.querySelector('input');
const statusLine = dialog.querySelector('[role="status"]');
const results = dialog.querySelector('.results');
const normalize = (text) => text.normalize('NFKC').toLowerCase().replace(/\s+/g, '');
let index;
function renderResults() {
  if (!index) return;
  const query = normalize(input.value);
  const matches = index.filter(item => item.key.includes(query));
  results.replaceChildren();
  statusLine.textContent = query ? (matches.length ? '검색 결과 ' + matches.length + '건' : '검색 결과가 없습니다.') : '전체 글 및 페이지';
  for (const item of matches) {
    const link = document.createElement('a');
    link.href = item.url;
    const topic = document.createElement('span');
    topic.textContent = item.section;
    link.append(topic, item.name);
    link.addEventListener('click', () => dialog.close());
    results.append(link);
  }
}
async function openSearch() {
  dialog.showModal();
  input.select();
  if (!index) {
    statusLine.textContent = '검색 목록을 불러오는 중입니다.';
    try {
      const response = await fetch(results.dataset.index);
      if (!response.ok) throw new Error();
      const items = await response.json();
      index = items.map(item => ({...item, key: normalize([item.name, item.section, item.text].join(' '))}));
    } catch {
      statusLine.textContent = '검색 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
      return;
    }
  }
  renderResults();
}
byId('find').addEventListener('click', event => {
  if (!dialog.showModal) return;
  event.preventDefault();
  openSearch();
});
document.addEventListener('keydown', event => {
  if (dialog.open || !dialog.showModal || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.key === '/' && !event.target.matches('input, textarea, select, [contenteditable]')) {
    event.preventDefault();
    openSearch();
  }
});
input.addEventListener('input', renderResults);
input.addEventListener('keydown', event => {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    results.querySelector('a')?.click();
  }
});
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

if (byId('section')) {
  const filters = [byId('section'), byId('tag')];
  const cards = [...document.querySelectorAll('.row')];
  function filterPosts() {
    const params = new URLSearchParams(location.search);
    for (const field of filters) {
      field.value = params.get(field.id) || '';
      if (field.selectedIndex < 0) field.selectedIndex = 0;
    }
    const [section, tag] = filters.map(field => field.value);
    let total = 0;
    for (const card of cards) {
      const inSection = !section || card.dataset.section === section;
      const hasTag = !tag || JSON.parse(card.dataset.tags).includes(tag);
      card.hidden = !inSection || !hasTag;
      if (!card.hidden) total++;
    }
    byId('count').textContent = total + '편';
    byId('empty').hidden = total > 0;
  }
  for (const field of filters) {
    field.addEventListener('change', () => {
      const url = new URL(location.href);
      if (field.value) url.searchParams.set(field.id, field.value);
      else url.searchParams.delete(field.id);
      history.pushState(null, '', url);
      filterPosts();
    });
  }
  window.addEventListener('popstate', filterPosts);
  filterPosts();
}
