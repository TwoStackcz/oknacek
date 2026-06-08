'use client';
import {useState} from 'react';
import {useTranslations} from 'next-intl';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function ContactForm() {
  const t = useTranslations('contact');
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({name: '', email: '', message: ''});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? 'success' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p className="font-display font-bold text-sm uppercase text-ink sticker-card-sm p-4" style={{backgroundColor: 'var(--color-mint)'}}>
        {t('success')}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="label-mono text-ink/60">{t('name')}</label>
        <input
          id="contact-name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
          className="rounded-2xl border-2.5 border-ink px-4 py-3 font-sans text-sm text-ink bg-glass focus:outline-none focus:border-hustle transition-colors"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="label-mono text-ink/60">{t('email')}</label>
        <input
          id="contact-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({...form, email: e.target.value})}
          className="rounded-2xl border-2.5 border-ink px-4 py-3 font-sans text-sm text-ink bg-glass focus:outline-none focus:border-hustle transition-colors"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="label-mono text-ink/60">{t('message')}</label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({...form, message: e.target.value})}
          className="rounded-2xl border-2.5 border-ink px-4 py-3 font-sans text-sm text-ink bg-glass focus:outline-none focus:border-hustle transition-colors resize-none"
        />
      </div>
      {status === 'error' && (
        <p className="label-mono text-hustle">{t('error')}</p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-chunky btn-primary py-3.5 text-sm disabled:opacity-50"
      >
        {status === 'loading' ? '...' : t('send')}
      </button>
    </form>
  );
}
