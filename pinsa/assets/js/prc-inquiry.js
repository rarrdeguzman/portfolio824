(() => {
    const form = document.querySelector('#contact .pinsa-contact-form');
    const notice = form?.querySelector('[data-messages]');
    const button = form?.querySelector('button[type="submit"]');
    if (!notice || !button || !window.fetch || !window.FormData) return;
    const messages = JSON.parse(notice.dataset.messages);
    let pending = false;

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (pending) return;
        pending = true;
        const data = new FormData(form);
        data.set('prc_response', 'json');
        button.setAttribute('aria-disabled', 'true');
        notice.textContent = 'Sending…';
        const fields = [...form.querySelectorAll('input:not([type="hidden"]), textarea')];
        const original = fields.map(field => field.readOnly);
        fields.forEach(field => { field.readOnly = true; });
        try {
            const response = await fetch(form.getAttribute('action'), {
                method: 'POST', body: data, credentials: 'same-origin', redirect: 'error'
            });
            if (!response.ok) throw new Error('Unexpected response');
            const {status} = await response.json();
            if (!Object.prototype.hasOwnProperty.call(messages, status)) throw new Error('Unknown status');
            if (status === 'sent') form.reset();
            notice.textContent = messages[status];
        } catch {
            notice.textContent = 'We couldn’t confirm delivery. Please check your connection.';
        } finally {
            fields.forEach((field, i) => { field.readOnly = original[i]; });
            button.removeAttribute('aria-disabled');
            pending = false;
        }
    });
})();
