'use strict';

const STORAGE_KEY = 'sigmaCommunityDemo_v1';
const seedPosts = [
  { id: 'p1', author: 'Nadia', initials: 'N', time: 'Baru saja', topic: 'Sains', text: 'Menurut kalian, penemuan sains apa yang paling berpengaruh terhadap kehidupan sehari-hari? Aku tertarik membahas bagaimana teknologi sederhana bisa mengubah banyak hal.', likes: 18, liked: false, saved: false },
  { id: 'p2', author: 'Raka', initials: 'R', time: '12 menit lalu', topic: 'Teknologi', text: 'Lagi belajar membuat website dengan HTML, CSS, dan JavaScript. Ternyata memahami dasar-dasarnya jauh lebih penting daripada langsung mengejar framework. Ada yang punya tips belajar yang konsisten?', likes: 12, liked: false, saved: false },
  { id: 'p3', author: 'Dimas', initials: 'D', time: '1 jam lalu', topic: 'Gaming', text: 'Kalau membuat game indie, menurut kalian mana yang sebaiknya diprioritaskan dulu: mekanik permainan, cerita, atau desain level? Yuk diskusi!', likes: 9, liked: false, saved: false }
];

const $ = (selector) => document.querySelector(selector);
let state = loadState();
let activeView = 'home';
let activeTopic = '';
let toastTimer;

function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed && Array.isArray(parsed.posts)) return parsed;
  } catch (error) {
    console.warn('Data demo tidak dapat dibaca; memakai data awal.', error);
  }
  return { posts: seedPosts, theme: 'dark' };
}
function saveState() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (error) { showToast('Penyimpanan browser penuh atau tidak tersedia.'); }
}
function effectiveTheme(theme) {
  if (theme === 'device') return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  return theme;
}
function applyTheme() {
  document.documentElement.dataset.theme = effectiveTheme(state.theme || 'dark');
  $('#themeSelect').value = state.theme || 'dark';
}
function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
function filteredPosts() {
  const query = $('#searchInput').value.trim().toLowerCase();
  let posts = [...state.posts];
  if (activeView === 'saved') posts = posts.filter((post) => post.saved);
  if (activeTopic) posts = posts.filter((post) => post.topic === activeTopic);
  if (query) posts = posts.filter((post) => `${post.author} ${post.topic} ${post.text}`.toLowerCase().includes(query));
  if ($('#sortSelect').value === 'popular') posts.sort((a, b) => b.likes - a.likes);
  else posts.sort((a, b) => String(b.id).localeCompare(String(a.id)));
  return posts;
}
function postCard(post) {
  return `<article class="panel post-card" data-post-id="${escapeHTML(post.id)}">
    <div class="post-header"><div class="post-avatar">${escapeHTML(post.initials || post.author.slice(0,1).toUpperCase())}</div><div><div class="post-author">${escapeHTML(post.author)}</div><div class="post-meta">${escapeHTML(post.time)} · SIGMA member</div></div><span class="post-topic">${escapeHTML(post.topic)}</span></div>
    <p class="post-body">${escapeHTML(post.text)}</p>
    <div class="post-actions"><button class="post-action ${post.liked ? 'liked' : ''}" data-action="like">♥ ${post.likes} Suka</button><button class="post-action" data-action="comment">▢ Komentar</button><button class="post-action ${post.saved ? 'liked' : ''}" data-action="save">▱ ${post.saved ? 'Tersimpan' : 'Simpan'}</button></div>
  </article>`;
}
function render() {
  const posts = filteredPosts();
  $('#feedList').innerHTML = posts.map(postCard).join('');
  $('#emptyState').hidden = posts.length !== 0;
  if (activeView === 'saved') $('#feedTitle').textContent = 'Postingan tersimpan';
  else if (activeTopic) $('#feedTitle').textContent = `Topik: ${activeTopic}`;
  else if (activeView === 'explore') $('#feedTitle').textContent = 'Jelajahi komunitas';
  else if (activeView === 'leaderboard') $('#feedTitle').textContent = 'Papan peringkat (demo)';
  else $('#feedTitle').textContent = 'Diskusi terbaru';
}
function publishPost() {
  const text = $('#postText').value.trim();
  if (text.length < 3) return showToast('Tulis sedikit lebih banyak sebelum memposting.');
  const topic = $('#postTopic').value;
  state.posts.unshift({ id: `p${Date.now()}`, author: 'Kamu', initials: 'K', time: 'Baru saja', topic, text, likes: 0, liked: false, saved: false });
  $('#postText').value = '';
  activeView = 'home'; activeTopic = '';
  document.querySelectorAll('.nav-item').forEach((button) => button.classList.toggle('active', button.dataset.view === 'home'));
  saveState(); render(); showToast('Postingan ditambahkan ke demo komunitas.');
}
$('#publishButton').addEventListener('click', publishPost);
$('#postText').addEventListener('keydown', (event) => { if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') publishPost(); });
$('#searchInput').addEventListener('input', render);
$('#sortSelect').addEventListener('change', render);
$('#themeSelect').addEventListener('change', (event) => { state.theme = event.target.value; saveState(); applyTheme(); });
window.matchMedia('(prefers-color-scheme: light)').addEventListener?.('change', () => { if (state.theme === 'device') applyTheme(); });

document.querySelectorAll('.nav-item').forEach((button) => button.addEventListener('click', () => {
  activeView = button.dataset.view; activeTopic = '';
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item === button));
  if (activeView === 'leaderboard') showToast('Papan peringkat akan diaktifkan setelah backend tersedia.');
  render();
}));
document.querySelectorAll('.topic-link').forEach((button) => button.addEventListener('click', () => {
  activeTopic = button.dataset.topic; activeView = 'home';
  document.querySelectorAll('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.view === 'home'));
  render();
}));
$('#feedList').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const article = button.closest('[data-post-id]');
  const post = state.posts.find((item) => item.id === article.dataset.postId);
  if (!post) return;
  if (button.dataset.action === 'like') { post.liked = !post.liked; post.likes += post.liked ? 1 : -1; }
  if (button.dataset.action === 'save') { post.saved = !post.saved; showToast(post.saved ? 'Postingan disimpan di perangkat ini.' : 'Postingan dihapus dari simpanan.'); }
  if (button.dataset.action === 'comment') return showToast('Komentar memerlukan akun dan database.');
  saveState(); render();
});
$('#profileButton').addEventListener('click', () => showToast('Profil akun akan tersedia setelah Firebase Auth dihubungkan.'));
$('#guidelinesLink').addEventListener('click', (event) => { event.preventDefault(); showToast('Hormati sesama, hindari spam, dan jaga privasi.'); });
applyTheme(); render();
