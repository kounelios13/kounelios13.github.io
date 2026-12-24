// Signal player: swaps the native audio controls for one button and moves a
// playhead across the spectrogram. Without JavaScript the controls stay.
document.querySelectorAll('[data-signal]').forEach((figure) => {
  const audio = figure.querySelector('[data-signal-audio]');
  const button = figure.querySelector('[data-signal-play]');
  if (!audio || !button) return;

  audio.controls = false;
  button.hidden = false;

  const draw = () => {
    const progress = audio.duration ? audio.currentTime / audio.duration : 0;
    figure.style.setProperty('--progress', progress);
    if (!audio.paused) requestAnimationFrame(draw);
  };
  const setPlaying = (playing) => {
    figure.classList.toggle('is-playing', playing);
    button.textContent = playing ? 'Stop' : 'Play the sound';
  };

  button.addEventListener('click', () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    audio.currentTime = 0;
    audio.play().catch(() => {
      button.textContent = "Couldn't play the sound";
    });
  });
  audio.addEventListener('playing', () => {
    setPlaying(true);
    draw();
  });
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('ended', () => setPlaying(false));
});
