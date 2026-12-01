const videoWrap = document.querySelector('[data-video]');
const video = videoWrap.querySelector('video');
const playButton = videoWrap.querySelector('.video-play');

playButton.addEventListener('click', async () => {
  try {
    await video.play();
    video.focus({ preventScroll: true });
  } catch {
    videoWrap.classList.add('has-played');
    video.focus({ preventScroll: true });
  }
});

video.addEventListener('play', () => videoWrap.classList.add('has-played'));
videoWrap.classList.add('is-enhanced');
