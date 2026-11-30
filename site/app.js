import { prepareSongs } from './song-data.js';

const byId = (id) => document.getElementById(id);
const reader = byId('reader');
const title = byId('song-title');
const subtitle = byId('subtitle');
const verses = byId('verses');
const pendingText = byId('pending-text');
const textSources = byId('text-sources');
const previous = byId('previous');
const next = byId('next');
const smaller = byId('smaller');
const larger = byId('larger');
const openContents = byId('open-contents');
const contents = byId('contents');
const songList = byId('song-list');

const fontSizes = [1.25, 1.5, 1.75, 2, 2.25, 2.5, 2.75];
const fontKey = 'adventssingen.font-size';
const defaultFont = 1;
let fontIndex = defaultFont;
let songs = [];
let current = 0;
let contentsButtons = [];

function readFont() {
  try {
    const stored = localStorage.getItem(fontKey);
    const value = Number(stored);
    if (stored !== null && Number.isInteger(value) && value >= 0 && value < fontSizes.length) {
      return value;
    }
  } catch {
    // The reader also works when browser storage is blocked.
  }
  return defaultFont;
}

function applyFont(index, announce = false) {
  fontIndex = index;
  verses.style.setProperty('--verse-size', `${fontSizes[index]}rem`);
  smaller.setAttribute('aria-disabled', String(index === 0));
  larger.setAttribute('aria-disabled', String(index === fontSizes.length - 1));
  if (announce) {
    byId('font-status').textContent = `Schriftgröße ${index + 1} von ${fontSizes.length}`;
  }
}

function changeFont(direction) {
  const newIndex = fontIndex + direction;
  if (newIndex < 0 || newIndex >= fontSizes.length) return;
  applyFont(newIndex, true);
  try {
    localStorage.setItem(fontKey, String(newIndex));
  } catch {
    // Keep the selected size for the current visit.
  }
}

function indexFromLocation() {
  const index = songs.findIndex((song) => '#' + song.id === location.hash);
  return Math.max(0, index);
}

function focusTitle() {
  title.focus({ preventScroll: true });
  reader.scrollTop = 0;
}

function renderSong(index) {
  current = index;
  const song = songs[index];
  document.title = `${song.title} · Adventssingen`;
  title.textContent = song.title;
  subtitle.textContent = song.subtitle ?? '';
  subtitle.hidden = !song.subtitle;
  verses.replaceChildren(...song.stanzas.map((lines, stanzaIndex) => {
    const stanza = document.createElement('div');
    stanza.className = 'stanza';
    const label = document.createElement('span');
    label.className = 'stanza-label';
    label.textContent = `Strophe ${stanzaIndex + 1}`;
    const text = document.createElement('p');
    text.textContent = lines.join('\n');
    stanza.append(label, text);
    return stanza;
  }));
  pendingText.hidden = song.stanzas.length > 0;
  byId('reading-tools').hidden = !pendingText.hidden;
  const sources = pendingText.hidden ? [] : song.textSources ?? [song.textSource].filter(Boolean);
  textSources.hidden = sources.length === 0;
  textSources.replaceChildren(...sources.map(({ label, url }) => {
    const link = document.createElement('a');
    link.className = 'outline-button';
    link.rel = 'noreferrer nofollow';
    link.textContent = label;
    link.href = url;
    return link;
  }));
  byId('position').textContent = `${index + 1} von ${songs.length}`;
  previous.disabled = index === 0;
  next.disabled = index === songs.length - 1;
  contentsButtons.forEach((button, buttonIndex) => {
    if (buttonIndex === index) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  });
  reader.scrollTop = 0;
}

function selectSong(index) {
  if (index < 0 || index >= songs.length) return;
  if (index !== current) {
    const url = new URL(location.href);
    url.hash = index === 0 ? '' : songs[index].id;
    history.pushState(null, '', url);
    renderSong(index);
  }
  if (contents.open) contents.close();
  focusTitle();
}

function buildContents() {
  contentsButtons = songs.map((song, index) => {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    const number = document.createElement('span');
    number.className = 'song-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const label = document.createElement('span');
    label.textContent = song.title;
    const marker = document.createElement('span');
    marker.className = 'current-marker';
    marker.setAttribute('aria-hidden', 'true');
    marker.textContent = 'Aktuell';
    button.append(number, label, marker);
    button.addEventListener('click', () => selectSong(index));
    item.append(button);
    songList.append(item);
    return button;
  });
}

async function initialise() {
  byId('loading').hidden = false;
  try {
    const response = await fetch('./songs.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Lieddatei konnte nicht geladen werden.');
    songs = prepareSongs(await response.json());
    buildContents();
    renderSong(indexFromLocation());
    applyFont(readFont());
    byId('song').hidden = false;
    byId('navigation').hidden = false;
    openContents.disabled = false;
  } catch (error) {
    console.error(error);
    byId('load-error').hidden = false;
  } finally {
    byId('loading').hidden = true;
  }
}

previous.addEventListener('click', () => selectSong(current - 1));
next.addEventListener('click', () => selectSong(current + 1));
smaller.addEventListener('click', () => changeFont(-1));
larger.addEventListener('click', () => changeFont(1));
byId('retry').addEventListener('click', () => location.reload());
openContents.addEventListener('click', () => {
  openContents.focus({ preventScroll: true });
  contents.showModal();
  const button = contentsButtons[current];
  button.focus({ preventScroll: true });
  button.scrollIntoView({ block: 'nearest' });
});
window.addEventListener('popstate', () => {
  if (songs.length && indexFromLocation() !== current) {
    renderSong(indexFromLocation());
    if (contents.open) contents.close();
    focusTitle();
  }
});
history.scrollRestoration = 'manual';
initialise();
