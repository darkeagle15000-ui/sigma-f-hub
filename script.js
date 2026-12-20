import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js';
import {
  getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword,
  createUserWithEmailAndPassword, updateProfile, onAuthStateChanged,
  signOut, setPersistence, browserLocalPersistence
} from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js';
import {
  getFirestore, collection, addDoc, query, orderBy, limit, onSnapshot,
  doc, setDoc, getDoc, getDocs, deleteDoc, updateDoc, serverTimestamp,
  getCountFromServer
} from 'https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js';

'use strict';

// Public Firebase web configuration for the existing SIGMA Firebase project.
// Never place service-account keys or private server credentials in this file.
const firebaseConfig = {
  apiKey: 'AIzaSyAfAXTqt901bg-lmedp_lVz-pr0qqOTNE4',
  authDomain: 'sigmafdailytimes.firebaseapp.com',
  projectId: 'sigmafdailytimes',
  storageBucket: 'sigmafdailytimes.firebasestorage.app',
  messagingSenderId: '1064256594893',
  appId: '1:1064256594893:web:2888cfea4f877321981a84',
  measurementId: 'G-NMWZL6TB4W'
};

const translations = {
  id: {
    'search.placeholder':'Cari diskusi, anggota, atau topik...', 'auth.signIn':'Masuk','auth.signOut':'Keluar','auth.kicker':'YOUR COMMUNITY STARTS HERE','auth.signInTitle':'Selamat datang kembali.','auth.signInSubtitle':'Masuk untuk melanjutkan percakapanmu.','auth.google':'Lanjutkan dengan Google','auth.or':'atau gunakan email','auth.displayName':'Nama tampilan','auth.email':'Email','auth.password':'Kata sandi','auth.noAccount':'Belum punya akun?','auth.createAccount':'Buat akun','auth.hasAccount':'Sudah punya akun?','auth.legal':'Dengan melanjutkan, kamu setuju menjaga komunitas tetap aman dan saling menghormati.',
    'nav.main':'MENU UTAMA','nav.home':'Beranda','nav.explore':'Jelajahi','nav.discussions':'Diskusi','nav.saved':'Tersimpan','nav.leaderboard':'Peringkat','nav.profile':'Profil saya','nav.settings':'Pengaturan','topics.title':'RUANG TOPIK','rail.promoTitle':'Think together.','rail.promoText':'A better idea starts with a good conversation.','rail.version':'Versi 1.0',
    'hero.kicker':'A PLACE FOR CURIOUS MINDS','hero.title':'Ideas are better<br><em>when shared.</em>','hero.description':'Temukan orang-orang dengan rasa ingin tahu yang sama. Mulai percakapan, bagikan karya, dan tumbuh bersama.','hero.cta':'Mulai berdiskusi','stats.discussions':'Diskusi','stats.members':'Anggota','stats.rooms':'Ruang topik',
    'feed.kicker':'THE COMMUNITY','feed.latest':'Diskusi terbaru','feed.sortLatest':'Terbaru','feed.sortPopular':'Terpopuler','feed.tabAll':'Untuk kamu','feed.tabFollowing':'Disukai','feed.tabQuestions':'Pertanyaan','composer.placeholder':'Apa yang ingin kamu bagikan hari ini?','composer.public':'Postingan dapat dilihat komunitas','composer.publish':'Posting','empty.title':'Belum ada diskusi di sini','empty.description':'Jadilah orang pertama yang memulai percakapan.',
    'topic.General':'Umum','topic.Science':'Sains','topic.Technology':'Teknologi','topic.Gaming':'Gaming','topic.Creativity':'Kreativitas',
    'member.kicker':'YOUR SPACE','member.title':'Ruang anggota','member.description':'Masuk untuk membuat postingan, menyimpan ide, dan ikut berdiskusi dengan anggota lain.','member.cta':'Gabung komunitas ↗','trend.kicker':"WHAT'S HAPPENING",'trend.title':'Topik populer','trend.tech':'Dunia digital & inovasi','trend.science':'Pengetahuan & penemuan','trend.gaming':'Game & pengembangan','trend.creativity':'Karya, desain & ide','guidelines.kicker':'COMMUNITY FIRST','guidelines.title':'Jaga ruang ini tetap positif.','guidelines.description':'Berbeda pendapat boleh. Tetap hormati orangnya, bukan hanya idenya.','guidelines.link':'Baca panduan komunitas ↗','footer.tagline':'Built for curious minds.',
    'notifications.kicker':'STAY IN THE LOOP','notifications.title':'Notifikasi','notifications.description':'Pengaturan notifikasi dapat kamu kelola dari halaman Settings. Push notification browser memerlukan konfigurasi tambahan.','notifications.settings':'Buka pengaturan',
    'settings.kicker':'MAKE IT YOURS','settings.title':'Pengaturan','settings.description':'Atur pengalaman SIGMA COMMUNITY sesuai kebutuhanmu.','settings.account':'Akun & profil','settings.preferences':'Preferensi','settings.privacy':'Notifikasi','settings.profileTitle':'Profil publik','settings.profileDesc':'Informasi ini terlihat oleh anggota komunitas lainnya.','settings.displayName':'Nama tampilan','settings.bio':'Bio singkat','settings.bioPlaceholder':'Ceritakan sedikit tentang dirimu...','settings.saveProfile':'Simpan profil','settings.savePreferences':'Simpan preferensi','settings.saveNotifications':'Simpan pengaturan','settings.interfaceTitle':'Tampilan & bahasa','settings.interfaceDesc':'Sesuaikan cara SIGMA COMMUNITY tampil di perangkatmu.','settings.theme':'Tema website','settings.themeDesc':'Pilih tampilan gelap, terang, atau ikuti perangkat.','settings.language':'Bahasa','settings.languageDesc':'Bahasa untuk menu dan antarmuka website.','settings.dark':'Gelap','settings.light':'Terang','settings.device':'Ikuti perangkat','settings.indonesian':'Bahasa Indonesia','settings.english':'English','settings.notificationTitle':'Preferensi notifikasi','settings.notificationDesc':'Atur jenis pemberitahuan yang ingin kamu lihat.','settings.emailNotice':'Pemberitahuan aktivitas','settings.emailNoticeDesc':'Preferensi untuk update aktivitas komunitas.','settings.productNotice':'Info produk SIGMA','settings.productNoticeDesc':'Pembaruan fitur dan pengumuman komunitas.','settings.saved':'Pengaturan berhasil disimpan.','settings.loginRequired':'Masuk untuk mengubah profil akun.',
    'pages.explore':'Jelajahi komunitas','pages.exploreDesc':'Temukan ruang yang sesuai dengan rasa ingin tahumu.','pages.discussions':'Semua diskusi','pages.discussionsDesc':'Percakapan terbaru dari seluruh ruang komunitas.','pages.saved':'Postingan tersimpan','pages.savedDesc':'Kumpulan ide yang kamu simpan untuk dibaca lagi.','pages.leaderboard':'Papan peringkat','pages.leaderboardDesc':'Apresiasi untuk anggota yang aktif membangun percakapan.','pages.profile':'Profil saya','pages.profileDesc':'Ruang pribadi dan aktivitas komunitasmu.','pages.noSaved':'Belum ada postingan tersimpan.','pages.noProfile':'Masuk untuk melihat profil dan aktivitasmu.','pages.leaderboardNote':'Peringkat anggota akan ditampilkan setelah komunitas memiliki aktivitas yang cukup.','pages.exploreHint':'Pilih topik untuk melihat percakapan di dalamnya.',
    'post.like':'Suka','post.liked':'Disukai','post.comment':'Komentar','post.save':'Simpan','post.saved':'Tersimpan','post.reply':'Kirim','post.commentPlaceholder':'Tulis komentar...','post.noComments':'Belum ada komentar. Mulai percakapan!','post.delete':'Hapus','post.edit':'Edit','post.confirmDelete':'Hapus postingan ini?','post.edited':'Postingan diperbarui.','post.deleted':'Postingan dihapus.','post.report':'Laporkan','post.reportSent':'Terima kasih. Laporan dicatat untuk ditinjau.','post.member':'Anggota SIGMA','post.justNow':'Baru saja','post.minuteAgo':'menit lalu','post.hourAgo':'jam lalu','post.dayAgo':'hari lalu','post.loginToLike':'Masuk untuk menyukai postingan.','post.loginToComment':'Masuk untuk menulis komentar.','post.loginToSave':'Masuk untuk menyimpan postingan.','post.created':'Postingan berhasil diterbitkan.','post.createError':'Postingan gagal dibuat. Periksa koneksi dan aturan Firestore.',
    'toast.firebase':'Koneksi Firebase belum dikonfigurasi. Periksa README.md.','toast.authError':'Tidak dapat masuk. Periksa email, kata sandi, dan pengaturan Firebase.','toast.profileSaved':'Profil berhasil diperbarui.','toast.signOut':'Kamu sudah keluar.','toast.googleError':'Google Sign-In gagal. Periksa Authorized Domains Firebase.','toast.searchEmpty':'Tidak ada hasil yang cocok.','toast.copied':'Tautan disalin.','auth.signupTitle':'Buat ruang untuk idemu.','auth.signupSubtitle':'Daftar dan mulai terhubung dengan komunitas.','auth.signupButton':'Buat akun','auth.signupSuccess':'Akun berhasil dibuat. Selamat datang!'
  },
  en: {
    'search.placeholder':'Search discussions, members, or topics...','auth.signIn':'Sign in','auth.signOut':'Sign out','auth.kicker':'YOUR COMMUNITY STARTS HERE','auth.signInTitle':'Welcome back.','auth.signInSubtitle':'Sign in to continue your conversations.','auth.google':'Continue with Google','auth.or':'or continue with email','auth.displayName':'Display name','auth.email':'Email','auth.password':'Password','auth.noAccount':"Don't have an account?",'auth.createAccount':'Create account','auth.hasAccount':'Already have an account?','auth.legal':'By continuing, you agree to keep the community safe and respectful.',
    'nav.main':'MAIN MENU','nav.home':'Home','nav.explore':'Explore','nav.discussions':'Discussions','nav.saved':'Saved','nav.leaderboard':'Leaderboard','nav.profile':'My profile','nav.settings':'Settings','topics.title':'TOPIC ROOMS','rail.promoTitle':'Think together.','rail.promoText':'A better idea starts with a good conversation.','rail.version':'Version 1.0',
    'hero.kicker':'A PLACE FOR CURIOUS MINDS','hero.title':'Ideas are better<br><em>when shared.</em>','hero.description':'Meet people who share your curiosity. Start conversations, share your work, and grow together.','hero.cta':'Start a discussion','stats.discussions':'Discussions','stats.members':'Members','stats.rooms':'Topic rooms',
    'feed.kicker':'THE COMMUNITY','feed.latest':'Latest discussions','feed.sortLatest':'Latest','feed.sortPopular':'Most popular','feed.tabAll':'For you','feed.tabFollowing':'Liked','feed.tabQuestions':'Questions','composer.placeholder':'What would you like to share today?','composer.public':'Your post will be visible to the community','composer.publish':'Post','empty.title':'No discussions here yet','empty.description':'Be the first to start a conversation.',
    'topic.General':'General','topic.Science':'Science','topic.Technology':'Technology','topic.Gaming':'Gaming','topic.Creativity':'Creativity',
    'member.kicker':'YOUR SPACE','member.title':'Member space','member.description':'Sign in to publish posts, save ideas, and join conversations with other members.','member.cta':'Join community ↗','trend.kicker':"WHAT'S HAPPENING",'trend.title':'Trending topics','trend.tech':'Digital world & innovation','trend.science':'Knowledge & discoveries','trend.gaming':'Games & development','trend.creativity':'Art, design & ideas','guidelines.kicker':'COMMUNITY FIRST','guidelines.title':'Keep this space positive.','guidelines.description':'Disagreement is welcome. Respect the person, not just the idea.','guidelines.link':'Read community guidelines ↗','footer.tagline':'Built for curious minds.',
    'notifications.kicker':'STAY IN THE LOOP','notifications.title':'Notifications','notifications.description':'Manage notification preferences from Settings. Browser push notifications require additional setup.','notifications.settings':'Open settings',
    'settings.kicker':'MAKE IT YOURS','settings.title':'Settings','settings.description':'Customize your SIGMA COMMUNITY experience.','settings.account':'Account & profile','settings.preferences':'Preferences','settings.privacy':'Notifications','settings.profileTitle':'Public profile','settings.profileDesc':'This information is visible to other community members.','settings.displayName':'Display name','settings.bio':'Short bio','settings.bioPlaceholder':'Tell the community a little about yourself...','settings.saveProfile':'Save profile','settings.savePreferences':'Save preferences','settings.saveNotifications':'Save notification settings','settings.interfaceTitle':'Appearance & language','settings.interfaceDesc':'Customize how SIGMA COMMUNITY looks on your device.','settings.theme':'Website theme','settings.themeDesc':'Choose dark, light, or follow your device.','settings.language':'Language','settings.languageDesc':'Language used throughout the interface.','settings.dark':'Dark','settings.light':'Light','settings.device':'Follow device','settings.indonesian':'Bahasa Indonesia','settings.english':'English','settings.notificationTitle':'Notification preferences','settings.notificationDesc':'Choose the types of updates you want to receive.','settings.emailNotice':'Activity updates','settings.emailNoticeDesc':'Preferences for community activity updates.','settings.productNotice':'SIGMA product news','settings.productNoticeDesc':'Feature updates and community announcements.','settings.saved':'Settings saved.','settings.loginRequired':'Sign in to edit your account profile.',
    'pages.explore':'Explore the community','pages.exploreDesc':'Find a room that matches your curiosity.','pages.discussions':'All discussions','pages.discussionsDesc':'Latest conversations from across the community.','pages.saved':'Saved posts','pages.savedDesc':'Ideas you saved to revisit later.','pages.leaderboard':'Community leaderboard','pages.leaderboardDesc':'Recognizing members who help conversations grow.','pages.profile':'My profile','pages.profileDesc':'Your personal space and community activity.','pages.noSaved':'You have not saved any posts yet.','pages.noProfile':'Sign in to see your profile and activity.','pages.leaderboardNote':'Member rankings will appear as the community becomes more active.','pages.exploreHint':'Choose a topic to see conversations inside it.',
    'post.like':'Like','post.liked':'Liked','post.comment':'Comment','post.save':'Save','post.saved':'Saved','post.reply':'Send','post.commentPlaceholder':'Write a comment...','post.noComments':'No comments yet. Start the conversation!','post.delete':'Delete','post.edit':'Edit','post.confirmDelete':'Delete this post?','post.edited':'Post updated.','post.deleted':'Post deleted.','post.report':'Report','post.reportSent':'Thank you. Your report has been recorded for review.','post.member':'SIGMA member','post.justNow':'Just now','post.minuteAgo':'min ago','post.hourAgo':'hr ago','post.dayAgo':'days ago','post.loginToLike':'Sign in to like this post.','post.loginToComment':'Sign in to write a comment.','post.loginToSave':'Sign in to save this post.','post.created':'Your post has been published.','post.createError':'Could not publish. Check your connection and Firestore rules.',
    'toast.firebase':'Firebase is not configured. Check README.md.','toast.authError':'Sign-in failed. Check your email, password, and Firebase settings.','toast.profileSaved':'Profile updated.','toast.signOut':'You have signed out.','toast.googleError':'Google Sign-In failed. Check Firebase Authorized Domains.','toast.searchEmpty':'No matching results.','toast.copied':'Link copied.','auth.signupTitle':'Make room for your ideas.','auth.signupSubtitle':'Create an account and join the community.','auth.signupButton':'Create account','auth.signupSuccess':'Account created. Welcome!'
  }
};

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const STORAGE_KEY = 'sigmaCommunitySettings_v2';
const topics = ['General','Science','Technology','Gaming','Creativity'];
let settings = loadSettings();
let currentUser = null;
let currentProfile = null;
let allPosts = [];
let savedPostIds = new Set();
let likedPostIds = new Set();
let likeCounts = new Map();
let activeView = 'home';
let activeTopic = '';
let activeFeedTab = 'all';
let authMode = 'signin';
let unsubPosts = null;
let toastTimer = null;
let currentCommentsPost = null;
let firebaseReady = false;
let auth, db, googleProvider;

