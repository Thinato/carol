const $ = (s) => document.querySelector(s);
const slides = STORY.slides;
const isVideo = (src) => /\.mp4$/i.test(src);
const rand = (a, b) => a + Math.random() * (b - a);
let current = -1, shown = null;

// the song each slide plays: its own, or the last one named before it
let last = null;
for (const s of slides) s.track = last = s.song || last;

// ---------- slides ----------
function render(s) {
  const el = document.createElement('section');
  const type = s.type || (s.photo ? 'photo' : 'text');
  el.className = 'slide ' + type;
  if (type === 'title') {
    el.innerHTML = `<p class="kicker">${s.kicker || ''}</p><h1>${s.title}</h1><p class="sub">${s.subtitle || ''}</p>`;
  } else if (type === 'text') {
    el.innerHTML = '<p>' + s.text.split('\n').map((l, k) => `<span style="--d:${0.2 + k * 0.9}s">${l}</span>`).join('') + '</p>';
  } else if (type === 'photo') {
    if (!isVideo(s.photo)) el.style.setProperty('--bg', `url("${s.photo}")`);
    const date = s.date ? new Date(s.date + 'T12:00').toLocaleDateString(STORY.locale, { day: 'numeric', month: 'long' }) : '';
    el.innerHTML = `<div class="bg"></div>
      <div class="meta">${date ? `<span class="date">${date}</span>` : ''}${s.place ? `<span class="place">${s.place}</span>` : ''}</div>
      <figure class="polaroid" style="--r:${rand(-4, 4).toFixed(1)}deg"><div class="tape"></div>
        <div class="pic">${isVideo(s.photo) ? `<video src="${s.photo}" muted loop autoplay playsinline></video>` : `<img src="${s.photo}" alt="">`}</div>
        <figcaption>${s.caption || ''}</figcaption></figure>`;
  } else if (type === 'end') {
    const pics = slides.filter((p) => p.photo && !isVideo(p.photo));
    el.innerHTML = pics.map((p, k) => `<img class="mini" src="${p.photo}" alt=""
        style="--x:${rand(-4, 76)}%;--y:${rand(-2, 78)}%;--r:${rand(-18, 18)}deg;--d:${k * 0.25}s">`).join('') +
      `<article class="letter" style="--d:${pics.length * 0.25 + 0.6}s"><h2>${s.title}</h2><p>${s.letter}</p>
       <button class="again">ver de novo ↺</button></article>`;
  }
  return el;
}

function go(n) {
  if (n < 0 || n >= slides.length || n === current) return;
  current = n;
  const old = shown;
  if (old) { old.classList.remove('on'); setTimeout(() => old.remove(), 800); }
  const el = shown = render(slides[n]);
  $('#stage').append(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el === shown && el.classList.add('on')));
  [...$('#bar').children].forEach((b, k) => b.classList.toggle('done', k <= n));
  document.body.classList.toggle('last', n === slides.length - 1);
  hearts = slides[n].type === 'end';
  setSong(slides[n].track);
  for (const s of slides.slice(n + 1, n + 3)) if (s.photo && !isVideo(s.photo)) new Image().src = s.photo;
}

$('#bar').innerHTML = '<i></i>'.repeat(slides.length);
$('.to').textContent = 'Para ' + STORY.to;

$('#intro').addEventListener('click', () => {
  if (document.body.classList.contains('started')) return;
  startAudio();
  $('#intro').classList.add('open');
  document.body.classList.add('started');
  setTimeout(() => go(0), 900);
});

$('#stage').addEventListener('click', (e) => {
  if (e.target.closest('.again')) { current = -1; return go(0); }
  if (e.target.closest('.letter')) return;
  e.clientX < innerWidth * 0.3 ? go(current - 1) : go(current + 1);
});

addEventListener('keydown', (e) => {
  if (!document.body.classList.contains('started')) return;
  if (e.key === 'ArrowRight' || e.key === ' ') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
});

// ---------- music: one <audio> per song, crossfaded through Web Audio (iOS ignores audio.volume) ----------
let ctx, master, playing = null, muted = false;
const tracks = new Map();

function startAudio() {
  if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iOS: play even with the silent switch on
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain();
  master.connect(ctx.destination);
}

function fade(t, to, then) {
  const now = ctx.currentTime;
  t.gain.gain.cancelScheduledValues(now);
  t.gain.gain.setValueAtTime(t.gain.gain.value, now);
  t.gain.gain.linearRampToValueAtTime(to, now + 1.6);
  clearTimeout(t.timer);
  if (then) t.timer = setTimeout(then, 1700);
}

function setSong(src) {
  if (!ctx || src === playing) return;
  const old = tracks.get(playing);
  if (old) fade(old, 0, () => old.audio.pause());
  playing = src;
  if (!src) return;
  let t = tracks.get(src);
  if (!t) {
    const audio = new Audio(src);
    audio.loop = true;
    const gain = ctx.createGain();
    gain.gain.value = 0;
    ctx.createMediaElementSource(audio).connect(gain).connect(master);
    tracks.set(src, t = { audio, gain });
  }
  t.audio.play().catch(() => {}); // a missing file just stays silent
  fade(t, 1);
}

$('#mute').addEventListener('click', () => {
  muted = !muted;
  master.gain.value = muted ? 0 : 1;
  $('#mute').textContent = muted ? '×' : '♪';
});

// ---------- snow (hearts on the last slide) ----------
const cv = $('#snow'), c = cv.getContext('2d'), dpr = devicePixelRatio || 1;
let W, H, hearts = false;
const resize = () => { W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; };
addEventListener('resize', resize);
resize();
const flake = (anywhere) => ({ x: rand(0, W), y: anywhere ? rand(0, H) : -20 * dpr, r: rand(1, 3.2) * dpr,
                               v: rand(0.3, 0.9) * dpr, p: rand(0, 7), heart: hearts && Math.random() < 0.5 });
const flakes = Array.from({ length: matchMedia('(prefers-reduced-motion: reduce)').matches ? 25 : 90 }, () => flake(true));

(function tick(t) {
  c.clearRect(0, 0, W, H);
  for (const f of flakes) {
    f.y += f.v;
    f.x += Math.sin(t / 1800 + f.p) * 0.35 * dpr;
    if (f.y > H + 20 * dpr) Object.assign(f, flake(false));
    if (f.heart) {
      c.font = `${f.r * 5}px serif`;
      c.fillStyle = 'rgb(255 110 140 / .85)';
      c.fillText('❤', f.x, f.y);
    } else {
      c.beginPath();
      c.arc(f.x, f.y, f.r, 0, 7);
      c.fillStyle = 'rgb(255 255 255 / .75)';
      c.fill();
    }
  }
  requestAnimationFrame(tick);
})(0);
