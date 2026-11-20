// Temporary heading-font comparison (A/B).
// "pwd" = Paul Woods Display with outlined lettering; "original" = Dela Gothic One, as on the old site.
// The choice is remembered in this browser; ?font=original or ?font=pwd in the address also works.
type Choice = 'pwd' | 'original';
const KEY = 'jel-font';
const root = document.documentElement;

const valid = (v: string | null): v is Choice => v === 'pwd' || v === 'original';

const read = (): Choice => {
  const fromUrl = new URLSearchParams(location.search).get('font');
  if (valid(fromUrl)) return fromUrl;
  try {
    const saved = localStorage.getItem(KEY);
    if (valid(saved)) return saved;
  } catch {}
  return 'pwd';
};

const apply = (c: Choice) => {
  root.dataset.font = c;
  document.querySelectorAll<HTMLButtonElement>('[data-font-choice]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.fontChoice === c));
  });
};

apply(read());

document.querySelectorAll<HTMLButtonElement>('[data-font-choice]').forEach((b) =>
  b.addEventListener('click', () => {
    const c = b.dataset.fontChoice ?? null;
    if (!valid(c)) return;
    try {
      localStorage.setItem(KEY, c);
    } catch {}
    apply(c);
  }),
);
