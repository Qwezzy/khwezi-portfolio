// Single source of truth for conversion settings. Khwezi to confirm each value.
// AUDIT_CAP: number of Quick-Win Audits offered per month. CONFIRM BEFORE MERGE.
export const AUDIT_CAP = 6;
export const AUDIT_PRICE = 'R4,500';
// Booking link. Leave as '' to hide every booking button.
export const BOOKING_URL = 'https://calendly.com/khwezi-flatela/meet-with-khwezi-flatela';
// Mailchimp embedded-form action URL (Audience > Signup forms > Embedded forms, the <form action="...">).
// Looks like https://<x>.us21.list-manage.com/subscribe/post?u=<u>&id=<id>&f_id=<f>. Leave '' to hide the pop-up.
export const MAILCHIMP_URL = 'https://khemo.us4.list-manage.com/subscribe/post?u=0d2cecbb4170870ae881aa4c5&id=9070364efc&f_id=00aa18eaf0';
export const WA_NUMBER = '27766311195';
export const EMAIL = 'khwezi@khwezi.online';
const AUDIT_MSG = `Hi Khwezi, I'd like to book the ${AUDIT_PRICE} Quick-Win Audit. Company: ... Main process to look at: ...`;
export const WA = `https://wa.me/${WA_NUMBER}`;
export const WA_AUDIT = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(AUDIT_MSG)}`;
export const MAIL_AUDIT = `mailto:${EMAIL}?subject=${encodeURIComponent('Quick-Win Audit enquiry')}&body=${encodeURIComponent(AUDIT_MSG)}`;
