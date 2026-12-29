(() => {
    const form = document.querySelector('#contact .pinsa-contact-form');
    const notice = form?.querySelector('[data-messages]');
    const button = form?.querySelector('button[type="submit"]');
    if (!notice || !button || !window.fetch || !window.FormData) return;
    const messages = JSON.parse(notice.dataset.messages);
    let pending = false;
    const fields = [...form.querySelectorAll('[required]')];
    const hints = new Map();
    fields.forEach(field => {
        const hint = document.createElement('p');
        hint.id = field.name + '-error';
        hint.className = 'prc-field-error';
        hint.hidden = true;
        field.closest('label').after(hint);
        hints.set(field, hint);
        field.addEventListener('input', () => {
            if (!hint.hidden) validate(field);
        });
    });

    function validate(field) {
        const hint = hints.get(field);
        let error = '';
        if (!field.value.trim()) error = field.labels[0].textContent.trim() + ' is required.';
        else if (!field.validity.valid) error = field.type === 'email'
            ? 'Enter a work email address such as name@example.com.' : field.validationMessage;
        hint.textContent = error;
        hint.hidden = !error;
        if (error) {
            field.setAttribute('aria-invalid', 'true');
            field.setAttribute('aria-describedby', hint.id);
        } else {
            field.removeAttribute('aria-invalid');
            field.removeAttribute('aria-describedby');
        }
        return !error;
    }

    // Keep native validation if this enhancement cannot initialize.
    form.noValidate = true;

    form.addEventListener('submit', async event => {
        event.preventDefault();
        if (pending) return;
        const invalid = fields.filter(field => !validate(field));
        if (invalid.length) {
            notice.textContent = 'Please correct the fields marked with an error.';
            invalid[0].focus();
            return;
        }
        pending = true;
        const data = new FormData(form);
        data.set('prc_response', 'json');
        button.setAttribute('aria-disabled', 'true');
        notice.textContent = 'Sending…';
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
