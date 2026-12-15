(() => {
  const profile = document.querySelector('.hero .side');
  const resume = document.querySelector('.resume');
  if (!profile || !resume) return;
  const align = () => {
    if (window.innerWidth <= 767) return;
    const items = profile.querySelectorAll('dt, dd:not(:has(a)):not(:has(ul)), .contact a, .chips li, .more');
    const right = Math.max(...Array.from(items, item => {
      const range = document.createRange();
      range.selectNodeContents(item);
      return item.matches('.chips li') ? item.getBoundingClientRect().right : range.getBoundingClientRect().right;
    }));
    resume.style.setProperty('--profile-right-space', `${Math.max(0, profile.getBoundingClientRect().right - right)}px`);
  };
  window.addEventListener('resize', align);
  document.fonts.ready.then(align);
  align();
})();