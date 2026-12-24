import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import {
  DEFAULT_HUB_DISPLAY_SETTINGS,
  getHubDisplaySettings,
  updateHubDisplaySettings,
} from '../../services/hubSettingsService';
import { confirmDialog } from '../../utils/feedbackBus';
import { useLanguage } from '../../hooks/useLanguage';
import { HUB_DISPLAY_TOGGLES_CONFIG } from './hub-display/hubDisplayTogglesConfig';
import HubDisplayHeader from './hub-display/HubDisplayHeader';
import HubDisplaySummaryCard from './hub-display/HubDisplaySummaryCard';
import HubDisplayToggleRow from './hub-display/HubDisplayToggleRow';

/**
 * Onglet Administrateur pilotant la visibilité publique des sections du Hub (`settings/hub_display`).
 */
export default function HubDisplaySettingsTab({ onNavigatePath }) {
  const { t } = useLanguage();
  const [settings, setSettings] = useState(DEFAULT_HUB_DISPLAY_SETTINGS);
  const [initialSettings, setInitialSettings] = useState(DEFAULT_HUB_DISPLAY_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    const loadSettings = async () => {
      setLoading(true);
      try {
        const data = await getHubDisplaySettings();
        if (!active) return;
        setSettings(data);
        setInitialSettings(data);
      } catch (err) {
        console.error('[HubDisplaySettingsTab] Erreur chargement paramètres vitrine :', err);
        if (active) setFeedback({ type: 'error', message: t('admin.hubDisplay.loadError') });
      } finally {
        if (active) setLoading(false);
      }
    };
    loadSettings();
    return () => { active = false; };
  }, [t]);

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleResetToDefault = async () => {
    const confirmed = await confirmDialog(t('admin.hubDisplay.resetConfirm'));
    if (confirmed) setSettings(DEFAULT_HUB_DISPLAY_SETTINGS);
  };

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    try {
      await updateHubDisplaySettings(settings);
      setInitialSettings(settings);
      setFeedback({ type: 'success', message: t('admin.hubDisplay.saveSuccess') });
      setTimeout(() => setFeedback(null), 4000);
    } catch (err) {
      console.error('[HubDisplaySettingsTab] Erreur enregistrement paramètres vitrine :', err);
      setFeedback({ type: 'error', message: t('admin.hubDisplay.saveError') });
    } finally {
      setSaving(false);
    }
  };

  const hasChanges = HUB_DISPLAY_TOGGLES_CONFIG.some(
    (item) => Boolean(settings[item.id]) !== Boolean(initialSettings[item.id])
  );

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <Loader2 className="w-10 h-10 animate-spin text-[#8b4513]" />
        <p className="font-bold text-sm text-[#4a2e1b] uppercase tracking-wider font-cordel">
          {t('admin.hubDisplay.loading')}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <HubDisplayHeader
        saving={saving}
        hasChanges={hasChanges}
        onReset={handleResetToDefault}
        onSave={handleSave}
        t={t}
      />

      {feedback && (
        <div
          className={`p-4 rounded-xl border flex items-center gap-3 text-sm animate-fade-in ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-red-50 border-red-300 text-red-800'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
          )}
          <span className="font-semibold">{feedback.message}</span>
        </div>
      )}

      <HubDisplaySummaryCard
        settings={settings}
        toggles={HUB_DISPLAY_TOGGLES_CONFIG}
        onNavigatePath={onNavigatePath}
        t={t}
      />

      <div className="space-y-4">
        {HUB_DISPLAY_TOGGLES_CONFIG.map((item) => (
          <HubDisplayToggleRow
            key={item.id}
            item={item}
            isEnabled={!!settings[item.id]}
            onToggle={handleToggle}
            t={t}
          />
        ))}
      </div>

      <div className="p-4 rounded-xl bg-[#fdf6e7] border border-[#8b4513]/20 text-xs text-[#8b4513] leading-relaxed flex items-start gap-2.5">
        <Sparkles className="w-4 h-4 text-[#e67e22] shrink-0 mt-0.5" />
        <div>
          <strong>{t('admin.hubDisplay.ssotNoteTitle')}</strong> {t('admin.hubDisplay.ssotNoteBody')}
        </div>
      </div>
    </div>
  );
}
