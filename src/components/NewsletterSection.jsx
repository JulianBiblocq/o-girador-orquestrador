import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../services/firebase';
import { useLanguage } from '../hooks/useLanguage';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Bandeau horizontal compact de lettre d'atelier connecté à /newsletter_subscribers.
 */
export default function NewsletterSection() {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    const normalizedEmail = email.trim().toLowerCase();

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setError(t('newsletter.errorInvalidEmail'));
      return;
    }

    setLoading(true);
    try {
      await addDoc(collection(db, 'newsletter_subscribers'), {
        email: normalizedEmail,
        lang: language === 'pt-BR' ? 'pt-BR' : 'fr',
        source: 'orquestrador_footer',
        createdAt: serverTimestamp(),
      });
      setSuccess(true);
      setEmail('');
    } catch (err) {
      console.error('[NewsletterSection] Erreur Firestore /newsletter_subscribers :', err);
      setError(t('newsletter.errorSubmit'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-6 bg-[#f4e8cf] text-[#4a2e1b] border-t-2 border-[#8b4513]/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1 text-left md:max-w-lg">
            <h2 className="text-base sm:text-lg font-extrabold font-cordel text-[#4a2e1b]">
              {t('newsletter.title')}
            </h2>
            <p className="text-xs sm:text-sm text-[#5c3a21] leading-snug">
              {t('newsletter.subtitle')}
            </p>
          </div>

          <div className="w-full md:w-auto md:min-w-[360px]">
            {success ? (
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#fdf6e7] text-[#4a2e1b] px-4 py-2.5 rounded-lg border border-green-700/40">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4 text-green-700 shrink-0" />
                  <span>{t('newsletter.successTitle')}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="text-xs font-bold text-[#8b4513] hover:underline cursor-pointer"
                >
                  {t('newsletter.another')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-[#8b4513]/70 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder={t('newsletter.placeholder')}
                      disabled={loading}
                      className="w-full pl-9 pr-3 py-2 bg-[#fdf6e7] text-[#2c1d11] text-sm rounded-lg border border-[#8b4513]/50 focus:outline-none focus:ring-2 focus:ring-[#8b4513]/30 focus:border-[#8b4513] placeholder:text-[#5c3a21]/60 font-medium"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="px-4 py-2 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-bold text-sm rounded-lg border border-[#4a2e1b] transition-colors flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{t('newsletter.sending')}</span>
                      </>
                    ) : (
                      <>
                        <span>{t('newsletter.button')}</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-1.5 text-xs text-red-900 bg-red-50 px-3 py-1.5 rounded border border-red-300"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 text-red-700" />
                    <span>{error}</span>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
