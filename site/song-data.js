const itemId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const nonempty = (value) => typeof value === 'string' && value.trim().length > 0;

function validTextSource(source) {
  if (!nonempty(source?.label) || !nonempty(source?.url)) return false;
  try {
    return new URL(source.url).protocol === 'https:';
  } catch {
    return false;
  }
}

export function prepareSongs(data) {
  if (!Array.isArray(data) || data.length === 0) {
    throw new Error('Die Lieddatei muss mindestens ein Lied enthalten.');
  }

  const ids = new Set();
  const positions = new Set();
  for (const [index, song] of data.entries()) {
    const valid = song
      && nonempty(song.id) && itemId.test(song.id) && !ids.has(song.id)
      && Number.isSafeInteger(song.position) && song.position > 0 && !positions.has(song.position)
      && nonempty(song.title)
      && (song.subtitle === undefined || typeof song.subtitle === 'string')
      && (song.textSource === undefined || validTextSource(song.textSource))
      && (song.textSources === undefined
        || (Array.isArray(song.textSources) && song.textSources.every(validTextSource)))
      && Array.isArray(song.stanzas)
      && song.stanzas.every((lines) => Array.isArray(lines) && lines.length > 0 && lines.every(nonempty));

    if (!valid) throw new Error(`Ungültiger Lieddatensatz an Stelle ${index + 1}.`);
    ids.add(song.id);
    positions.add(song.position);
  }
  return [...data].sort((a, b) => a.position - b.position);
}
