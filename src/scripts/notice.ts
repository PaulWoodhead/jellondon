// Hides the top "sold out" notice bar once its event date has passed (London time),
// so it goes away by itself even before the site is next rebuilt.
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/London' }); // YYYY-MM-DD

document.querySelectorAll<HTMLElement>('.notice-bar[data-until]').forEach((bar) => {
  if (today > (bar.dataset.until ?? '')) bar.remove();
});
