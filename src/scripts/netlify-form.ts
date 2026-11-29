/**
 * Progressive enhancement for Netlify Forms:
 * submits with fetch and shows the in-page success state instead of leaving the page.
 * Without JS the form posts normally and Netlify redirects to /thanks.
 *
 * Markup: <form data-ajax> ... <div data-form-success hidden> ... <p data-form-error hidden>
 */
export function enhanceForms(root: ParentNode = document) {
  root.querySelectorAll<HTMLFormElement>('form[data-ajax]').forEach((form) => {
    if (form.dataset.enhanced) return;
    form.dataset.enhanced = 'true';

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;

      const button = form.querySelector<HTMLButtonElement>('[type="submit"]');
      const success = document.getElementById(form.dataset.success ?? '') ?? form.parentElement?.querySelector<HTMLElement>('[data-form-success]');
      const error = form.querySelector<HTMLElement>('[data-form-error]');
      error?.setAttribute('hidden', '');
      button?.setAttribute('disabled', '');
      button?.setAttribute('aria-busy', 'true');

      try {
        const body = new URLSearchParams(new FormData(form) as unknown as Record<string, string>).toString();
        const res = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body,
        });
        if (!res.ok) throw new Error(String(res.status));
        form.hidden = true;
        if (success) {
          success.hidden = false;
          success.focus();
        }
        form.dispatchEvent(new CustomEvent('form:success', { bubbles: true }));
      } catch {
        error?.removeAttribute('hidden');
      } finally {
        button?.removeAttribute('disabled');
        button?.removeAttribute('aria-busy');
      }
    });
  });
}
