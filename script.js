/* === DATA KARYA ===
   Karya baru: taruh gambar di assets/, lalu tambah satu baris di bawah. */
const A = p => 'assets/' + p.split('/').map(encodeURIComponent).join('/');
const SHEETS = ['Silhouette','Mask','360 View','Pose','Emotion','Alternate 1','Alternate 2','Alternate 3'];
const characters = [
  { name:'Wayan',  dir:'Character Cowo/Wayan',  final:'Finale' },
  { name:'Madee',  dir:'Character Cowo/Madee',  final:'Finale' },
  { name:'Nyoman', dir:'Character Cewe/Nyoman', final:'Finale 1' },
];
const environments = [14,15,17,20,21,22,23,24,25,27].map(n => ({ title:'Environment '+n, file:`Environment/Untitled${n}` }));
const animations = [
  { title:'Jumping Kelinci', file:'Animation/Jumping Kelinci.mp4' },
  { title:'Jump Fish',       file:'Animation/Jump Fish.mp4' },
];
const TITLES = { character:'Character Making', environment:'Environment', animation:'Mini Animation' };

/* === RENDER === */
const $ = s => document.querySelector(s);
/* === ABOUT ME === (edit di sini; kosongkan CONTACT/PHOTO kalau belum ada) */
const PHOTO = 'assets/Tema/Avatar.webp';  // kosongkan '' kalau tidak ingin foto
const CONTACT = { email:'Kaylamarisha234@gmail.com', instagram:'Adlyadila__' };  // instagram tanpa @
const ABOUT = {
  intro: ['Saya saat ini adalah mahasiswa Desain Komunikasi Visual dengan peminatan Visual Interactive Design.',
          'Portofolio ini berisi karya 2D concept art saya: desain karakter, environment, dan animasi singkat.'],
  abilities: ['Character Design','Environment Design','2D Animation','Concept Art','Silhouette Study','Expression Sheet','Visual Storytelling'],
  tools: ['Ibis Paint','Clip Studio Paint','After Effects','InDesign'],
  education: [{ y:'Sekarang', t:'Telkom University', d:'Desain Komunikasi Visual, peminatan Visual Interactive Design' }],
  experience: [
    { y:'Proyek kuliah', t:'Moodscape', d:'Game Design Document: game menjaga mood saat tekanan kuliah' },
    { y:'Proyek kuliah', t:'Stop Bully: Campus Hero', d:'Game Design Document: game anti-bullying kampus' },
    { y:'Portofolio', t:'2D Concept Art', d:'Character, environment, dan mini animation' },
  ],
};
const rows = a => a.map(r => `<div class="row"><span class="y">${r.y}</span><div><b class="red">${r.t}</b><br>${r.d}</div></div>`).join('');
$('#intro').innerHTML = `<p><span class="red">Hello,</span> nama saya Kayla Adelia Marisha.</p>` + ABOUT.intro.map(t => `<p>${t}</p>`).join('');
$('#abil').innerHTML = ABOUT.abilities.map(t => `<span>${t}</span>`).join('');
$('#tools').innerHTML = ABOUT.tools.map(t => `<span>${t}</span>`).join('');
$('#edu').innerHTML = rows(ABOUT.education);
$('#exp').innerHTML = rows(ABOUT.experience);
if (PHOTO) $('#photo').innerHTML = `<span class="nametag">Kayla Adelia Marisha</span><img src="${PHOTO}" alt="Kayla Adelia Marisha">`;
const links = [CONTACT.email && `<a href="mailto:${CONTACT.email}">${CONTACT.email}</a>`, CONTACT.instagram && `<a href="https://instagram.com/${CONTACT.instagram}" target="_blank" rel="noopener">@${CONTACT.instagram}</a>`].filter(Boolean);
if (links.length) { $('#contact').hidden = false; $('#contact-links').innerHTML = links.join(' · '); }

const fig = (src, cap) => `<figure><img loading="lazy" src="${src}" alt="${cap}" data-zoom><figcaption>${cap}</figcaption></figure>`;

$('#panels').innerHTML = `
  <a class="panel p-c" href="#content/character"><img src="${A('Character Cowo/Wayan/Finale.webp')}" alt=""><span>Character Making</span></a>
  <a class="panel p-e" href="#content/environment"><img src="${A('Environment/Untitled14.webp')}" alt=""><span>Environment</span></a>
  <a class="panel p-a" href="#content/animation"><video muted playsinline preload="metadata" src="${A(animations[0].file)}#t=0.5"></video><span>Mini Animation</span></a>`;

function showChar(i){
  const c = characters[i];
  document.querySelectorAll('#gtabs button').forEach((b,k)=>b.classList.toggle('on',k===i));
  $('#gbody').innerHTML = `<div class="grid sheet">${fig(A(`${c.dir}/${c.final}.webp`), c.name+' · Final')}
    ${SHEETS.map(s => fig(A(`${c.dir}/${s}.webp`), s)).join('')}</div>`;
}
function openGallery(sub){
  $('#gtitle').textContent = TITLES[sub];
  $('#gtabs').innerHTML = '';
  if (sub === 'character') {
    $('#gtabs').innerHTML = characters.map(c => `<button>${c.name}</button>`).join('');
    document.querySelectorAll('#gtabs button').forEach((b,i) => b.onclick = () => showChar(i));
    showChar(0);
  } else if (sub === 'environment') {
    $('#gbody').innerHTML = `<div class="grid">${environments.map(e => fig(A(e.file+'.webp'), e.title)).join('')}</div>`;
  } else {
    $('#gbody').innerHTML = `<div class="grid vids">${animations.map(a =>
      `<figure><video controls preload="metadata" src="${A(a.file)}"></video><figcaption>${a.title}</figcaption></figure>`).join('')}</div>`;
  }
}

/* === ROUTER (#home, #about, #content, #content/character) === */
function route(){
  const [v, sub] = (location.hash.slice(1) || 'home').split('/');
  const home = !['about','content'].includes(v);
  document.querySelector('[data-view=home]').hidden = !home;
  document.querySelector('[data-view=folder]').hidden = home;
  if (home) return;
  const inContent = v === 'content';
  $('#p-about').hidden = inContent; $('#p-content').hidden = !inContent;
  $('#t-about').classList.toggle('on', !inContent); $('#t-content').classList.toggle('on', inContent);
  $('#a-prev').hidden = !inContent; $('#a-next').hidden = inContent;
  const g = inContent && TITLES[sub];
  $('#panels').hidden = !!g; $('#gallery').hidden = !g;
  if (g) openGallery(sub);
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route); route();

/* === LIGHTBOX === */
const lb = $('#lb'), lbImg = lb.querySelector('img');
document.addEventListener('click', e => {
  if (e.target.matches('[data-zoom]')) { lbImg.src = e.target.src; lb.hidden = false; }
  else if (e.target.closest('#lb')) lb.hidden = true;
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });

/* === CADANGAN PATH MEDIA: kalau gambar/video gagal dimuat, coba .png dan path tanpa "assets/" === */
document.addEventListener('error', e => {
  const t = e.target;
  if (!/^(IMG|VIDEO)$/.test(t.tagName)) return;
  const o = t.dataset.o || (t.dataset.o = t.getAttribute('src'));
  const plain = o.replace(/^assets\//, '');
  const c = [o.replace('.webp', '.png'), plain, plain.replace('.webp', '.png')];
  const i = +t.dataset.t || 0;
  if (i < c.length) { t.dataset.t = i + 1; t.setAttribute('src', c[i]); }
}, true);
