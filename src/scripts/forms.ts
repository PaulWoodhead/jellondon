// Sends our forms to Netlify Forms without leaving the page.
// Netlify finds the forms in the built HTML (data-netlify="true") and collects
// whatever is posted to "/" with a matching form-name.
// Messages come from data-msg-* attributes on each <form>, so they can be in English or Japanese.

export type Kind = 'ok' | 'error' | '';

export const say = (form: HTMLFormElement, msg: string, kind: Kind = '') => {
  const status = form.querySelector<HTMLElement>('.form__status');
  if (!status) return;
  status.textContent = msg;
  status.dataset.kind = kind;
};

export const msg = (form: HTMLFormElement, key: string) => form.dataset[`msg${key}`] ?? '';

/** Posts the form. Returns true if it was accepted. */
export async function send(form: HTMLFormElement): Promise<boolean> {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (button) button.disabled = true;
  say(form, msg(form, 'Sending'));
  try {
    // Tick boxes that share a name (e.g. several interests) are joined into one "a, b, c" answer,
    // so Netlify shows them all instead of only the last one.
    const fields = new Map<string, string[]>();
    for (const [key, value] of new FormData(form)) {
      if (typeof value !== 'string') continue;
      fields.set(key, [...(fields.get(key) ?? []), value]);
    }
    const body = new URLSearchParams([...fields].map(([k, v]) => [k, v.join(', ')])).toString();
    if (import.meta.env.DEV) {
      // The local preview has no Netlify behind it: show what would be sent, and pretend it worked.
      console.info('[dev] Would send to Netlify Forms:', Object.fromEntries(new URLSearchParams(body)));
      await new Promise((r) => setTimeout(r, 400));
    } else {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
    }
    form.reset();
    say(form, msg(form, 'Ok'), 'ok');
    return true;
  } catch (err) {
    say(form, msg(form, err instanceof TypeError ? 'Offline' : 'Error'), 'error');
    return false;
  } finally {
    if (button) button.disabled = false;
  }
}

/** Shows the browser's own message for the first problem, plus a summary line. */
export const reportInvalid = (form: HTMLFormElement) => {
  const firstBad = form.querySelector<HTMLElement>(':invalid:not(fieldset)');
  firstBad?.focus();
  say(form, msg(form, 'Check'), 'error');
};

// Simple forms (sign-up, contact): just check and send.
document.querySelectorAll<HTMLFormElement>('form[data-simple-form]').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) return reportInvalid(form);
    void send(form);
  });
});
