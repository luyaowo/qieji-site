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

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches && 'IntersectionObserver' in window && Element.prototype.animate) {
  const entrances = new Map();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.15) continue;

      const target = entry.target;
      const entrance = entrances.get(target);
      if (!entrance) continue;

      const { from, duration, stagger, index, wideLayout } = entrance;
      observer.unobserve(target);
      entrances.delete(target);

      if (motionPreference.matches || target.contains(document.activeElement)) continue;

      target.animate(
        [
          { opacity: .18, transform: from },
          { opacity: 1, transform: 'none' },
        ],
        {
          duration,
          delay: wideLayout?.matches ? index * stagger : 0,
          easing: 'cubic-bezier(.2, .68, .22, 1)',
          fill: 'backwards',
        },
      );
    }
  }, { rootMargin: '0px 0px -24px 0px', threshold: 0.15 });

  function observeEntrance(selector, { from, duration, stagger = 0, wideLayout }) {
    const media = wideLayout ? window.matchMedia(wideLayout) : null;
    document.querySelectorAll(selector).forEach((target, index) => {
      entrances.set(target, { from, duration, stagger, index, wideLayout: media });
      observer.observe(target);
    });
  }

  observeEntrance('.video-wrap', { from: 'translateY(24px) scale(.97)', duration: 780 });
  observeEntrance('.paper-group', {
    from: 'translateY(22px)',
    duration: 650,
    stagger: 135,
    wideLayout: '(min-width: 511px)',
  });
  observeEntrance('.feature-flow > *', {
    from: 'translateY(32px) scale(.98)',
    duration: 760,
    stagger: 145,
    wideLayout: '(min-width: 731px)',
  });
  observeEntrance('.reminder-shot', { from: 'translateY(30px) scale(.985)', duration: 780 });
  observeEntrance('.print-stage', { from: 'translateY(28px) rotate(-2deg)', duration: 800 });
  observeEntrance('.download-actions', { from: 'translateY(14px)', duration: 620 });
}
