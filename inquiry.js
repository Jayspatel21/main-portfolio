'use strict';
const form = document.getElementById('inquiry');
const button = document.getElementById('prepare-email');
const service = document.getElementById('service');
const status = document.getElementById('inquiry-status');
const requested = new URLSearchParams(location.search).get('service');
if ([...service.options].some(option => option.value === requested)) service.value = requested;
button.disabled = false;
form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const name = String(values.get('name')).trim();
    const email = String(values.get('email')).trim();
    const details = String(values.get('details')).trim();
    if (!name || details.length < 10) { status.textContent = 'Please enter your name and at least 10 characters about the project.'; return; }
    const label = service.options[service.selectedIndex].text;
    const subject = 'Cloudyy project inquiry';
    const body = ['Name: ' + name, 'Email: ' + email, 'Service: ' + label, '', details].join('\n');
    status.textContent = 'Your email application should open. Review and send the draft yourself. If it does not open, use the direct email address.';
    location.href = 'mailto:jayspatel2153@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
