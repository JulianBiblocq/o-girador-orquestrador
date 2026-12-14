import React, { useState } from 'react';
import { Sparkles, Send, AlertCircle, Loader2 } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { submitPilotRequest } from '../services/pilotRequestService';
import PilotAccessFormFields from './pilot/PilotAccessFormFields';
import PilotAccessConfirmation from './pilot/PilotAccessConfirmation';
import { createInitialPilotForm, validatePilotForm } from './pilot/pilotFormConstants';

/**
 * Section publique « Accès Pilote Accompagné » (#equiper-mon-groupe).
 */
export default function PilotAccessSection({ utmSource = '', utmMedium = '' }) {
  const { t, language } = useLanguage();
  const [form, setForm] = useState(createInitialPilotForm);
  const [loading, setLoading] = useState(false);
  const [errorKey, setErrorKey] = useState('');
  const [submittedGroup, setSubmittedGroup] = useState('');

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errorKey) setErrorKey('');
  };

  const handleToggleTool = (tool) => {
    setForm((prev) => {
      const exists = prev.desiredTools.includes(tool);
      const desiredTools = exists
        ? prev.desiredTools.filter((item) => item !== tool)
        : [...prev.desiredTools, tool];
      return { ...prev, desiredTools };
    });
  };

  const handleReset = () => {
    setForm(createInitialPilotForm());
    setSubmittedGroup('');
    setErrorKey('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorKey('');

    // Rejet silencieux anti-spam si le champ honeypot est rempli
    if (form.website && form.website.trim() !== '') {
      setSubmittedGroup(form.groupName.trim());
      return;
    }

    const validationError = validatePilotForm(form);
    if (validationError) {
      setErrorKey(validationError);
      return;
    }

    setLoading(true);
    try {
      await submitPilotRequest({
        ...form,
        utmSource,
        utmMedium,
        lang: language === 'pt-BR' ? 'pt-BR' : 'fr',
      });
      setSubmittedGroup(form.groupName.trim());
    } catch (err) {
      console.error('[PilotAccessSection] Erreur soumission /pilot_requests :', err);
      setErrorKey('pilotForm.errors.submitFailed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="equiper-mon-groupe"
      className="py-16 sm:py-20 paper-texture border-b-2 border-[#4a2e1b]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#8b4513] text-[#fdf6e7] text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>{t('pilotForm.badge')}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-[#4a2e1b] font-cordel">
            {t('pilotForm.title')}
          </h2>
          <p className="text-xs sm:text-base text-[#8b4513] font-medium max-w-2xl mx-auto leading-relaxed">
            {t('pilotForm.subtitle')}
          </p>
        </div>

        {submittedGroup ? (
          <PilotAccessConfirmation groupName={submittedGroup} onReset={handleReset} />
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-[#fdf6e7] xilo-border rounded-2xl p-6 sm:p-8 shadow-xl space-y-6"
          >
            <PilotAccessFormFields
              form={form}
              loading={loading}
              onFieldChange={handleFieldChange}
              onToggleTool={handleToggleTool}
            />

            {errorKey && (
              <div
                role="alert"
                className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border-2 border-red-400 text-red-900 text-xs sm:text-sm font-semibold"
              >
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{t(errorKey)}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#8b4513]/20">
              <span className="text-[11px] text-[#8b4513] font-medium">
                {t('pilotForm.requiredHint')}
              </span>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-[#8b4513] hover:bg-[#6e370f] text-[#fdf6e7] font-extrabold text-sm rounded-xl shadow-lg border-2 border-[#4a2e1b] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t('pilotForm.submittingBtn')}</span>
                  </>
                ) : (
                  <>
                    <span>{t('pilotForm.submitBtn')}</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
