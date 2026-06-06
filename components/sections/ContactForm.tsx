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
      <p className="font-mono text-sm text-hustle border border-hustle p-4">{t('success')}</p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-name" className="font-mono text-xs uppercase tracking-widest text-smudge">{t('name')}</label>
        <input
          id="contact-name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})}
          className="border border-frame px-3 py-2 font-mono text-sm text-ink bg-glass focus:outline-none focus:border-hustle"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-email" className="font-mono text-xs uppercase tracking-widest text-smudge">{t('email')}</label>
        <input
          id="contact-email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({...form, email: e.target.value})}
          className="border border-frame px-3 py-2 font-mono text-sm text-ink bg-glass focus:outline-none focus:border-hustle"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="contact-message" className="font-mono text-xs uppercase tracking-widest text-smudge">{t('message')}</label>
        <textarea
          id="contact-message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({...form, message: e.target.value})}
          className="border border-frame px-3 py-2 font-mono text-sm text-ink bg-glass focus:outline-none focus:border-hustle resize-none"
        />
      </div>
      {status === 'error' && (
        <p className="font-mono text-xs text-hustle">{t('error')}</p>
      )}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="bg-hustle text-glass font-mono text-xs uppercase tracking-widest py-3 hover:bg-ink transition-colors disabled:bg-smudge"
      >
        {status === 'loading' ? '...' : t('send')}
      </button>
    </form>
  );
}
