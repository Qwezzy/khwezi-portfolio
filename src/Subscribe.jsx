import React, { useEffect, useRef, useState } from 'react';
import { MAILCHIMP_URL } from './config';
import { StarMark, BeadBand } from './heritage';

// Mailing-list pop-up. Posts to the Mailchimp embedded-form endpoint via JSONP (no API key in the browser).
// Shows once per visitor after 20s or 50% scroll; a dismissal is remembered for 30 days, a sign-up for good.
// Hidden while MAILCHIMP_URL is empty, except with ?subscribe=preview in the address for testing.

const KEY = 'kf_subscribe';
const DISMISS_DAYS = 30;
const DELAY_MS = 20000;

const readState = () => {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
};
const writeState = (v) => {
  try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* storage blocked: show again next visit */ }
};

const isPreview = () => {
  try { return new URLSearchParams(window.location.search).get('subscribe') === 'preview'; } catch { return false; }
};

// Mailchimp's form action ".../subscribe/post?u=..&id=.." becomes ".../subscribe/post-json?u=..&id=..&c=cb"
const jsonp = (fields) =>
  new Promise((resolve, reject) => {
    const cb = `kfmc_${Date.now()}`;
    const url = new URL(MAILCHIMP_URL.replace('/subscribe/post?', '/subscribe/post-json?'));
    Object.entries(fields).forEach(([k, v]) => url.searchParams.set(k, v));
    url.searchParams.set('c', cb);
    const s = document.createElement('script');
    const done = () => { delete window[cb]; s.remove(); };
    const timer = setTimeout(() => { done(); reject(new Error('timeout')); }, 12000);
    window[cb] = (res) => { clearTimeout(timer); done(); resolve(res); };
    s.onerror = () => { clearTimeout(timer); done(); reject(new Error('network')); };
    s.src = url.toString();
    document.body.appendChild(s);
  });

// Mailchimp returns messages with HTML in them; keep the text only.
const clean = (msg = '') => msg.replace(/<[^>]*>/g, '').replace(/^\d+\s*-\s*/, '').trim();

export const openSubscribe = () => window.dispatchEvent(new Event('kf:subscribe'));

export default function Subscribe() {
  const enabled = Boolean(MAILCHIMP_URL) || isPreview();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [message, setMessage] = useState('');
  const inputRef = useRef(null);
  const lastFocus = useRef(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const manual = () => { lastFocus.current = document.activeElement; setOpen(true); };
    window.addEventListener('kf:subscribe', manual);

    const st = readState();
    const blocked = !isPreview() && st && (st.subscribed || (st.dismissedAt && Date.now() - st.dismissedAt < DISMISS_DAYS * 864e5));
    if (blocked) return () => window.removeEventListener('kf:subscribe', manual);

    let fired = false;
    const fire = () => { if (fired) return; fired = true; lastFocus.current = document.activeElement; setOpen(true); cleanup(); };
    const onScroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + window.innerHeight) / h.scrollHeight >= 0.5) fire();
    };
    const timer = setTimeout(fire, isPreview() ? 800 : DELAY_MS);
    window.addEventListener('scroll', onScroll, { passive: true });
    function cleanup() { clearTimeout(timer); window.removeEventListener('scroll', onScroll); }
    return () => { cleanup(); window.removeEventListener('kf:subscribe', manual); };
  }, [enabled]);

  useEffect(() => {
    if (!open) return undefined;
    const t = setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); };
  }, [open]);

  function close() {
    setOpen(false);
    if (status !== 'success') writeState({ ...(readState() || {}), dismissedAt: Date.now() });
    lastFocus.current?.focus?.();
  }

  async function submit(e) {
    e.preventDefault();
    if (status === 'sending') return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('error'); setMessage('Please enter a valid email address.'); return; }
    if (!MAILCHIMP_URL) { setStatus('error'); setMessage('Preview only: the Mailchimp form is not connected yet.'); return; }
    setStatus('sending'); setMessage('');
    try {
      const fields = { EMAIL: email.trim() };
      if (name.trim()) fields.FNAME = name.trim();
      const res = await jsonp(fields);
      if (res.result === 'success') {
        setStatus('success');
        setMessage('Check your inbox and confirm your email to finish signing up.');
        writeState({ subscribed: true });
      } else if (/already subscribed/i.test(res.msg || '')) {
        setStatus('success'); setMessage("You're already on the list. Thanks for being here.");
        writeState({ subscribed: true });
      } else {
        setStatus('error'); setMessage(clean(res.msg) || 'That did not go through. Please try again.');
      }
    } catch {
      setStatus('error'); setMessage('Could not reach the mailing list. Please try again in a moment.');
    }
  }

  if (!enabled || !open) return null;

  return (
    <div className="sub-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div className="sub-card" role="dialog" aria-modal="true" aria-labelledby="sub-title">
        <BeadBand id="bead-sub" height={10} />
        <button type="button" className="sub-close" onClick={close} aria-label="Close">×</button>
        <div className="sub-body">
          <StarMark size={36} title="" />
          <div className="sub-kicker">Field notes · khwezi.online</div>
          <h2 id="sub-title" className="display sub-title">Practical Power Platform and AI, <em className="ital">in your inbox</em>.</h2>
          {status === 'success' ? (
            <p className="sub-text" role="status">{message}</p>
          ) : (
            <>
              <p className="sub-text">
                One email when there's something worth your time: a Power Automate build, a Copilot Studio template, or a fix I used on a real client. No spam.
              </p>
              <form onSubmit={submit} noValidate>
                <label className="sr-only" htmlFor="sub-name">First name (optional)</label>
                <input id="sub-name" className="sub-input" type="text" autoComplete="given-name" placeholder="First name (optional)" value={name} onChange={(e) => setName(e.target.value)} />
                <label className="sr-only" htmlFor="sub-email">Email address</label>
                <input id="sub-email" ref={inputRef} className="sub-input" type="email" autoComplete="email" placeholder="you@company.co.za" required value={email} onChange={(e) => { setEmail(e.target.value); if (status === 'error') setStatus('idle'); }} />
                <button type="submit" className="sub-btn" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Signing you up…' : 'Get the field notes'}
                </button>
                <p className="sub-error" role="alert" aria-live="assertive">{status === 'error' ? message : ''}</p>
              </form>
              <p className="sub-fine">
                You'll get a confirmation email first. Your details are kept in Mailchimp, used only for these emails and never sold, in line with POPIA. Unsubscribe with one click from any email.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
