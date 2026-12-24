import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_HUB_DISPLAY_SETTINGS,
  HUB_DISPLAY_DOC_ID,
  getCachedHubDisplaySettings,
  resolveEcosystemGuidesAccess,
} from '../hubSettingsService.js';

describe('Service de Configuration Vitrine (hubSettingsService)', () => {
  it("définit l'identifiant de document settings/hub_display", () => {
    assert.strictEqual(HUB_DISPLAY_DOC_ID, 'hub_display');
  });

  it('définit showEcosystemGuides ouvert par défaut et les 3 autres champs désactivés', () => {
    assert.deepStrictEqual(DEFAULT_HUB_DISPLAY_SETTINGS, {
      showPricing: false,
      showAddons: false,
      showTutorials: false,
      showEcosystemGuides: true,
    });
    assert.strictEqual(DEFAULT_HUB_DISPLAY_SETTINGS.showPricing, false);
    assert.strictEqual(DEFAULT_HUB_DISPLAY_SETTINGS.showAddons, false);
    assert.strictEqual(DEFAULT_HUB_DISPLAY_SETTINGS.showTutorials, false);
    assert.strictEqual(DEFAULT_HUB_DISPLAY_SETTINGS.showEcosystemGuides, true);
  });

  it('préserve showEcosystemGuides via le cache localStorage anti-flash', () => {
    const store = new Map();
    const prevWindow = globalThis.window;
    const prevStorage = globalThis.localStorage;
    globalThis.window = {};
    globalThis.localStorage = {
      getItem: (key) => (store.has(key) ? store.get(key) : null),
      setItem: (key, val) => store.set(key, String(val)),
    };

    try {
      store.set(
        'ogirador_hub_display_settings',
        JSON.stringify({ showPricing: true, showEcosystemGuides: true })
      );
      const cached = getCachedHubDisplaySettings();
      assert.strictEqual(cached.showPricing, true);
      assert.strictEqual(cached.showEcosystemGuides, true);
      assert.strictEqual(cached.showAddons, false);
      assert.strictEqual(cached.showTutorials, false);
    } finally {
      if (prevWindow === undefined) delete globalThis.window;
      else globalThis.window = prevWindow;
      if (prevStorage === undefined) delete globalThis.localStorage;
      else globalThis.localStorage = prevStorage;
    }
  });

  it("calcule resolveEcosystemGuidesAccess pour visiteur public vs administrateur", () => {
    assert.deepStrictEqual(
      resolveEcosystemGuidesAccess({ showEcosystemGuides: false, isAdmin: false }),
      { canViewEcosystemGuides: false, isAdminPreviewMode: false }
    );
    assert.deepStrictEqual(
      resolveEcosystemGuidesAccess({ showEcosystemGuides: false, isAdmin: true }),
      { canViewEcosystemGuides: true, isAdminPreviewMode: true }
    );
    assert.deepStrictEqual(
      resolveEcosystemGuidesAccess({ showEcosystemGuides: true, isAdmin: false }),
      { canViewEcosystemGuides: true, isAdminPreviewMode: false }
    );
    assert.deepStrictEqual(
      resolveEcosystemGuidesAccess({ showEcosystemGuides: true, isAdmin: true }),
      { canViewEcosystemGuides: true, isAdminPreviewMode: false }
    );
  });
});