function loadSettings(){
  try { return {theme:'dark', language:'id', activityNotice:true, productNotice:false, ...(JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}'))}; }
  catch { return {theme:'dark', language:'id', activityNotice:true, productNotice:false}; }
}
function saveSettings(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(settings)); }
function t(key){ return translations[settings.language]?.[key] ?? translations.id[key] ?? key; }
function escapeHTML(value=''){ return String(value).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function effectiveTheme(){ if(settings.theme==='device') return matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'; return settings.theme; }
function applyTheme(){ document.documentElement.dataset.theme=effectiveTheme(); const meta=$('meta[name="theme-color"]'); if(meta) meta.content=effectiveTheme()==='light'?'#f3f4f7':'#101116'; }
function applyLanguage(){
  document.documentElement.lang=settings.language;
  $$('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
  $$('[data-i18n-html]').forEach(el=>el.innerHTML=t(el.dataset.i18nHtml));
  $$('[data-i18n-placeholder]').forEach(el=>el.placeholder=t(el.dataset.i18nPlaceholder));
  $$('[data-topic-label]').forEach(el=>el.textContent=t(`topic.${el.dataset.topicLabel}`));
  if($('#sortSelect')) $('#sortSelect').innerHTML=`<option value="new">${t('feed.sortLatest')}</option><option value="popular">${t('feed.sortPopular')}</option>`;
  if($('#postTopic')) $('#postTopic').innerHTML=topics.map(topic=>`<option value="${topic}">${t(`topic.${topic}`)}</option>`).join('');
  if(activeView==='home') renderFeed(); else renderCurrentView();
  updateAuthUI();
}
function showToast(message){ const el=$('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2700); }
function openModal(id){ const el=document.getElementById(id); if(el){el.hidden=false;document.body.style.overflow='hidden';} }
function closeModal(id){ const el=document.getElementById(id); if(el){el.hidden=true;document.body.style.overflow='';} }
function topicLabel(topic){ return t(`topic.${topic}`); }
function avatarMarkup(name, photo, extra=''){ const initials=(name||'S').trim().slice(0,1).toUpperCase(); return `<span class="avatar ${extra}">${photo?`<img src="${escapeHTML(photo)}" alt="">`:escapeHTML(initials)}</span>`; }
function postAvatarMarkup(name, photo){ const initials=(name||'S').trim().slice(0,1).toUpperCase(); return `<span class="post-avatar">${photo?`<img src="${escapeHTML(photo)}" alt="">`:escapeHTML(initials)}</span>`; }
function relativeTime(timestamp){
  if(!timestamp?.toDate) return t('post.justNow');
  const minutes=Math.max(0,Math.floor((Date.now()-timestamp.toDate().getTime())/60000));
  if(minutes<1) return t('post.justNow');
  if(minutes<60) return `${minutes} ${t('post.minuteAgo')}`;
  const hours=Math.floor(minutes/60); if(hours<24) return `${hours} ${t('post.hourAgo')}`;
  return `${Math.floor(hours/24)} ${t('post.dayAgo')}`;
}

// Initialize Firebase. The site still renders its interface if setup is incomplete.
try {
  if(firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('REPLACE_')) {
    const app=initializeApp(firebaseConfig);
    auth=getAuth(app); db=getFirestore(app); googleProvider=new GoogleAuthProvider();
    await setPersistence(auth,browserLocalPersistence);
    firebaseReady=true;
  }
} catch(error){ console.error('Firebase initialization:',error); }

function updateAuthUI(){
  const loggedIn=!!currentUser;
  $('#openAuthButton').hidden=loggedIn;
  $('#userMenuButton').hidden=!loggedIn;
  $('#memberJoinButton').hidden=loggedIn;
  if(loggedIn){
    const name=currentProfile?.displayName||currentUser.displayName||currentUser.email?.split('@')[0]||'Member';
    $('#headerUserName').textContent=name.split(' ')[0];
    $('#headerAvatar').innerHTML=currentUser.photoURL?`<img src="${escapeHTML(currentUser.photoURL)}" alt="">`:escapeHTML(name[0]?.toUpperCase()||'S');
    $('#composerAvatar').innerHTML=currentUser.photoURL?`<img src="${escapeHTML(currentUser.photoURL)}" alt="">`:escapeHTML(name[0]?.toUpperCase()||'S');
  } else {
    $('#headerUserName').textContent='Member'; $('#headerAvatar').textContent='S'; $('#composerAvatar').textContent='Σ';
  }
}

function startPostsListener(){
  if(!firebaseReady) return;
  if(unsubPosts) unsubPosts();
  const postsQuery=query(collection(db,'communityPosts'),orderBy('createdAt','desc'),limit(40));
  unsubPosts=onSnapshot(postsQuery,async snapshot=>{
    allPosts=snapshot.docs.map(d=>({id:d.id,...d.data()}));
    await refreshLikeInfo(); renderCurrentView(); updateStats();
  },error=>{ console.error('Posts listener:',error); showToast(t('post.createError')); });
}
async function refreshLikeInfo(){
  likedPostIds=new Set(); likeCounts=new Map();
  if(!firebaseReady) return;
  await Promise.all(allPosts.slice(0,30).map(async post=>{
    try{
      const snap=await getDocs(collection(db,'communityPosts',post.id,'likes'));
      likeCounts.set(post.id,snap.size);
      if(currentUser && snap.docs.some(d=>d.id===currentUser.uid)) likedPostIds.add(post.id);
    }catch(error){ console.warn('Like lookup:',error); }
  }));
}
async function loadSavedPosts(){
  savedPostIds=new Set();
  if(!firebaseReady||!currentUser) return;
  try{
    const snap=await getDocs(collection(db,'communityUsers',currentUser.uid,'saved'));
    snap.forEach(d=>savedPostIds.add(d.id));
  }catch(error){ console.warn('Saved posts:',error); }
}
async function updateStats(){
  $('#statPosts').textContent=String(allPosts.length);
  if(!firebaseReady){$('#statMembers').textContent='—';return;}
  try{ const count=await getCountFromServer(collection(db,'communityProfiles')); $('#statMembers').textContent=String(count.data().count); }
  catch{$('#statMembers').textContent='—';}
}
async function ensureProfile(user){
  if(!firebaseReady||!user) return;
  const ref=doc(db,'communityProfiles',user.uid);
  try{
    const snap=await getDoc(ref);
    if(snap.exists()) currentProfile=snap.data();
    else {
      currentProfile={displayName:user.displayName||user.email?.split('@')[0]||'SIGMA Member',bio:'',photoURL:user.photoURL||''};
      await setDoc(ref,{...currentProfile,createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
    }
  }catch(error){console.error('Profile load:',error);currentProfile={displayName:user.displayName||'SIGMA Member',bio:'',photoURL:user.photoURL||''};}
}

function setView(view){
  activeView=view; activeTopic='';
  $$('.nav-link[data-view]').forEach(btn=>btn.classList.toggle('active',btn.dataset.view===view));
  $('#homeView').hidden=view!=='home'; $('#secondaryView').hidden=view==='home'; $('#rightColumn').hidden=view!=='home';
  $('#mainContent').focus({preventScroll:true});
  renderCurrentView();
}
function setTopic(topic){activeTopic=topic;activeView='home';$$('.nav-link[data-view]').forEach(btn=>btn.classList.toggle('active',btn.dataset.view==='home'));$('#homeView').hidden=false;$('#secondaryView').hidden=true;$('#rightColumn').hidden=false;renderFeed();}
function filteredPosts(){
  const queryText=$('#globalSearch').value.trim().toLocaleLowerCase();
  let posts=[...allPosts];
  if(activeView==='saved') posts=posts.filter(post=>savedPostIds.has(post.id));
  if(activeTopic) posts=posts.filter(post=>post.topic===activeTopic);
  if(activeFeedTab==='questions') posts=posts.filter(post=>post.text?.trim().startsWith('?'));
  if(activeFeedTab==='following') posts=posts.filter(post=>likedPostIds.has(post.id));
  if(queryText) posts=posts.filter(post=>`${post.authorName||''} ${post.topic||''} ${post.text||''}`.toLocaleLowerCase().includes(queryText));
  if($('#sortSelect')?.value==='popular') posts.sort((a,b)=>(likeCounts.get(b.id)||0)-(likeCounts.get(a.id)||0));
  return posts;
}
function postCard(post){
  const author=post.authorName||'SIGMA Member';
  const liked=likedPostIds.has(post.id), saved=savedPostIds.has(post.id), likes=likeCounts.get(post.id)??0;
  const own=currentUser&&post.authorId===currentUser.uid;
  return `<article class="post-card" data-post-id="${escapeHTML(post.id)}">
    <div class="post-head">${postAvatarMarkup(author,post.authorPhotoURL)}<div><div class="post-author">${escapeHTML(author)}</div><div class="post-meta">${relativeTime(post.createdAt)} · ${t('post.member')}</div></div><span class="post-topic">${escapeHTML(topicLabel(post.topic||'General'))}</span><button class="post-menu" data-action="menu" aria-label="Post menu">···</button></div>
    <p class="post-body">${escapeHTML(post.text||'')}</p>
    <div class="post-actions"><button class="post-action ${liked?'active':''}" data-action="like"><span>${liked?'♥':'♡'}</span> ${t(liked?'post.liked':'post.like')} ${likes?`· ${likes}`:''}</button><button class="post-action" data-action="comment"><span>▢</span> ${t('post.comment')}</button><button class="post-action ${saved?'active':''}" data-action="save"><span>▱</span> ${t(saved?'post.saved':'post.save')}</button></div>
    <div class="comments-panel" data-comments hidden><div class="comment-list" data-comment-list><span class="muted">${t('post.noComments')}</span></div><form class="comment-form" data-comment-form><input name="comment" maxlength="500" placeholder="${escapeHTML(t('post.commentPlaceholder'))}" required><button type="submit">${t('post.reply')}</button></form></div>
  </article>`;
}
function renderFeed(){
  const posts=filteredPosts();
  $('#feedList').innerHTML=posts.map(postCard).join('');
  $('#emptyState').hidden=posts.length>0;
  bindPostActions($('#feedList'));
  if(activeTopic) $('#feedHeading').textContent=`${topicLabel(activeTopic)}`;
  else if(activeView==='saved') $('#feedHeading').textContent=t('pages.saved');
  else $('#feedHeading').textContent=t('feed.latest');
  if(!firebaseReady&&posts.length===0) $('#emptyState').querySelector('p').textContent=t('toast.firebase');
}
function pageHeader(kicker,title,desc){return `<div class="page-header"><p class="section-kicker">${escapeHTML(kicker)}</p><h1>${escapeHTML(title)}</h1><p>${escapeHTML(desc)}</p></div>`;}
function renderSettings(){
  const displayName=currentProfile?.displayName||currentUser?.displayName||'';
  const bio=currentProfile?.bio||'';
  return `${pageHeader(t('settings.kicker'),t('settings.title'),t('settings.description'))}
    <div class="settings-layout"><nav class="settings-nav"><button class="active" data-settings-tab="profile">${t('settings.account')}</button><button data-settings-tab="preferences">${t('settings.preferences')}</button><button data-settings-tab="notifications">${t('settings.privacy')}</button></nav>
      <div class="settings-panel" id="settingsPanel">
        <div data-settings-panel="profile"><h3>${t('settings.profileTitle')}</h3><p>${t('settings.profileDesc')}</p>
          ${currentUser?`<form id="profileForm"><label class="form-field"><span>${t('settings.displayName')}</span><input id="profileDisplayName" maxlength="40" required value="${escapeHTML(displayName)}"></label><label class="form-field"><span>${t('settings.bio')}</span><textarea id="profileBio" maxlength="160" placeholder="${escapeHTML(t('settings.bioPlaceholder'))}">${escapeHTML(bio)}</textarea></label><button class="primary-button settings-save" type="submit">${t('settings.saveProfile')}</button></form>`:`<p>${t('settings.loginRequired')}</p><button class="primary-button" data-open-auth>${t('auth.signIn')}</button>`}
        </div>
        <div data-settings-panel="preferences" hidden><h3>${t('settings.interfaceTitle')}</h3><p>${t('settings.interfaceDesc')}</p>
          <div class="setting-row"><div class="setting-copy"><strong>${t('settings.theme')}</strong><small>${t('settings.themeDesc')}</small></div><div class="setting-control"><select id="settingsTheme"><option value="dark">${t('settings.dark')}</option><option value="light">${t('settings.light')}</option><option value="device">${t('settings.device')}</option></select></div></div>
          <div class="setting-row"><div class="setting-copy"><strong>${t('settings.language')}</strong><small>${t('settings.languageDesc')}</small></div><div class="setting-control"><select id="settingsLanguage"><option value="id">${t('settings.indonesian')}</option><option value="en">${t('settings.english')}</option></select></div></div>
          <button class="primary-button settings-save" id="savePreferences">${t('settings.savePreferences')}</button>
        </div>
        <div data-settings-panel="notifications" hidden><h3>${t('settings.notificationTitle')}</h3><p>${t('settings.notificationDesc')}</p>
          <div class="setting-row"><div class="setting-copy"><strong>${t('settings.emailNotice')}</strong><small>${t('settings.emailNoticeDesc')}</small></div><label class="toggle"><input id="activityNotice" type="checkbox" ${settings.activityNotice?'checked':''}><span></span></label></div>
          <div class="setting-row"><div class="setting-copy"><strong>${t('settings.productNotice')}</strong><small>${t('settings.productNoticeDesc')}</small></div><label class="toggle"><input id="productNotice" type="checkbox" ${settings.productNotice?'checked':''}><span></span></label></div>
          <button class="primary-button settings-save" id="saveNotifications">${t('settings.saveNotifications')}</button>
        </div>
      </div>
    </div>`;
}
function renderCurrentView(){
  if(activeView==='home'){renderFeed();return;}
  const view=$('#secondaryView');
  if(activeView==='settings'){view.innerHTML=renderSettings();bindSettings();return;}
  if(activeView==='profile'){
    if(!currentUser){view.innerHTML=`${pageHeader(t('pages.profile'),t('pages.profile'),t('pages.profileDesc'))}<div class="profile-panel"><p>${t('pages.noProfile')}</p><button class="primary-button" data-open-auth>${t('auth.signIn')}</button></div>`;}
    else {const name=currentProfile?.displayName||currentUser.displayName||'SIGMA Member';view.innerHTML=`${pageHeader(t('pages.profile'),t('pages.profile'),t('pages.profileDesc'))}<div class="profile-panel"><div class="profile-cover"></div><div class="profile-summary">${avatarMarkup(name,currentUser.photoURL)}<div><h2>${escapeHTML(name)}</h2><p>${escapeHTML(currentUser.email||'')}</p></div></div><p class="profile-bio">${escapeHTML(currentProfile?.bio||'')}</p><button class="outline-button" data-view="settings">${t('nav.settings')}</button></div>`;}
    bindViewButtons();return;
  }
  if(activeView==='explore'){
    const details={General:'A place for everyday conversations and introductions.',Science:'Questions, discoveries, and the wonders of science.',Technology:'Digital tools, programming, and new ideas.',Gaming:'Games, game design, and player communities.',Creativity:'Art, design, writing, and creative experiments.'};
    view.innerHTML=`${pageHeader(t('settings.kicker'),t('pages.explore'),t('pages.exploreDesc'))}<p class="muted" style="font-size:10px;margin:-8px 0 16px">${t('pages.exploreHint')}</p><div class="explore-grid">${topics.map((topic,i)=>`<button class="explore-card" data-topic="${topic}"><span class="trend-mark ${['mark-red','mark-blue','mark-red','mark-green','mark-orange'][i]}">${['◎','⚛','⌘','◈','✳'][i]}</span><strong>${topicLabel(topic)}</strong><small>${t(`trend.${({General:'tech',Science:'science',Technology:'tech',Gaming:'gaming',Creativity:'creativity'})[topic]}`)||details[topic]}</small></button>`).join('')}</div>`;
    bindViewButtons();return;
  }
  if(activeView==='saved'||activeView==='discussions'){
    const posts=activeView==='saved'?allPosts.filter(p=>savedPostIds.has(p.id)):allPosts;
    view.innerHTML=`${pageHeader(t('feed.kicker'),t(activeView==='saved'?'pages.saved':'pages.discussions'),t(activeView==='saved'?'pages.savedDesc':'pages.discussionsDesc'))}<div class="feed-list">${posts.map(postCard).join('')}</div>${posts.length?'':`<div class="empty-state"><div class="empty-symbol">Σ</div><h3>${t('empty.title')}</h3><p>${t(activeView==='saved'?'pages.noSaved':'empty.description')}</p></div>`}`;
    bindPostActions(view);return;
  }
  if(activeView==='leaderboard'){
    view.innerHTML=`${pageHeader(t('feed.kicker'),t('pages.leaderboard'),t('pages.leaderboardDesc'))}<div class="leaderboard-panel"><div class="empty-symbol">♜</div><p>${t('pages.leaderboardNote')}</p></div>`;return;
  }
}
function bindViewButtons(){
  $$('[data-view]', $('#secondaryView')).forEach(btn=>btn.addEventListener('click',()=>setView(btn.dataset.view)));
  $$('[data-topic]', $('#secondaryView')).forEach(btn=>btn.addEventListener('click',()=>setTopic(btn.dataset.topic)));
  $$('[data-open-auth]', $('#secondaryView')).forEach(btn=>btn.addEventListener('click',()=>openAuth()));
  bindPostActions($('#secondaryView'));
}
function bindSettings(){
  const theme=$('#settingsTheme'),lang=$('#settingsLanguage');
  if(theme) theme.value=settings.theme;if(lang) lang.value=settings.language;
  $$('[data-settings-tab]').forEach(btn=>btn.addEventListener('click',()=>{
    $$('[data-settings-tab]').forEach(b=>b.classList.toggle('active',b===btn));
    $$('[data-settings-panel]').forEach(panel=>panel.hidden=panel.dataset.settingsPanel!==btn.dataset.settingsTab);
  }));
  $('#profileForm')?.addEventListener('submit',saveProfile);
  $('#savePreferences')?.addEventListener('click',()=>{
    settings.theme=$('#settingsTheme').value;settings.language=$('#settingsLanguage').value;saveSettings();applyTheme();applyLanguage();showToast(t('settings.saved'));
  });
  $('#saveNotifications')?.addEventListener('click',()=>{
    settings.activityNotice=$('#activityNotice').checked;settings.productNotice=$('#productNotice').checked;saveSettings();showToast(t('settings.saved'));
  });
}
async function saveProfile(event){
  event.preventDefault();if(!currentUser||!firebaseReady)return;
  const displayName=$('#profileDisplayName').value.trim(),bio=$('#profileBio').value.trim();
  if(displayName.length<2)return showToast('Nama tampilan minimal 2 karakter.');
  try{
    await setDoc(doc(db,'communityProfiles',currentUser.uid),{displayName,bio,photoURL:currentUser.photoURL||'',updatedAt:serverTimestamp()},{merge:true});
    await updateProfile(currentUser,{displayName});currentProfile={...(currentProfile||{}),displayName,bio};updateAuthUI();showToast(t('toast.profileSaved'));renderCurrentView();
  }catch(error){console.error(error);showToast(t('toast.authError'));}
}

function openAuth(){authMode='signin';renderAuthMode();openModal('authModal');setTimeout(()=>$('#authEmail').focus(),80);}
function renderAuthMode(){
  const signup=authMode==='signup';
  $('#nameField').hidden=!signup;$('#authName').required=signup;
  $('#authTitle').textContent=t(signup?'auth.signupTitle':'auth.signInTitle');
  $('#authSubtitle').textContent=t(signup?'auth.signupSubtitle':'auth.signInSubtitle');
  $('#authSubmitButton').textContent=t(signup?'auth.signupButton':'auth.signIn');
  $('#authSwitchText').textContent=t(signup?'auth.hasAccount':'auth.noAccount');
  $('#authModeButton').textContent=t(signup?'auth.signIn':'auth.createAccount');
  $('#authPassword').autocomplete=signup?'new-password':'current-password';
}
async function handleAuthSubmit(event){
  event.preventDefault();if(!firebaseReady)return showToast(t('toast.firebase'));
  const email=$('#authEmail').value.trim(),password=$('#authPassword').value;
  try{
    let credential;
    if(authMode==='signup'){
      const displayName=$('#authName').value.trim();if(displayName.length<2)return showToast('Nama tampilan minimal 2 karakter.');
      credential=await createUserWithEmailAndPassword(auth,email,password);
      await updateProfile(credential.user,{displayName});
      currentUser=credential.user;await ensureProfile(currentUser);
      if(currentProfile) currentProfile.displayName=displayName;
      closeModal('authModal');updateAuthUI();showToast(t('auth.signupSuccess'));
    }else{
      credential=await signInWithEmailAndPassword(auth,email,password);
      currentUser=credential.user;await ensureProfile(currentUser);closeModal('authModal');updateAuthUI();showToast(t('toast.profileSaved'));
    }
    await loadSavedPosts();await refreshLikeInfo();renderCurrentView();
  }catch(error){console.error('Authentication:',error);showToast(error.code==='auth/email-already-in-use'?'Email sudah terdaftar.':t('toast.authError'));}
}
async function handleGoogleSignIn(){
  if(!firebaseReady)return showToast(t('toast.firebase'));
  try{const result=await signInWithPopup(auth,googleProvider);currentUser=result.user;await ensureProfile(currentUser);await loadSavedPosts();closeModal('authModal');updateAuthUI();renderCurrentView();}
  catch(error){console.error('Google sign-in:',error);showToast(t('toast.googleError'));}
}
async function handleSignOut(){
  if(!firebaseReady)return;
  try{await signOut(auth);currentUser=null;currentProfile=null;savedPostIds.clear();likedPostIds.clear();$('#userMenu').hidden=true;updateAuthUI();setView('home');showToast(t('toast.signOut'));}
  catch(error){console.error(error);showToast(t('toast.authError'));}
}

async function publishPost(){
  if(!currentUser){openAuth();return;}
  if(!firebaseReady)return showToast(t('toast.firebase'));
  const text=$('#postText').value.trim(),topic=$('#postTopic').value;
  if(text.length<3)return showToast('Tuliskan minimal 3 karakter.');
  if(text.length>1200)return showToast('Postingan terlalu panjang.');
  const submit=$('#publishButton');submit.disabled=true;
  try{
    await addDoc(collection(db,'communityPosts'),{authorId:currentUser.uid,authorName:currentProfile?.displayName||currentUser.displayName||'SIGMA Member',authorPhotoURL:currentUser.photoURL||'',text,topic,createdAt:serverTimestamp(),updatedAt:serverTimestamp()});
    $('#postText').value='';activeTopic='';activeFeedTab='all';$$('.feed-tab').forEach(b=>b.classList.toggle('active',b.dataset.feed==='all'));showToast(t('post.created'));
  }catch(error){console.error('Publish:',error);showToast(t('post.createError'));}
  finally{submit.disabled=false;}
}
async function toggleLike(postId){
  if(!currentUser){openAuth();return showToast(t('post.loginToLike'));}
  const ref=doc(db,'communityPosts',postId,'likes',currentUser.uid);
  try{
    if(likedPostIds.has(postId)){await deleteDoc(ref);likedPostIds.delete(postId);likeCounts.set(postId,Math.max(0,(likeCounts.get(postId)||1)-1));}
    else{await setDoc(ref,{uid:currentUser.uid,createdAt:serverTimestamp()});likedPostIds.add(postId);likeCounts.set(postId,(likeCounts.get(postId)||0)+1);}
    renderCurrentView();
  }catch(error){console.error(error);showToast(t('toast.authError'));}
}
async function toggleSaved(postId){
  if(!currentUser){openAuth();return showToast(t('post.loginToSave'));}
  const ref=doc(db,'communityUsers',currentUser.uid,'saved',postId);
  try{
    if(savedPostIds.has(postId)){await deleteDoc(ref);savedPostIds.delete(postId);}
    else{await setDoc(ref,{postId,savedAt:serverTimestamp()});savedPostIds.add(postId);}
    renderCurrentView();
  }catch(error){console.error(error);showToast(t('toast.authError'));}
}
async function openComments(postId, card, forceOpen=false){
  const panel=$('[data-comments]',card);panel.hidden=forceOpen?false:!panel.hidden;
  if(panel.hidden)return;
  currentCommentsPost=postId;const list=$('[data-comment-list]',panel);list.innerHTML='<span class="muted">Loading...</span>';
  if(!firebaseReady){list.innerHTML=`<span class="muted">${t('toast.firebase')}</span>`;return;}
  try{
    const q=query(collection(db,'communityPosts',postId,'comments'),orderBy('createdAt','asc'),limit(40));const snap=await getDocs(q);
    list.innerHTML=snap.empty?`<span class="muted">${t('post.noComments')}</span>`:snap.docs.map(d=>{const c=d.data();return `<div class="comment-item">${postAvatarMarkup(c.authorName||'M',c.authorPhotoURL)}<div class="comment-bubble"><strong>${escapeHTML(c.authorName||'Member')}</strong>${escapeHTML(c.text||'')}</div></div>`;}).join('');
  }catch(error){console.error(error);list.innerHTML=`<span class="muted">${t('toast.authError')}</span>`;}
}
async function submitComment(event, postId, form){
  event.preventDefault();if(!currentUser){openAuth();return showToast(t('post.loginToComment'));}
  const input=$('input[name="comment"]',form),text=input.value.trim();if(text.length<2)return;
  try{
    await addDoc(collection(db,'communityPosts',postId,'comments'),{authorId:currentUser.uid,authorName:currentProfile?.displayName||currentUser.displayName||'SIGMA Member',authorPhotoURL:currentUser.photoURL||'',text,createdAt:serverTimestamp()});
    input.value='';await openComments(postId,form.closest('[data-post-id]'),true);
  }catch(error){console.error(error);showToast(t('toast.authError'));}
}
async function handlePostAction(event){
  const button=event.target.closest('[data-action]');if(!button)return;
  const card=button.closest('[data-post-id]');if(!card)return;const postId=card.dataset.postId;
  if(button.dataset.action==='like')return toggleLike(postId);
  if(button.dataset.action==='save')return toggleSaved(postId);
  if(button.dataset.action==='comment')return openComments(postId,card);
  const post=allPosts.find(p=>p.id===postId);
  if(button.dataset.action==='menu'){
    if(!currentUser){openAuth();return;}
    if(post?.authorId===currentUser.uid){
      const choice=prompt(`${t('post.edit')} / ${t('post.delete')}? (ketik edit atau delete)`);
      if(choice?.toLowerCase()==='delete'){
        if(confirm(t('post.confirmDelete'))){try{await deleteDoc(doc(db,'communityPosts',postId));showToast(t('post.deleted'));}catch(error){showToast(t('toast.authError'));}}
      }else if(choice?.toLowerCase()==='edit'){
        const value=prompt(t('post.edit'),post.text||'');if(value&&value.trim().length>=3){try{await updateDoc(doc(db,'communityPosts',postId),{text:value.trim(),updatedAt:serverTimestamp()});showToast(t('post.edited'));}catch(error){showToast(t('toast.authError'));}}
      }
    }else {
      try { await addDoc(collection(db,'communityReports'),{postId,reporterId:currentUser.uid,reason:'Community guideline report',createdAt:serverTimestamp()}); showToast(t('post.reportSent')); }
      catch(error) { console.error(error); showToast(t('toast.authError')); }
    }
  }
}
function bindPostActions(root=document){
  root.querySelectorAll('.post-card').forEach(card=>{
    if(card.dataset.bound==='1')return;card.dataset.bound='1';
    card.addEventListener('click',handlePostAction);
    const form=$('[data-comment-form]',card);form?.addEventListener('submit',event=>submitComment(event,card.dataset.postId,form));
  });
}

// General interface events
$$('.nav-link[data-view]').forEach(btn=>btn.addEventListener('click',()=>setView(btn.dataset.view)));
$$('.topic-link[data-topic]').forEach(btn=>btn.addEventListener('click',()=>setTopic(btn.dataset.topic)));
$$('[data-trend]').forEach(btn=>btn.addEventListener('click',()=>setTopic(btn.dataset.trend)));
$('#publishButton').addEventListener('click',publishPost);
$('#heroWriteButton').addEventListener('click',()=>{if(!currentUser)openAuth();else $('#postText').focus();});
$('#postText').addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter')publishPost();});
$('#globalSearch').addEventListener('input',()=>{if(activeView!=='home')setView('home');else renderFeed();});
$('#sortSelect').addEventListener('change',renderFeed);
$$('.feed-tab').forEach(btn=>btn.addEventListener('click',()=>{activeFeedTab=btn.dataset.feed;$$('.feed-tab').forEach(b=>b.classList.toggle('active',b===btn));renderFeed();}));
$('#openAuthButton').addEventListener('click',openAuth);
$('#memberJoinButton').addEventListener('click',openAuth);
$('#googleSignInButton').addEventListener('click',handleGoogleSignIn);
$('#authForm').addEventListener('submit',handleAuthSubmit);
$('#authModeButton').addEventListener('click',()=>{authMode=authMode==='signin'?'signup':'signin';renderAuthMode();});
$('#signOutButton').addEventListener('click',handleSignOut);
$('#userMenuButton').addEventListener('click',()=>{const menu=$('#userMenu');menu.hidden=!menu.hidden;$('#userMenuButton').setAttribute('aria-expanded',String(!menu.hidden));});
$$('#userMenu [data-view]').forEach(btn=>btn.addEventListener('click',()=>{ $('#userMenu').hidden=true; setView(btn.dataset.view); }));
$$('[data-close-modal]').forEach(btn=>btn.addEventListener('click',()=>closeModal(btn.dataset.closeModal)));
$$('.modal-backdrop').forEach(backdrop=>backdrop.addEventListener('click',e=>{if(e.target===backdrop)closeModal(backdrop.id);}));
$('#notificationButton').addEventListener('click',()=>openModal('notificationModal'));
$$('[data-open-settings]').forEach(btn=>btn.addEventListener('click',()=>{closeModal('notificationModal');setView('settings');}));
$('#guidelinesButton').addEventListener('click',()=>showToast(settings.language==='en'?'Be respectful, protect privacy, and report harmful content.':'Hormati sesama, jaga privasi, dan laporkan konten yang merugikan.'));
document.addEventListener('click',e=>{if(!e.target.closest('.topbar-actions'))$('#userMenu').hidden=true;});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#globalSearch').focus();}if(e.key==='Escape')$$('.modal-backdrop').forEach(m=>{if(!m.hidden)closeModal(m.id);});});
matchMedia('(prefers-color-scheme: light)').addEventListener?.('change',()=>{if(settings.theme==='device')applyTheme();});

// Initial render and auth observer
applyTheme();applyLanguage();updateAuthUI();
if(firebaseReady){
  onAuthStateChanged(auth,async user=>{
    currentUser=user;
    currentProfile=null;
    if(user){await ensureProfile(user);await loadSavedPosts();}
    else savedPostIds.clear();
    await refreshLikeInfo();updateAuthUI();renderCurrentView();
  });
  startPostsListener();
}else{
  allPosts=[];renderCurrentView();updateStats();
  if(!firebaseConfig.apiKey||firebaseConfig.apiKey.startsWith('REPLACE_')) console.warn('Set firebaseConfig.apiKey in script.js to enable sign-in and live community data.');
}
