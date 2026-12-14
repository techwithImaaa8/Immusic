import { mergeSort, insertionSort, binarySearchPrefix } from './algorithms.js';

const $ = (id) => document.getElementById(id);
const audio = new Audio();
let songs = [], view = [], current = null, steps = [], timer;

const time = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const tracer = () => ({ count: 0, step(a, lo, hi, text) { steps.push({ a, lo, hi, text }); } });
const byTitle = (a, b) => {
  const x = a.title.toLowerCase(), y = b.title.toLowerCase();
  return x < y ? -1 : x > y ? 1 : 0;
};

function render() {
  $('list').replaceChildren(...view.map((s) => {
    const li = document.createElement('li');
    const b = document.createElement('button');
    b.className = s === current ? 'track on' : 'track';
    b.innerHTML = `<span><strong>${s.title}</strong><small>${s.artist}, ${s.bpm} BPM</small></span><span>${time(s.duration)}</span>`;
    b.onclick = () => play(s);
    li.append(b);
    return li;
  }));
  $('empty').hidden = view.length > 0;
}

function play(song) {
  current = song;
  audio.src = song.src;
  audio.play().catch(() => { $('now').textContent = 'Ketuk tombol putar untuk memulai'; });
  $('now').textContent = song.title;
  render();
}

function skip(d) {
  const list = view.length ? view : songs;
  const i = list.indexOf(current);
  play(list[i < 0 ? 0 : (i + d + list.length) % list.length]);
}

function animate(key) {
  clearInterval(timer);
  let i = 0;
  const draw = () => {
    const s = steps[i];
    if (!s) return clearInterval(timer);
    const max = Math.max(...s.a.map((x) => (key === 'title' ? 1 : x[key])));
    $('bars').replaceChildren(...s.a.map((x, n) => {
      const d = document.createElement('div');
      d.className = n >= s.lo && n < s.hi ? 'bar active' : 'bar';
      d.style.height = key === 'title' ? '60%' : `${(x[key] / max) * 100}%`;
      d.textContent = x.title.slice(0, 3);
      return d;
    }));
    $('step').textContent = `Langkah ${++i} dari ${steps.length}: ${s.text}`;
  };
  draw();
  timer = setInterval(draw, 900);
}

function sortSongs() {
  const key = $('key').value;
  const cmp = key === 'title' ? byTitle : (a, b) => a[key] - b[key];
  const merge = $('algo').value === 'merge';
  const t = tracer();
  steps = [];
  view = (merge ? mergeSort : insertionSort)(songs, cmp, t);
  $('search').value = '';
  $('info').textContent = `${merge ? 'Merge sort (divide and conquer)' : 'Insertion sort (decrease and conquer)'}: ${t.count} perbandingan`;
  animate(key);
  render();
}

function search() {
  const q = $('search').value.trim();
  const sorted = mergeSort(songs, byTitle, { count: 0, step() {} });
  const t = tracer();
  steps = [];
  view = q ? binarySearchPrefix(sorted, q, t) : sorted;
  $('info').textContent = q ? `Binary search (decrease and conquer): ${t.count} kali cek` : '';
  if (q) animate('title');
  render();
}

$('sort').onclick = sortSongs;
$('search').oninput = search;
$('play').onclick = () => (!current ? skip(1) : audio.paused ? audio.play() : audio.pause());
$('prev').onclick = () => skip(-1);
$('next').onclick = () => skip(1);
$('seek').oninput = () => { if (audio.duration) audio.currentTime = ($('seek').value / 100) * audio.duration; };
audio.onplay = () => { $('play').textContent = '❚❚'; $('play').ariaLabel = 'Jeda'; };
audio.onpause = () => { $('play').textContent = '▶'; $('play').ariaLabel = 'Putar'; };
audio.onended = () => skip(1);
audio.ontimeupdate = () => {
  $('seek').value = (audio.currentTime / audio.duration) * 100 || 0;
  $('clock').textContent = time(audio.currentTime);
};

fetch('data/songs.json')
  .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
  .then((d) => { songs = view = d; render(); })
  .catch(() => { $('info').textContent = 'Lagu gagal dimuat. Jalankan lewat server.py, bukan klik ganda index.html.'; });
