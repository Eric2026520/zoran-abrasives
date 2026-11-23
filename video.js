const dialog = document.createElement('dialog');
dialog.className = 'video-dialog';
document.body.append(dialog);

let expandedPlayer;

function enlarge(player, video, button) {
  if (expandedPlayer) return;
  const marker = document.createComment('Video player position');
  player.before(marker);
  expandedPlayer = { player, button, marker };
  dialog.setAttribute('aria-label', video.getAttribute('aria-label'));
  dialog.append(player);
  button.textContent = 'Close enlarged view';
  dialog.showModal();
  button.focus();
}

dialog.addEventListener('close', () => {
  const { player, button, marker } = expandedPlayer;
  marker.replaceWith(player);
  expandedPlayer = undefined;
  button.textContent = 'Enlarge video';
  button.focus({ preventScroll: true });
});

document.querySelectorAll('.video-card video').forEach(video => {
  const player = document.createElement('div');
  player.className = 'video-player';
  video.before(player);
  player.append(video);

  const controls = document.createElement('div');
  controls.className = 'video-tools';
  if (video.hasAttribute('data-silent')) {
    const note = document.createElement('span');
    note.textContent = 'Silent source video';
    controls.append(note);
  } else {
    const label = document.createElement('label');
    label.textContent = 'Volume';
    const volume = document.createElement('input');
    volume.type = 'range';
    volume.min = '0';
    volume.max = '100';
    function syncVolume() {
      volume.value = String(Math.round(video.muted ? 0 : video.volume * 100));
      volume.setAttribute('aria-valuetext', volume.value + '%');
    }
    syncVolume();
    volume.addEventListener('input', () => {
      const level = Number(volume.value) / 100;
      video.volume = level;
      video.muted = level === 0;
      syncVolume();
    });
    video.addEventListener('volumechange', syncVolume);
    label.append(volume);
    controls.append(label);
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Enlarge video';
  button.addEventListener('click', () => {
    if (dialog.open) dialog.close();
    else enlarge(player, video, button);
  });
  controls.append(button);
  player.append(controls);
});
