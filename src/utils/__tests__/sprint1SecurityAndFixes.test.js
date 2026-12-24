import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { resolveSeoMetadata } from '../seoHeadManager.js';
import { matchAppRoute } from '../routeMatcher.js';

describe('Sprint 1 (P0) — Verrouillage sécurité, crashs runtime & assets Orquestrador', () => {
  it('verrouille le montage de AdminDashboard derrière currentUser && isAdmin', () => {
    const appSrc = fs.readFileSync('src/App.jsx', 'utf8');
    const gateSrc = fs.readFileSync('src/components/admin/AdminRouteGate.jsx', 'utf8');
    const loginModalSrc = fs.readFileSync('src/components/AdminLoginModal.jsx', 'utf8');
    const routingSrc = fs.readFileSync('src/hooks/useAppRoutingAndSeo.js', 'utf8');

    assert.match(appSrc, /currentUser\s*&&\s*isAdmin\s*\?/);
    assert.match(appSrc, /<AdminRouteGate\b/);
    assert.match(gateSrc, /<AdminLoginModal\b/);
    assert.match(loginModalSrc, /isAdmin\s*\?/);
    assert.match(routingSrc, /matchAppRoute/);
    assert.equal(matchAppRoute('/admin', '', '').view, 'admin');
    assert.equal(resolveSeoMetadata({ activeView: 'admin' }).robots, 'noindex, nofollow');
  });

  it('élimine les ReferenceError (uid, isLocal, BarChart3, globalRating) et l UID codé en dur', () => {
    const healthSrc = fs.readFileSync('src/components/espace-client/dashboard/GlobalHealthStats.jsx', 'utf8');
    const rhythmsSrc = fs.readFileSync('src/components/espace-client/dashboard/HealthRhythmsModal.jsx', 'utf8');
    const choreosSrc = fs.readFileSync('src/components/espace-client/dashboard/HealthChoreosModal.jsx', 'utf8');
    const assocModalSrc = fs.readFileSync('src/components/admin/AssociationModal.jsx', 'utf8');
    const assocSummarySrc = fs.readFileSync('src/components/admin/AssociationCreatedSummary.jsx', 'utf8');
    const concoursSrc = fs.readFileSync('src/components/admin/AdminConcours.jsx', 'utf8');
    const reviewSrc = fs.readFileSync('src/components/espace-client/LeaveReviewModal.jsx', 'utf8');

    assert.doesNotMatch(healthSrc, /iA0SweEHyOPzAPGIDVZdeKAV2mk1/);
    assert.match(healthSrc, /<HealthRhythmsModal\b/);
    assert.match(healthSrc, /<HealthChoreosModal\b/);
    assert.doesNotMatch(rhythmsSrc, /ownerId === uid\b/);
    assert.doesNotMatch(choreosSrc, /ownerId === uid\b/);
    assert.match(rhythmsSrc, /currentUid/);
    assert.match(choreosSrc, /currentUid/);

    assert.doesNotMatch(assocModalSrc, /\bisLocal\s*\?/);
    assert.match(assocModalSrc, /<AssociationCreatedSummary\b/);
    assert.match(assocSummarySrc, /isLocalEnvironment\(\)/);

    assert.match(concoursSrc, /import\s*\{[^}]*\bBarChart3\b[^}]*\}\s*from\s*'lucide-react'/);
    assert.match(reviewSrc, /const globalRating = Math\.round\(/);
    assert.doesNotMatch(reviewSrc, /\{\(\(\) => \{\s*const globalRating/);
  });

  it('neutralise les Cloud Functions inexistantes et supprime les fichiers morts', () => {
    const cartSrc = fs.readFileSync('src/components/shop/CartDrawer.jsx', 'utf8');
    const authSrc = fs.readFileSync('src/context/AuthContext.jsx', 'utf8');

    assert.doesNotMatch(cartSrc, /createStripeCheckoutSession/);
    assert.doesNotMatch(cartSrc, /unlockedPacks/);
    assert.match(cartSrc, /equiper-mon-groupe/);
    assert.doesNotMatch(authSrc, /provisionNewMestre/);
    assert.match(authSrc, /isUnprovisioned:\s*true/);

    assert.equal(fs.existsSync('src/check_db.js'), false);
    assert.equal(fs.existsSync('src/utils/permissions.js'), false);
  });

  it('fournit une texture papier légère public/assets/texture.png', () => {
    assert.equal(fs.existsSync('public/assets/texture.png'), true);
    const stat = fs.statSync('public/assets/texture.png');
    assert.ok(stat.size > 500 && stat.size < 25000, `Taille texture.png hors plage : ${stat.size} octets`);
  });
});
