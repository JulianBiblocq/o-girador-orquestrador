import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { resolveUserAvatarUrl, resolveUserInitials } from '../userAvatarResolver.js';

describe('userAvatarResolver — priorité SSOT Organizador > Google Auth', () => {
  it('priorise userData.photoURL (Organizador) sur currentUser.photoURL (Google)', () => {
    const organizadorUrl = 'https://firebasestorage.googleapis.com/v0/b/o-girador/o/trombi.jpg';
    const googleUrl = 'https://lh3.googleusercontent.com/a/google-avatar';

    const resolved = resolveUserAvatarUrl(
      { photoURL: organizadorUrl, avatarUrl: 'https://example.com/alt.jpg' },
      { photoURL: googleUrl }
    );

    assert.equal(resolved, organizadorUrl);
  });

  it('respecte strictement la chaîne de repli photoURL > avatarUrl > photoUrl > auth.photoURL > null', () => {
    assert.equal(
      resolveUserAvatarUrl(
        { photoURL: '   ', avatarUrl: 'https://example.com/avatar.png', photoUrl: 'https://example.com/old.png' },
        { photoURL: 'https://lh3.googleusercontent.com/a/google' }
      ),
      'https://example.com/avatar.png'
    );

    assert.equal(
      resolveUserAvatarUrl(
        { photoUrl: 'https://example.com/legacy-case.png' },
        { photoURL: 'https://lh3.googleusercontent.com/a/google' }
      ),
      'https://example.com/legacy-case.png'
    );

    assert.equal(
      resolveUserAvatarUrl(
        { photoURL: '' },
        { photoURL: 'https://lh3.googleusercontent.com/a/google' }
      ),
      'https://lh3.googleusercontent.com/a/google'
    );

    assert.equal(resolveUserAvatarUrl(null, null), null);
    assert.equal(resolveUserAvatarUrl({ photoURL: '  ' }, { photoURL: '' }), null);
  });

  it('calcule proprement les initiales de repli', () => {
    assert.equal(resolveUserInitials({ prenom: 'Severino', nom: 'Silva' }, null), 'SS');
    assert.equal(resolveUserInitials({ displayName: 'Ana Maria Costa' }, null), 'AC');
    assert.equal(resolveUserInitials(null, { displayName: 'Mestre' }), 'M');
    assert.equal(resolveUserInitials(null, { email: 'batuque@o-girador.com' }), 'B');
    assert.equal(resolveUserInitials(null, null), '');
  });
});
