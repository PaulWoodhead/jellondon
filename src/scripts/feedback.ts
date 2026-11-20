// Behaviour for the event feedback form.
import { send, say, msg } from './forms';

const form = document.getElementById('feedback-form') as HTMLFormElement | null;

if (form) {
  const event = form.querySelector('#event') as HTMLSelectElement;
  const otherWrap = form.querySelector('#event-other-wrap') as HTMLElement;
  const other = form.querySelector('#eventOther') as HTMLInputElement;
  const emailWrap = form.querySelector('#email-wrap') as HTMLElement;
  const email = form.querySelector('#email') as HTMLInputElement;
  const yes = form.querySelector('input[name="subscribe"][value="yes"]') as HTMLInputElement;
  const radio = (name: string) => (form.elements.namedItem(name) as RadioNodeList).value;

  // Pre-select the event when arriving from an event page (?event=slug). Only listed events are accepted.
  const wanted = new URLSearchParams(location.search).get('event');
  if (wanted && [...event.options].some((o) => o.value === wanted && o.value !== '')) event.value = wanted;

  const syncOther = () => {
    const show = event.value === 'other';
    otherWrap.hidden = !show;
    other.required = show;
    if (!show) other.value = '';
  };
  event.addEventListener('change', syncOther);

  // The email box is always shown. "No" clears and greys it out; "Yes" makes it required.
  const syncEmail = () => {
    const choice = radio('subscribe');
    const no = choice === 'no';
    email.required = choice === 'yes';
    email.disabled = no;
    emailWrap.classList.toggle('is-off', no);
    if (no) email.value = '';
  };
  form.querySelectorAll('input[name="subscribe"]').forEach((el) => el.addEventListener('change', syncEmail));

  // Starting to type an email address counts as choosing "Yes".
  email.addEventListener('input', () => {
    if (email.value.trim() && !yes.checked) {
      yes.checked = true;
      syncEmail();
    }
  });

  syncOther();
  syncEmail();

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    say(form, '');

    if (!form.checkValidity()) {
      const firstBad = form.querySelector<HTMLElement>('input:invalid, select:invalid, textarea:invalid');
      firstBad?.focus();
      if (!event.value) say(form, msg(form, 'NeedEvent'), 'error');
      else if (event.value === 'other' && !other.value.trim()) say(form, msg(form, 'NeedOther'), 'error');
      else if (!radio('rating')) say(form, msg(form, 'NeedRating'), 'error');
      else if (!radio('subscribe')) say(form, msg(form, 'NeedSubscribe'), 'error');
      else if (email.required) say(form, msg(form, 'EmailBad'), 'error');
      else say(form, msg(form, 'Check'), 'error');
      return;
    }

    if (await send(form)) {
      syncOther();
      syncEmail();
    }
  });
}
