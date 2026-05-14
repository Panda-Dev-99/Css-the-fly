document.addEventListener('visibilitychange', function() {
  if (!document.hidden) {
    const fly = document.querySelector('.beetle');
    const wings = document.querySelectorAll('.wing');

    fly.style.animation = 'none';
    wings.forEach(wing => wing.style.animation = 'none');

    void fly.offsetWidth;

    fly.style.animation = '';
    wings.forEach(wing => wing.style.animation = '');
  }
});

window.addEventListener('load', function() {
  const fly = document.querySelector('.beetle');
  fly.style.animation = 'hover-buzz 1.5s infinite ease-in-out';

  setTimeout(() => {
    void fly.offsetWidth;
  }, 10);
});

window.addEventListener('pageshow', function(event) {
  if (event.persisted) {
    const fly = document.querySelector('.beetle');
    const wings = document.querySelectorAll('.wing');

    fly.style.animation = 'none';
    wings.forEach(wing => wing.style.animation = 'none');

    setTimeout(() => {
      fly.style.animation = '';
      wings.forEach(wing => wing.style.animation = '');
    }, 50);
  }
});