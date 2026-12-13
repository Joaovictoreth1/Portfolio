const root = document.documentElement;
const language = document.querySelector('#language');
const themeToggle = document.querySelector('#theme-toggle');
const emailButton = document.querySelector('#email-button');
const dialog = document.querySelector('#email-dialog');
const address = document.querySelector('#address');
const status = document.querySelector('#copy-status');
const labels = [
  ...Array.from(document.querySelectorAll('[data-en]'), node => [node, 'textContent', node.textContent, node.dataset.en]),
  ...Array.from(document.querySelectorAll('[data-en-label]'), node => [node, 'aria-label', node.getAttribute('aria-label'), node.dataset.enLabel]),
  ...Array.from(document.querySelectorAll('[data-en-alt]'), node => [node, 'alt', node.alt, node.dataset.enAlt]),
];

function readPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Apply for this page only. */ }
}

function applyTheme(value) {
  root.dataset.theme = value === 'dark' ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
}

function applyLanguage(value) {
  const english = value === 'en';
  language.value = english ? 'en' : 'pt';
  root.lang = english ? 'en' : 'pt-BR';
  labels.forEach(([node, field, pt, en]) => {
    const translation = english ? en : pt;
    if (field === 'textContent') node.textContent = translation;
    else node.setAttribute(field, translation);
  });
  status.textContent = '';
}

applyTheme(readPreference('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
applyLanguage(readPreference('language'));
themeToggle.addEventListener('click', () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  savePreference('theme', root.dataset.theme);
});
language.addEventListener('change', () => {
  applyLanguage(language.value);
  savePreference('language', language.value);
});
emailButton.addEventListener('click', () => {
  status.textContent = '';
  dialog.showModal();
});
document.querySelector('#copy').addEventListener('click', async () => {
  const english = root.lang === 'en';
  try {
    await navigator.clipboard.writeText(address.textContent);
    status.textContent = english ? 'Copied!' : 'Copiado!';
  } catch {
    status.textContent = english ? 'Could not copy. Select and copy the address manually.' : 'Não foi possível copiar. Selecione e copie o endereço manualmente.';
  }
});
document.querySelector('.controls').hidden = emailButton.hidden = false;
