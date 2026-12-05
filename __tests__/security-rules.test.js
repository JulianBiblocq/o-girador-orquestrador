// __tests__/security-rules.test.js
import { describe, it, beforeAll, afterAll, beforeEach } from 'vitest';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

let testEnv;

beforeAll(async () => {
  testEnv = await initializeTestEnvironment({
    projectId: 'o-girador-7828c',
    firestore: {
      rules: fs.readFileSync(path.resolve(rootDir, 'firestore.rules'), 'utf8'),
      host: '127.0.0.1',
      port: 8080
    },
    storage: {
      rules: fs.readFileSync(path.resolve(rootDir, 'storage.rules'), 'utf8'),
      host: '127.0.0.1',
      port: 9199
    }
  });
});

afterAll(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

beforeEach(async () => {
  if (testEnv) {
    await testEnv.clearFirestore();
    await testEnv.clearStorage();
  }
});

describe('Sécurité Storage — Anti-Shadowing & Safe Delete', () => {
  it('Interdit la lecture publique des justificatifs de frais (expenses)', async () => {
    const unauthStorage = testEnv.unauthenticatedContext().storage();
    const expenseRef = unauthStorage.ref('associations/asso-123/expenses/facture.pdf');
    await assertFails(expenseRef.getDownloadURL());
  });

  it('Autorise la lecture publique des fichiers vitrine généraux', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const storage = context.storage();
      await storage.ref('associations/asso-123/logo.png').putString('image content');
    });
    const unauthStorage = testEnv.unauthenticatedContext().storage();
    const logoRef = unauthStorage.ref('associations/asso-123/logo.png');
    await assertSucceeds(logoRef.getDownloadURL());
  });

  it('Autorise la suppression (delete) sans blocage 403 lié à request.resource.size', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const storage = context.storage();
      await storage.ref('bounces/projet_audio.webm').putString('audio content');
    });
    const authStorage = testEnv.authenticatedContext('user_mestre', { role: 'mestre' }).storage();
    const bounceRef = authStorage.ref('bounces/projet_audio.webm');
    await assertSucceeds(bounceRef.delete());
  });
});

describe('Sécurité Firestore — Isolation Multi-Tenant & Événements', () => {
  beforeEach(async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await db.doc('users/user_alpha').set({ groupId: 'samambaia', role: 'membre' });
      await db.doc('users/user_beta').set({ groupId: 'cordao', role: 'membre' });
      await db.doc('events/event_1').set({ groupId: 'samambaia', title: 'Répétition' });
    });
  });

  it("Interdit la lecture des données d'une autre association", async () => {
    const userBetaDb = testEnv.authenticatedContext('user_beta').firestore();
    const docRef = userBetaDb.doc('events/event_1');
    await assertFails(docRef.get());
  });

  it('Autorise la consultation pour les membres du même groupe', async () => {
    const userAlphaDb = testEnv.authenticatedContext('user_alpha').firestore();
    const docRef = userAlphaDb.doc('events/event_1');
    await assertSucceeds(docRef.get());
  });

  it("Refuse à un membre de modifier des champs administratifs d'un événement", async () => {
    const userAlphaDb = testEnv.authenticatedContext('user_alpha').firestore();
    const docRef = userAlphaDb.doc('events/event_1');
    await assertFails(docRef.update({ budgetPrevisionnel: 5000 }));
  });

  it("Autorise un utilisateur à lire son propre profil sans restriction (règle d'or)", async () => {
    const userBetaDb = testEnv.authenticatedContext('user_beta').firestore();
    const selfDoc = userBetaDb.doc('users/user_beta');
    await assertSucceeds(selfDoc.get());
  });

  it("Interdit à un utilisateur de modifier son propre rôle", async () => {
    const userBetaDb = testEnv.authenticatedContext('user_beta').firestore();
    const selfDoc = userBetaDb.doc('users/user_beta');
    await assertFails(selfDoc.update({ role: 'admin' }));
  });

  it("Autorise la création de son profil avec paymentStatus 'unpaid' ou 'paid'", async () => {
    const userNew1Db = testEnv.authenticatedContext('user_new1', { email: 'new1@example.com' }).firestore();
    await assertSucceeds(userNew1Db.doc('users/user_new1').set({
      role: 'membre',
      paymentStatus: 'paid',
      statutActuel: 'active',
      tags: []
    }));

    const userNew2Db = testEnv.authenticatedContext('user_new2', { email: 'new2@example.com' }).firestore();
    await assertSucceeds(userNew2Db.doc('users/user_new2').set({
      role: 'membre',
      paymentStatus: 'unpaid',
      statutActuel: 'active',
      tags: []
    }));

    const userNew3Db = testEnv.authenticatedContext('user_new3', { email: 'new3@example.com' }).firestore();
    await assertFails(userNew3Db.doc('users/user_new3').set({
      role: 'membre',
      paymentStatus: 'exempted',
      statutActuel: 'active',
      tags: []
    }));
  });

  it("Interdit à un membre de modifier son propre paymentStatus sur update", async () => {
    const userBetaDb = testEnv.authenticatedContext('user_beta').firestore();
    const selfDoc = userBetaDb.doc('users/user_beta');
    await assertFails(selfDoc.update({ paymentStatus: 'paid' }));
  });

  it("Autorise un membre à sauvegarder muteGroups, lateralite et preferences sur son profil (/users/{userId})", async () => {
    const userBetaDb = testEnv.authenticatedContext('user_beta').firestore();
    const selfDoc = userBetaDb.doc('users/user_beta');

    // 1. Sauvegarde via update()
    await assertSucceeds(selfDoc.update({
      muteGroups: {
        'maracatu-preset-1': ['alfaia_grava', 'agogo']
      },
      lateralite: 'gauche'
    }));

    // 2. Sauvegarde via setDoc(..., { merge: true })
    await assertSucceeds(selfDoc.set({
      muteGroups: {
        'maracatu-preset-1': ['alfaia_grava', 'agogo'],
        'samba-reggae': ['surdo_1']
      }
    }, { merge: true }));
  });

  it("Sas pending_payments : autorise le membre propriétaire de l'email à lire et purger son entrée", async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await db.doc('pending_payments/adherent@example.com').set({
        amountEuros: 120,
        payerEmail: 'adherent@example.com'
      });
    });

    const userDb = testEnv.authenticatedContext('user_adherent', { email: 'adherent@example.com' }).firestore();
    const pendingRef = userDb.doc('pending_payments/adherent@example.com');
    await assertSucceeds(pendingRef.get());
    await assertSucceeds(pendingRef.delete());
  });

  it("Sas pending_payments : interdit à un membre de créer ou modifier dans le sas", async () => {
    const userDb = testEnv.authenticatedContext('user_adherent', { email: 'adherent@example.com' }).firestore();
    const pendingRef = userDb.doc('pending_payments/adherent@example.com');
    await assertFails(pendingRef.set({ amountEuros: 0 }));
  });

  it("Sas pending_payments : interdit à un tiers de lire ou supprimer l'entrée d'un autre membre", async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore();
      await db.doc('pending_payments/target@example.com').set({ amountEuros: 50 });
    });

    const hackerDb = testEnv.authenticatedContext('user_hacker', { email: 'hacker@example.com' }).firestore();
    const pendingRef = hackerDb.doc('pending_payments/target@example.com');
    await assertFails(pendingRef.get());
    await assertFails(pendingRef.delete());
  });

  describe('Porte-Voix (Forum & Canaux) — Déblocage adhérents standards', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        // Membre sans badge ni tags (auteur du sujet)
        await db.doc('users/user_standard').set({
          groupId: 'samambaia',
          role: 'membre'
        });
        // Autre membre du même groupe (non-auteur)
        await db.doc('users/user_colleague').set({
          groupId: 'samambaia',
          role: 'membre'
        });
        // Membre d'une autre asso
        await db.doc('users/user_other_asso').set({
          groupId: 'autre_asso',
          role: 'membre'
        });
        // Canaux
        await db.doc('forum_channels/chan_public').set({
          groupId: 'samambaia',
          title: 'Général',
          readRoles: ['all']
        });
        await db.doc('forum_channels/chan_no_roles').set({
          groupId: 'samambaia',
          title: 'Discussion libre'
        });
        await db.doc('forum_channels/chan_restricted').set({
          groupId: 'samambaia',
          title: 'Bureau',
          readRoles: ['Bureau', 'Admin']
        });
        // Sujet existant
        await db.doc('forum/thread_1').set({
          groupId: 'samambaia',
          channelId: 'chan_public',
          authorId: 'user_standard',
          titre: 'Premier sujet',
          reponses: []
        });
      });
    });

    it('Autorise un adhérent sans tag à lire un canal avec readRoles [all]', async () => {
      const db = testEnv.authenticatedContext('user_standard').firestore();
      await assertSucceeds(db.doc('forum_channels/chan_public').get());
    });

    it('Autorise un adhérent sans tag à lire un canal sans propriété readRoles', async () => {
      const db = testEnv.authenticatedContext('user_standard').firestore();
      await assertSucceeds(db.doc('forum_channels/chan_no_roles').get());
    });

    it('Interdit la lecture d un canal restreint à un adhérent sans tag', async () => {
      const db = testEnv.authenticatedContext('user_standard').firestore();
      await assertFails(db.doc('forum_channels/chan_restricted').get());
    });

    it('Interdit la lecture d un canal à un utilisateur d un autre groupe', async () => {
      const db = testEnv.authenticatedContext('user_other_asso').firestore();
      await assertFails(db.doc('forum_channels/chan_public').get());
    });

    it('Autorise un membre à poster une réponse et mettre à jour les métadonnées de discussion', async () => {
      const db = testEnv.authenticatedContext('user_standard').firestore();
      await assertSucceeds(db.doc('forum/thread_1').update({
        reponses: [{ message: 'Super!', authorId: 'user_standard' }],
        derniereModification: '2026-10-03T10:00:00Z',
        dernierMessage: 'Super!',
        dernierAuteur: 'Standard User',
        dernierAuteurId: 'user_standard',
        nombreReponses: 1,
        reactions: { '👍': ['user_standard'] }
      }));
    });

    it('Interdit la mise à jour de champs administratifs non autorisés par un membre', async () => {
      const db = testEnv.authenticatedContext('user_colleague').firestore();
      await assertFails(db.doc('forum/thread_1').update({
        isPinned: true
      }));
    });

    it('Autorise la création de sujet par l auteur dans son groupe', async () => {
      const db = testEnv.authenticatedContext('user_standard').firestore();
      await assertSucceeds(db.doc('forum/thread_new').set({
        authorId: 'user_standard',
        groupId: 'samambaia',
        channelId: 'chan_public',
        titre: 'Nouveau sujet'
      }));
    });
  });

  describe('Paramètres Vitrine & Globaux (settings/{settingId})', () => {
    it('Autorise la lecture publique du document settings/hub_display pour les visiteurs', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('settings/hub_display').set({
          showPricing: false,
          showAddons: false,
          showTutorials: false
        });
      });

      const unauthDb = testEnv.unauthenticatedContext().firestore();
      await assertSucceeds(unauthDb.doc('settings/hub_display').get());
    });

    it('Interdit l\'écriture sur settings/hub_display à un utilisateur non authentifié', async () => {
      const unauthDb = testEnv.unauthenticatedContext().firestore();
      await assertFails(unauthDb.doc('settings/hub_display').set({ showPricing: true }));
    });

    it('Interdit l\'écriture sur settings/hub_display à un membre standard sans rôle admin', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/simple_user').set({
          role: 'membre',
          groupId: 'samambaia'
        });
      });

      const userDb = testEnv.authenticatedContext('simple_user').firestore();
      await assertFails(userDb.doc('settings/hub_display').set({ showPricing: true }));
    });

    it('Autorise l\'administrateur système à écrire sur settings/hub_display', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/sys_admin').set({
          role: 'super-admin',
          isSystemAdmin: true,
          groupId: 'samambaia'
        });
      });

      const adminDb = testEnv.authenticatedContext('sys_admin', { isSystemAdmin: true }).firestore();
      await assertSucceeds(adminDb.doc('settings/hub_display').set({
        showPricing: true,
        showAddons: true,
        showTutorials: false
      }));
    });
  });

  describe('Cantador & Vocal Lab (toada_packs/{packId})', () => {
    it('Autorise la lecture publique des packs de toadas', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('toada_packs/pack_boi_bumba').set({
          title: 'Toadas Traditionnelles Boi Bumbá',
          visibility: 'public'
        });
      });

      const unauthDb = testEnv.unauthenticatedContext().firestore();
      await assertSucceeds(unauthDb.doc('toada_packs/pack_boi_bumba').get());
    });

    it('Interdit la création de pack à un membre standard', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/standard_singer').set({
          role: 'membre',
          groupId: 'samambaia'
        });
      });

      const memberDb = testEnv.authenticatedContext('standard_singer').firestore();
      await assertFails(memberDb.doc('toada_packs/pack_new').set({
        title: 'Chant illégal'
      }));
    });

    it('Autorise la création et mise à jour de pack par un Mestre ou Admin', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/mestre_singer').set({
          role: 'mestre',
          groupId: 'samambaia'
        });
      });

      const mestreDb = testEnv.authenticatedContext('mestre_singer').firestore();
      await assertSucceeds(mestreDb.doc('toada_packs/pack_cordel').set({
        title: 'Packs Cantoria Cordel',
        groupId: 'samambaia'
      }));
    });
  });

  describe('Mestres à l\'essai & Période de grâce (Chantier 2)', () => {
    it('Autorise un mestre à l\'essai actif à créer un preset', async () => {
      const futureMs = Date.now() + 1000 * 60 * 60 * 24 * 14; // +14 jours
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/trial_active_mestre').set({
          role: 'mestre',
          groupId: 'demo_group',
          isTrial: true,
          trialEndDateMs: futureMs
        });
      });

      const mestreDb = testEnv.authenticatedContext('trial_active_mestre').firestore();
      await assertSucceeds(mestreDb.doc('presets/trial_preset_1').set({
        name: 'Baianá Démo',
        ownerId: 'trial_active_mestre',
        groupId: 'demo_group'
      }));
    });

    it('Interdit la création d\'un preset quand la période d\'essai est expirée', async () => {
      const pastMs = Date.now() - 1000 * 60 * 60 * 24; // -1 jour
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/trial_expired_mestre').set({
          role: 'mestre',
          groupId: 'demo_group',
          isTrial: true,
          trialEndDateMs: pastMs
        });
      });

      const mestreDb = testEnv.authenticatedContext('trial_expired_mestre').firestore();
      await assertFails(mestreDb.doc('presets/trial_preset_expired').set({
        name: 'Preset Bloqué',
        ownerId: 'trial_expired_mestre',
        groupId: 'demo_group'
      }));
    });
  });

  describe('Sécurité Porte-Voix — Édition de messages (Groupes, MP, Forum)', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        // Utilisateurs de test
        await db.doc('users/member_sender').set({ groupId: 'samambaia', role: 'membre' });
        await db.doc('users/member_reader').set({ groupId: 'samambaia', role: 'membre' });
        await db.doc('users/member_intruder').set({ groupId: 'cordao', role: 'membre' });

        // Message de groupe (conversation_messages)
        await db.doc('conversation_messages/msg_group_1').set({
          conversationId: 'conv_123',
          groupId: 'samambaia',
          senderId: 'member_sender',
          participantIds: ['member_sender', 'member_reader'],
          content: 'Message original groupe',
          timestamp: new Date().toISOString()
        });

        // Message privé legacy (private_messages)
        await db.doc('private_messages/msg_pm_1').set({
          senderId: 'member_sender',
          recipientId: 'member_reader',
          content: 'Message original PM',
          timestamp: new Date().toISOString()
        });

        // Fil de discussion de salon (forum)
        await db.doc('forum/thread_1').set({
          groupId: 'samambaia',
          authorId: 'member_sender',
          titre: 'Discussion générale',
          reponses: [
            { auteurId: 'member_sender', message: 'Première réponse', date: new Date().toISOString() }
          ]
        });
      });
    });

    it('Autorise l\'auteur à modifier son message de groupe (conversation_messages)', async () => {
      const senderDb = testEnv.authenticatedContext('member_sender').firestore();
      await assertSucceeds(senderDb.doc('conversation_messages/msg_group_1').update({
        content: 'Message modifié avec succès',
        isEdited: true,
        editedAt: new Date().toISOString()
      }));
    });

    it('Interdit à un participant non-auteur de modifier le texte d\'un message de groupe', async () => {
      const readerDb = testEnv.authenticatedContext('member_reader').firestore();
      await assertFails(readerDb.doc('conversation_messages/msg_group_1').update({
        content: 'Piratage de texte',
        isEdited: true
      }));
    });

    it('Autorise un autre participant à interagir (réactions, readBy) sur un message de groupe', async () => {
      const readerDb = testEnv.authenticatedContext('member_reader').firestore();
      await assertSucceeds(readerDb.doc('conversation_messages/msg_group_1').update({
        reactions: { '👍': ['member_reader'] }
      }));
    });

    it('Autorise l\'auteur à modifier son message privé (private_messages)', async () => {
      const senderDb = testEnv.authenticatedContext('member_sender').firestore();
      await assertSucceeds(senderDb.doc('private_messages/msg_pm_1').update({
        content: 'PM modifié avec succès',
        isEdited: true,
        editedAt: new Date().toISOString()
      }));
    });

    it('Interdit au destinataire de modifier le contenu du message privé de l\'expéditeur', async () => {
      const readerDb = testEnv.authenticatedContext('member_reader').firestore();
      await assertFails(readerDb.doc('private_messages/msg_pm_1').update({
        content: 'Faux message édité par le lecteur'
      }));
    });

    it('Autorise la mise à jour des réponses d\'une discussion forum par les membres du même groupe', async () => {
      const senderDb = testEnv.authenticatedContext('member_sender').firestore();
      await assertSucceeds(senderDb.doc('forum/thread_1').update({
        reponses: [
          { auteurId: 'member_sender', message: 'Réponse éditée', isEdited: true, editedAt: new Date().toISOString() }
        ],
        derniereModification: new Date().toISOString()
      }));
    });
  });

  describe('Phase B2 — Durcissement Multi-Tenant (/users, /documents, /toada_packs & Storage)', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('associations/samambaia').set({ nom: 'Samambaia', groupId: 'samambaia' });
        await db.doc('associations/cordao').set({ nom: 'Cordão', groupId: 'cordao' });

        await db.doc('users/mestre_sam').set({ groupId: 'samambaia', role: 'mestre' });
        await db.doc('users/membre_sam').set({ groupId: 'samambaia', role: 'membre' });
        await db.doc('users/mestre_cordao').set({ groupId: 'cordao', role: 'mestre' });
        await db.doc('users/membre_cordao').set({ groupId: 'cordao', role: 'membre' });

        await db.doc('documents/doc_private_sam').set({
          groupId: 'samambaia',
          titre: 'CR CA Interne',
          isPublic: false
        });
        await db.doc('documents/doc_vitrine_sam').set({
          groupId: 'samambaia',
          titre: 'Dossier Presse Vitrine',
          showInVitrine: true
        });
        await db.doc('toada_packs/pack_sam').set({
          title: 'Baque Luanda',
          groupId: 'samambaia'
        });

        const st = context.storage();
        await st.ref('associations/samambaia/expenses/note_1.pdf').putString('pdf');
        await st.ref('documents/samambaia/varal_interne.pdf').putString('pdf');
        await st.ref('transactions/samambaia/releve.pdf').putString('pdf');
        await st.ref('orders/samambaia/bon_commande.pdf').putString('pdf');
        await st.ref('vocalRecordings/pack_sam_voix1.wav').putString('wav');
      });
    });

    it("Interdit l'auto-attribution active de 'samambaia' ou d'une asso existante sur create et update (/users)", async () => {
      const spoofCreateDb = testEnv.authenticatedContext('spoof_user_1', { email: 'spoof1@example.com' }).firestore();
      await assertFails(spoofCreateDb.doc('users/spoof_user_1').set({
        role: 'membre',
        groupId: 'samambaia',
        statutActuel: 'active'
      }));

      const spoofCordaoDb = testEnv.authenticatedContext('spoof_user_2', { email: 'spoof2@example.com' }).firestore();
      await assertFails(spoofCordaoDb.doc('users/spoof_user_2').set({
        role: 'membre',
        groupId: 'cordao',
        statutActuel: 'active'
      }));

      const cordaoMemberDb = testEnv.authenticatedContext('membre_cordao').firestore();
      await assertFails(cordaoMemberDb.doc('users/membre_cordao').update({
        groupId: 'samambaia'
      }));
    });

    it("Autorise le sas d'onboarding en attente (isNew=true, statutActuel='pending') sans accès prématuré aux données privées", async () => {
      const applicantDb = testEnv.authenticatedContext('applicant_1', { email: 'newbie@example.com' }).firestore();
      await assertSucceeds(applicantDb.doc('users/applicant_1').set({
        role: 'membre',
        groupId: 'samambaia',
        onboardingCompleted: true,
        isNew: true,
        status: 'pending',
        statutActuel: 'pending',
        tags: []
      }));
      await assertFails(applicantDb.doc('documents/doc_private_sam').get());
    });

    it('Cloisonne /documents par groupId tout en préservant les documents vitrine publics (Mostrador)', async () => {
      const unauthDb = testEnv.unauthenticatedContext().firestore();
      const cordaoDb = testEnv.authenticatedContext('membre_cordao').firestore();
      const cordaoMestreDb = testEnv.authenticatedContext('mestre_cordao').firestore();
      const samMemberDb = testEnv.authenticatedContext('membre_sam').firestore();
      const samMestreDb = testEnv.authenticatedContext('mestre_sam').firestore();

      await assertFails(unauthDb.doc('documents/doc_private_sam').get());
      await assertFails(cordaoDb.doc('documents/doc_private_sam').get());
      await assertFails(cordaoMestreDb.doc('documents/doc_private_sam').update({ titre: 'Sabotage' }));
      await assertFails(cordaoMestreDb.doc('documents/doc_spoof').set({ groupId: 'samambaia', titre: 'Faux Doc' }));

      await assertSucceeds(unauthDb.doc('documents/doc_vitrine_sam').get());
      await assertSucceeds(samMemberDb.doc('documents/doc_private_sam').get());
      await assertSucceeds(samMestreDb.doc('documents/doc_private_sam').update({ titre: 'CR CA Validé' }));
    });

    it('Cloisonne create/update/delete sur /toada_packs au même groupId tout en gardant la lecture publique', async () => {
      const unauthDb = testEnv.unauthenticatedContext().firestore();
      const cordaoMestreDb = testEnv.authenticatedContext('mestre_cordao').firestore();
      const samMestreDb = testEnv.authenticatedContext('mestre_sam').firestore();

      await assertSucceeds(unauthDb.doc('toada_packs/pack_sam').get());
      await assertFails(cordaoMestreDb.doc('toada_packs/pack_sam').update({ title: 'Piratage' }));
      await assertFails(cordaoMestreDb.doc('toada_packs/pack_sam').delete());
      await assertFails(cordaoMestreDb.doc('toada_packs/pack_forged').set({ title: 'Faux Pack', groupId: 'samambaia' }));

      await assertSucceeds(samMestreDb.doc('toada_packs/pack_sam').update({ title: 'Baque Luanda v2' }));
    });

    it('Cloisonne Storage (/expenses, /documents, /transactions, /orders) par groupId et garde vocalRecordings public', async () => {
      const unauthSt = testEnv.unauthenticatedContext().storage();
      const cordaoSt = testEnv.authenticatedContext('membre_cordao').storage();
      const samSt = testEnv.authenticatedContext('membre_sam').storage();

      await assertSucceeds(unauthSt.ref('vocalRecordings/pack_sam_voix1.wav').getDownloadURL());

      await assertFails(cordaoSt.ref('associations/samambaia/expenses/note_1.pdf').getDownloadURL());
      await assertFails(cordaoSt.ref('documents/samambaia/varal_interne.pdf').getDownloadURL());
      await assertFails(cordaoSt.ref('transactions/samambaia/releve.pdf').getDownloadURL());
      await assertFails(cordaoSt.ref('orders/samambaia/bon_commande.pdf').getDownloadURL());
      await assertFails(cordaoSt.ref('documents/samambaia/intrusion.pdf').putString('hack'));

      await assertSucceeds(samSt.ref('associations/samambaia/expenses/note_1.pdf').getDownloadURL());
      await assertSucceeds(samSt.ref('documents/samambaia/varal_interne.pdf').getDownloadURL());
      await assertSucceeds(samSt.ref('transactions/samambaia/releve.pdf').getDownloadURL());
      await assertSucceeds(samSt.ref('orders/samambaia/bon_commande.pdf').getDownloadURL());
    });

    it("Débloque l'envoi d'images Porte-Voix (iOS HEIC, MIME vide, casse Samambaia, résidu isNew sur membre validé) tout en bloquant le sas pending et les archivés", async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        // Profil type Amandine Fustec (iOS, groupId 'Samambaia' avec majuscule, sans custom claims)
        await db.doc('users/amandine_ios').set({
          groupId: 'Samambaia',
          mestreId: 'iA0SweEHyOPzAPGIDVZdeKAV2mk1',
          role: 'membre',
          statutActuel: 'active',
          onboardingCompleted: true,
          paymentStatus: 'exempted'
        });
        // Membre validé conservant un résidu isNew: true ou status: 'pending'
        await db.doc('users/validated_with_isnew').set({
          groupId: 'Samambaia',
          role: 'membre',
          isNew: true,
          status: 'pending',
          statutActuel: 'active',
          onboardingCompleted: true,
          paymentStatus: 'paid'
        });
        // Candidat non validé dans le sas d'onboarding
        await db.doc('users/sas_pending_user').set({
          groupId: 'Samambaia',
          role: 'membre',
          isNew: true,
          status: 'pending',
          statutActuel: 'pending',
          onboardingCompleted: true
        });
        // Ancien membre archivé
        await db.doc('users/archived_member').set({
          groupId: 'Samambaia',
          role: 'membre',
          statutActuel: 'archived',
          onboardingCompleted: true
        });
        await db.doc('forum/thread_anim').set({
          groupId: 'Samambaia',
          channelId: 'Samambaia_general',
          auteurId: 'mestre_sam',
          titre: 'Animations avec le public',
          reponses: []
        });
      });

      const amandineSt = testEnv.authenticatedContext('amandine_ios').storage();
      const amandineDb = testEnv.authenticatedContext('amandine_ios').firestore();
      const residualSt = testEnv.authenticatedContext('validated_with_isnew').storage();
      const residualDb = testEnv.authenticatedContext('validated_with_isnew').firestore();
      const sasSt = testEnv.authenticatedContext('sas_pending_user').storage();
      const archivedSt = testEnv.authenticatedContext('archived_member').storage();

      // 1. iOS WebP, HEIC et contentType vide / octet-stream sous documents/Samambaia/forum/ et forum_images/
      await assertSucceeds(
        amandineSt.ref('documents/Samambaia/forum/1795682820_IMG_1234.webp').putString('webpdata', 'raw', { contentType: 'image/webp' })
      );
      await assertSucceeds(
        amandineSt.ref('documents/Samambaia/forum/1795682821_IMG_1235.HEIC').putString('heicdata', 'raw', { contentType: 'image/heic' })
      );
      await assertSucceeds(
        amandineSt.ref('documents/Samambaia/forum/1795682822_IMG_1236.HEIC').putString('heicempty', 'raw', { contentType: '' })
      );
      await assertSucceeds(
        amandineSt.ref('forum_images/Samambaia/1795682823_IMG_1237.HEIC').putString('heicforum', 'raw', { contentType: 'application/octet-stream' })
      );

      // 2. Réponse Forum avec image + sondage (nbReponses / derniereReponse)
      await assertSucceeds(amandineDb.doc('forum/thread_anim').update({
        reponses: [{ auteurId: 'amandine_ios', message: '<img src="https://example.com/photo.webp"><p>Super idée !</p>' }],
        derniereModification: '2026-11-26T08:47:04.000Z',
        nbReponses: 1,
        derniereReponse: '2026-11-26T08:47:04.000Z'
      }));

      // 3. Membre validé avec résidu isNew: true / status: 'pending' débloqué sur Storage et Forum
      await assertSucceeds(
        residualSt.ref('documents/Samambaia/forum/1795682824_photo.jpg').putString('jpgdata', 'raw', { contentType: 'image/jpeg' })
      );
      await assertSucceeds(residualDb.doc('forum/thread_anim').update({
        reponses: [{ auteurId: 'validated_with_isnew', message: '<p>Présent !</p>' }],
        derniereModification: '2026-11-26T08:48:00.000Z'
      }));

      // 4. Sas pending et compte archivé toujours strictement bloqués sur Storage
      await assertFails(
        sasSt.ref('documents/Samambaia/forum/intrusion.jpg').putString('hack', 'raw', { contentType: 'image/jpeg' })
      );
      await assertFails(
        archivedSt.ref('documents/Samambaia/forum/intrusion_arch.jpg').putString('hack', 'raw', { contentType: 'image/jpeg' })
      );
    });
  });

  describe('Sequenciador — Sanctuarisation des créations du Mestre face aux co-auteurs (canWriteSequenciador)', () => {
    const SEQUENCIADOR_COLLECTIONS = ['presets', 'sections', 'patterns', 'exercises', 'balancos', 'dispositions'];

    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/mestre_baque').set({
          groupId: 'maracatu_sol',
          role: 'mestre'
        });
        await db.doc('users/coauthor_1').set({
          groupId: 'maracatu_sol',
          mestreId: 'mestre_baque',
          role: 'eleve',
          canWriteSequenciador: true
        });
        await db.doc('users/coauthor_2').set({
          groupId: 'maracatu_sol',
          mestreId: 'mestre_baque',
          role: 'eleve',
          canWriteSequenciador: true
        });
        await db.doc('users/simple_eleve').set({
          groupId: 'maracatu_sol',
          mestreId: 'mestre_baque',
          role: 'eleve',
          canWriteSequenciador: false
        });
        await db.doc('users/other_mestre').set({
          groupId: 'autre_troupe',
          role: 'mestre'
        });

        for (const col of SEQUENCIADOR_COLLECTIONS) {
          await db.doc(`${col}/doc_mestre`).set({
            name: 'Baque Virado Officiel',
            ownerId: 'mestre_baque',
            mestreId: 'mestre_baque',
            groupId: 'maracatu_sol',
            visibility: 'group'
          });
          await db.doc(`${col}/doc_legacy_empty_owner`).set({
            name: 'Baque Ancien Sans Owner',
            ownerId: '',
            mestreId: 'mestre_baque',
            groupId: 'maracatu_sol',
            visibility: 'public'
          });
          await db.doc(`${col}/doc_coauthor_1`).set({
            name: 'Proposition Co-Auteur 1',
            ownerId: 'coauthor_1',
            mestreId: 'mestre_baque',
            groupId: 'maracatu_sol',
            visibility: 'group'
          });
        }
      });
    });

    it('Conserve la lecture catalogue intacte sur les 6 collections du Sequenciador', async () => {
      const unauthDb = testEnv.unauthenticatedContext().firestore();
      const eleveDb = testEnv.authenticatedContext('simple_eleve').firestore();

      for (const col of ['presets', 'sections', 'patterns', 'exercises']) {
        await assertSucceeds(unauthDb.doc(`${col}/doc_mestre`).get());
      }
      await assertSucceeds(unauthDb.doc('balancos/doc_legacy_empty_owner').get());
      await assertSucceeds(unauthDb.doc('dispositions/doc_legacy_empty_owner').get());
      await assertFails(unauthDb.doc('balancos/doc_mestre').get());
      await assertFails(unauthDb.doc('dispositions/doc_mestre').get());

      for (const col of SEQUENCIADOR_COLLECTIONS) {
        await assertSucceeds(eleveDb.doc(`${col}/doc_mestre`).get());
      }
    });

    it('Création : autorise le co-auteur sur ses créations de groupe, et le simple élève uniquement en visibilité private', async () => {
      const coauthorDb = testEnv.authenticatedContext('coauthor_1').firestore();
      const eleveDb = testEnv.authenticatedContext('simple_eleve').firestore();

      for (const col of SEQUENCIADOR_COLLECTIONS) {
        // Co-auteur : autorisé avec son propre ownerId dans son groupe
        await assertSucceeds(coauthorDb.doc(`${col}/new_coauthor`).set({
          name: 'Création Co-Auteur',
          ownerId: 'coauthor_1',
          groupId: 'maracatu_sol',
          visibility: 'group'
        }));

        // Co-auteur : refusé s'il usurpe l'ownerId du Mestre
        await assertFails(coauthorDb.doc(`${col}/spoof_mestre`).set({
          name: 'Usurpation Mestre',
          ownerId: 'mestre_baque',
          groupId: 'maracatu_sol',
          visibility: 'group'
        }));

        // Co-auteur : refusé s'il tente de publier dans un autre groupe
        await assertFails(coauthorDb.doc(`${col}/wrong_group`).set({
          name: 'Autre Groupe',
          ownerId: 'coauthor_1',
          groupId: 'autre_troupe',
          visibility: 'group'
        }));

        // Simple élève : refusé en visibilité de groupe, autorisé en visibilité private (sans groupId sur /presets)
        await assertFails(eleveDb.doc(`${col}/eleve_group_forbid`).set({
          name: 'Brouillon Public Interdit',
          ownerId: 'simple_eleve',
          groupId: 'maracatu_sol',
          visibility: 'group'
        }));
        if (col === 'presets') {
          await assertFails(eleveDb.doc(`${col}/eleve_private_with_group_forbid`).set({
            name: 'Brouillon Avec Groupe Interdit',
            ownerId: 'simple_eleve',
            groupId: 'maracatu_sol',
            visibility: 'private'
          }));
        }
        await assertSucceeds(eleveDb.doc(`${col}/eleve_private_ok`).set({
          name: 'Brouillon Personnel',
          ownerId: 'simple_eleve',
          groupId: col === 'presets' ? '' : 'maracatu_sol',
          visibility: 'private'
        }));
      }
    });

    it('Modification & Suppression : interdit à un co-auteur et à un membre d\'écraser ou supprimer un document du Mestre ou à ownerId vide', async () => {
      const coauthor1Db = testEnv.authenticatedContext('coauthor_1').firestore();
      const coauthor2Db = testEnv.authenticatedContext('coauthor_2').firestore();
      const eleveDb = testEnv.authenticatedContext('simple_eleve').firestore();

      for (const col of SEQUENCIADOR_COLLECTIONS) {
        // Sanctuarisation du document du Mestre face au co-auteur et au simple membre
        await assertFails(coauthor1Db.doc(`${col}/doc_mestre`).update({ name: 'Écrasement par Co-Auteur' }));
        await assertFails(coauthor1Db.doc(`${col}/doc_mestre`).delete());
        await assertFails(eleveDb.doc(`${col}/doc_mestre`).update({ name: 'Écrasement par Élève' }));
        await assertFails(eleveDb.doc(`${col}/doc_mestre`).delete());

        // Sanctuarisation des anciens documents à ownerId vide
        await assertFails(coauthor1Db.doc(`${col}/doc_legacy_empty_owner`).update({ name: 'Écrasement Legacy' }));
        await assertFails(coauthor1Db.doc(`${col}/doc_legacy_empty_owner`).delete());

        // Isolation entre co-auteurs : coauthor_2 ne peut ni modifier ni supprimer la création de coauthor_1
        await assertFails(coauthor2Db.doc(`${col}/doc_coauthor_1`).update({ name: 'Sabotage entre co-auteurs' }));
        await assertFails(coauthor2Db.doc(`${col}/doc_coauthor_1`).delete());
      }
    });

    it('Modification & Suppression : autorise le co-auteur sur ses propres créations et le Mestre sur tout son groupe', async () => {
      const coauthor1Db = testEnv.authenticatedContext('coauthor_1').firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_baque').firestore();
      const otherMestreDb = testEnv.authenticatedContext('other_mestre').firestore();

      for (const col of SEQUENCIADOR_COLLECTIONS) {
        // Le co-auteur modifie ses propres créations
        await assertSucceeds(coauthor1Db.doc(`${col}/doc_coauthor_1`).update({ name: 'Proposition Co-Auteur v2' }));

        // Le Mestre d'un autre groupe est bloqué
        await assertFails(otherMestreDb.doc(`${col}/doc_mestre`).update({ name: 'Intrusion inter-groupe' }));
        await assertFails(otherMestreDb.doc(`${col}/doc_mestre`).delete());

        // Le Mestre du groupe garde le contrôle total (ses créations, les legacy à ownerId vide, et celles des co-auteurs)
        await assertSucceeds(mestreDb.doc(`${col}/doc_mestre`).update({ name: 'Baque Virado v2' }));
        await assertSucceeds(mestreDb.doc(`${col}/doc_legacy_empty_owner`).update({ visibility: 'group' }));
        await assertSucceeds(mestreDb.doc(`${col}/doc_coauthor_1`).update({ visibility: 'public' }));

        // Suppression autorisée au créateur sur son propre doc, et au Mestre sur les docs du groupe
        await assertSucceeds(coauthor1Db.doc(`${col}/doc_coauthor_1`).delete());
        await assertSucceeds(mestreDb.doc(`${col}/doc_legacy_empty_owner`).delete());
      }
    });
  });

  describe('Étape 2 (v1.1.3) — safeLower anti-crash null, Super-Admin & isShowcase, Quotas Brouillons & Essai 7 collections', () => {
    const CREATIVE_COLLECTIONS = ['presets', 'patterns', 'sections', 'exercises', 'balancos', 'dispositions', 'toada_packs'];

    it('Anti-crash null.lower() & distinction create vs update/delete sur groupId null', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/free_null_group').set({
          role: 'eleve',
          groupId: null
        });
        await db.doc('users/mestre_null_group').set({
          role: 'mestre',
          groupId: null
        });
        await db.doc('users/mestre_cordao').set({
          role: 'mestre',
          groupId: 'cordao'
        });
        await db.doc('events/event_sam').set({
          groupId: 'samambaia',
          title: 'Répétition Samambaia'
        });
        await db.doc('documents/doc_null_group').set({
          groupId: null,
          titre: 'Brouillon sans groupe',
          isPublic: false
        });
        await db.doc('presets/preset_null_group').set({
          name: 'Brouillon Solo',
          ownerId: 'free_null_group',
          groupId: null,
          mestreId: null,
          visibility: 'private'
        });
      });

      const freeNullDb = testEnv.authenticatedContext('free_null_group').firestore();
      const mestreNullDb = testEnv.authenticatedContext('mestre_null_group').firestore();
      const cordaoMestreDb = testEnv.authenticatedContext('mestre_cordao').firestore();

      // Aucun crash sur évaluation de groupId: null (lecture refusée proprement sur autre groupe / doc privé)
      await assertFails(freeNullDb.doc('events/event_sam').get());
      await assertFails(freeNullDb.doc('documents/doc_null_group').get());

      // L'auteur avec groupId: null met à jour et lit son propre brouillon ayant groupId: null sans crash null.lower()
      await assertSucceeds(freeNullDb.doc('presets/preset_null_group').get());
      await assertSucceeds(freeNullDb.doc('presets/preset_null_group').update({ name: 'Brouillon Solo v2' }));
      await assertSucceeds(mestreNullDb.doc('presets/mestre_private_null').set({
        name: 'Brouillon Mestre Sans Groupe',
        ownerId: 'mestre_null_group',
        groupId: null,
        visibility: 'private'
      }));

      // Un Mestre d'un groupe A ne peut ni créer un preset usurpant un groupe B sur create (resource == null), ni écraser le brouillon privé sans groupe d'autrui
      await assertFails(cordaoMestreDb.doc('presets/spoof_sam').set({
        name: 'Usurpation Groupe Create',
        ownerId: 'mestre_cordao',
        groupId: 'samambaia',
        visibility: 'group'
      }));
      await assertFails(cordaoMestreDb.doc('presets/preset_null_group').update({ name: 'Piratage Brouillon Privé' }));
      await assertFails(cordaoMestreDb.doc('presets/preset_null_group').delete());
    });

    it('Super-Admin & Verrou isShowcase sur /presets/{presetId}', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/role_admin_user').set({ role: 'admin', groupId: null });
        await db.doc('users/mestre_standard').set({ role: 'mestre', groupId: 'maracatu_sol' });
        await db.doc('users/solo_premium').set({ role: 'eleve', isPremium: true, subscriptionStatus: 'active' });
        await db.doc('presets/mestre_existing').set({
          name: 'Baque du Groupe',
          ownerId: 'mestre_standard',
          groupId: 'maracatu_sol',
          visibility: 'public',
          isShowcase: false
        });
      });

      const hardcodedSuperAdminDb = testEnv.authenticatedContext('iA0SweEHyOPzAPGIDVZdeKAV2mk1').firestore();
      const roleAdminDb = testEnv.authenticatedContext('role_admin_user').firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_standard').firestore();
      const soloDb = testEnv.authenticatedContext('solo_premium').firestore();

      // Non-Super-Admin : interdiction de créer avec isShowcase == true ou de toucher à la clé isShowcase sur update
      await assertFails(mestreDb.doc('presets/forged_showcase_1').set({
        name: 'Fausse Vitrine Mestre',
        ownerId: 'mestre_standard',
        groupId: 'maracatu_sol',
        visibility: 'public',
        isShowcase: true
      }));
      await assertFails(soloDb.doc('presets/forged_showcase_2').set({
        name: 'Fausse Vitrine Solo',
        ownerId: 'solo_premium',
        groupId: null,
        visibility: 'public',
        isShowcase: true
      }));
      await assertFails(mestreDb.doc('presets/mestre_existing').update({ isShowcase: true }));

      // Super-Admin (UID officiel & role admin) : autorisé à créer, basculer isShowcase et supprimer sur les 7 collections
      await assertSucceeds(hardcodedSuperAdminDb.doc('presets/official_showcase').set({
        name: 'Baque Vitrine Découverte',
        ownerId: 'iA0SweEHyOPzAPGIDVZdeKAV2mk1',
        visibility: 'admin_global',
        isShowcase: true
      }));
      await assertSucceeds(roleAdminDb.doc('presets/mestre_existing').update({
        isShowcase: true,
        visibility: 'admin_global'
      }));
      await assertFails(mestreDb.doc('presets/mestre_existing').update({ isShowcase: false }));
      await assertSucceeds(mestreDb.doc('presets/mestre_existing').update({ name: 'Baque du Groupe Renommé' }));
    });

    it('Quotas Brouillons Privés vs Co-Auteurs & Abonnés Solo sur /presets/{presetId}', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/free_user').set({ role: 'visiteur' });
        await db.doc('users/solo_sub').set({ role: 'eleve', subscriptionStatus: 'active', isPremium: true });
        await db.doc('users/group_coauthor').set({
          role: 'eleve',
          groupId: 'nacao_aurora',
          canWriteSequenciador: true
        });
        await db.doc('presets/mestre_aurora').set({
          name: 'Hymne Officiel Aurora',
          ownerId: 'mestre_aurora_uid',
          groupId: 'nacao_aurora',
          visibility: 'mestre_group'
        });
      });

      const freeDb = testEnv.authenticatedContext('free_user').firestore();
      const soloDb = testEnv.authenticatedContext('solo_sub').firestore();
      const coauthorDb = testEnv.authenticatedContext('group_coauthor').firestore();

      // Inscrit gratuit : uniquement ownerId == uid, visibility == 'private', groupId vide/null, isShowcase != true
      await assertFails(freeDb.doc('presets/free_public').set({
        name: 'Tentative Publique',
        ownerId: 'free_user',
        groupId: null,
        visibility: 'public'
      }));
      await assertFails(freeDb.doc('presets/free_with_group').set({
        name: 'Tentative Groupe',
        ownerId: 'free_user',
        groupId: 'nacao_aurora',
        visibility: 'private'
      }));
      await assertSucceeds(freeDb.doc('presets/free_draft_1').set({
        name: 'Mon Brouillon 1',
        ownerId: 'free_user',
        groupId: null,
        visibility: 'private'
      }));
      // Interdiction d'escalader visibility ou groupId lors d'un update
      await assertFails(freeDb.doc('presets/free_draft_1').update({ visibility: 'public' }));
      await assertFails(freeDb.doc('presets/free_draft_1').update({ groupId: 'nacao_aurora' }));
      await assertSucceeds(freeDb.doc('presets/free_draft_1').update({ name: 'Mon Brouillon 1 Edité' }));

      // Abonné Solo actif : peut créer et mettre à jour ses presets publics/privés sans usurper un groupe tiers
      await assertSucceeds(soloDb.doc('presets/solo_pub_1').set({
        name: 'Création Solo Publique',
        ownerId: 'solo_sub',
        groupId: null,
        visibility: 'public'
      }));
      await assertSucceeds(soloDb.doc('presets/solo_pub_1').update({ name: 'Création Solo v2' }));
      await assertFails(soloDb.doc('presets/solo_spoof_group').set({
        name: 'Intrusion Groupe',
        ownerId: 'solo_sub',
        groupId: 'nacao_aurora',
        visibility: 'mestre_group'
      }));

      // Co-auteur : crée et met à jour ses propres créations, mais ne peut ni écraser ni supprimer celle du Mestre
      await assertSucceeds(coauthorDb.doc('presets/coauthor_piece').set({
        name: 'Arrangement Co-Auteur',
        ownerId: 'group_coauthor',
        groupId: 'nacao_aurora',
        visibility: 'mestre_group'
      }));
      await assertSucceeds(coauthorDb.doc('presets/coauthor_piece').update({ name: 'Arrangement Co-Auteur v2' }));
      await assertFails(coauthorDb.doc('presets/mestre_aurora').update({ name: 'Écrasement Interdit' }));
      await assertFails(coauthorDb.doc('presets/mestre_aurora').delete());
    });

    it('Périodes d\'essai isTrialActive() sur les 7 collections créatives & droits /toada_packs (pro + co-auteurs)', async () => {
      const futureMs = Date.now() + 1000 * 60 * 60 * 24 * 10;
      const pastMs = Date.now() - 1000 * 60 * 60 * 24 * 5;

      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/pro_trial_active').set({
          role: 'pro',
          groupId: 'guest-pro',
          trialEndDateMs: futureMs
        });
        await db.doc('users/pro_trial_expired').set({
          role: 'pro',
          groupId: 'guest-pro',
          trialEndDateMs: pastMs
        });
        await db.doc('users/mestre_expired_then_subscribed').set({
          role: 'mestre',
          groupId: 'nacao_aurora',
          trialEndDateMs: pastMs,
          subscriptionStatus: 'active'
        });
        await db.doc('users/vocal_coauthor').set({
          role: 'membre',
          groupId: 'nacao_aurora',
          canWriteCantador: true
        });
        await db.doc('users/seq_coauthor').set({
          role: 'membre',
          groupId: 'nacao_aurora',
          canWriteSequenciador: true
        });
        await db.doc('users/mestre_aurora').set({
          role: 'mestre',
          groupId: 'nacao_aurora'
        });

        for (const col of CREATIVE_COLLECTIONS) {
          await db.doc(`${col}/existing_expired_doc`).set({
            name: 'Doc Gelé',
            title: 'Doc Gelé',
            ownerId: 'pro_trial_expired',
            groupId: 'guest-pro',
            visibility: 'private'
          });
        }
        await db.doc('toada_packs/official_mestre_pack').set({
          title: 'Loa Officielle du Mestre',
          groupId: 'nacao_aurora'
        });
      });

      const proActiveDb = testEnv.authenticatedContext('pro_trial_active').firestore();
      const proExpiredDb = testEnv.authenticatedContext('pro_trial_expired').firestore();
      const mestreResubDb = testEnv.authenticatedContext('mestre_expired_then_subscribed').firestore();
      const vocalCoauthorDb = testEnv.authenticatedContext('vocal_coauthor').firestore();
      const seqCoauthorDb = testEnv.authenticatedContext('seq_coauthor').firestore();
      const mestreAuroraDb = testEnv.authenticatedContext('mestre_aurora').firestore();

      // 1. Essai actif (rôle pro) : création autorisée sur les 7 collections (y compris toada_packs sans groupId)
      for (const col of CREATIVE_COLLECTIONS) {
        await assertSucceeds(proActiveDb.doc(`${col}/active_doc_1`).set({
          name: 'Création Essai Actif',
          title: 'Création Essai Actif',
          ownerId: 'pro_trial_active',
          ...(col === 'toada_packs' ? {} : { visibility: 'private', groupId: '' })
        }));
      }

      // 2. Essai expiré : create, update et delete bloqués sur les 7 collections créatives
      for (const col of CREATIVE_COLLECTIONS) {
        await assertFails(proExpiredDb.doc(`${col}/blocked_new`).set({
          name: 'Création Expirée',
          title: 'Création Expirée',
          ownerId: 'pro_trial_expired',
          visibility: 'private',
          groupId: ''
        }));
        await assertFails(proExpiredDb.doc(`${col}/existing_expired_doc`).update({ title: 'Modif Expirée' }));
        await assertFails(proExpiredDb.doc(`${col}/existing_expired_doc`).delete());
      }

      // 3. Essai expiré mais abonné actif (subscriptionStatus == 'active') : débloqué
      await assertSucceeds(mestreResubDb.doc('toada_packs/resub_pack').set({
        title: 'Pack Réabonné',
        groupId: 'nacao_aurora'
      }));

      // 4. Co-auteurs Cantador / Sequenciador sur /toada_packs : create & update dans leur groupe, delete interdit sur le pack du Mestre
      await assertSucceeds(vocalCoauthorDb.doc('toada_packs/vocal_coauthor_pack').set({
        title: 'Toada Puxador',
        groupId: 'nacao_aurora'
      }));
      await assertSucceeds(seqCoauthorDb.doc('toada_packs/vocal_coauthor_pack').update({
        title: 'Toada Puxador Harmonisée'
      }));
      await assertFails(vocalCoauthorDb.doc('toada_packs/foreign_pack').set({
        title: 'Intrusion Autre Groupe',
        groupId: 'samambaia'
      }));
      await assertFails(vocalCoauthorDb.doc('toada_packs/official_mestre_pack').delete());
      await assertSucceeds(mestreAuroraDb.doc('toada_packs/official_mestre_pack').delete());
    });
  });

  describe('Afinador — Requêtes Peau Changée (/groups/{groupId}/tuningRequests/{inventoryId})', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/eleve_sol').set({
          role: 'membre',
          groupId: 'maracatu_sol',
          statutActuel: 'active',
          isNew: false,
          onboardingCompleted: true
        });
        await db.doc('users/eleve_pending').set({
          role: 'membre',
          groupId: 'maracatu_sol',
          statutActuel: 'pending'
        });
        await db.doc('users/eleve_onboarding').set({
          role: 'membre',
          groupId: 'maracatu_sol',
          statutActuel: 'active',
          isNew: true,
          onboardingCompleted: false
        });
        await db.doc('users/mestre_sol').set({
          role: 'mestre',
          groupId: 'maracatu_sol',
          statutActuel: 'active'
        });
        await db.doc('users/mestre_autre').set({
          role: 'mestre',
          groupId: 'cordao',
          statutActuel: 'active'
        });
        await db.doc('users/eleve_autre').set({
          role: 'membre',
          groupId: 'cordao',
          statutActuel: 'active'
        });
      });
    });

    it('Autorise un membre validé du groupe à créer, mettre à jour et lire une requête peau changée conforme, et refuse les champs/statuts invalides ou delete', async () => {
      const eleveDb = testEnv.authenticatedContext('eleve_sol').firestore();
      const reqRef = eleveDb.doc('groups/maracatu_sol/tuningRequests/tarol_1');

      await assertSucceeds(reqRef.set({
        groupId: 'Maracatu_Sol',
        inventoryId: 'tarol_1',
        instrumentName: 'Tarol 1',
        sectionId: 'tarol',
        headScope: 'batter',
        requestedByUid: 'eleve_sol',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270000000,
        status: 'pending'
      }));
      await assertSucceeds(reqRef.get());
      await assertSucceeds(reqRef.set({
        groupId: 'maracatu_sol',
        inventoryId: 'tarol_1',
        instrumentName: 'Tarol 1',
        sectionId: 'tarol',
        headScope: 'both',
        requestedByUid: 'eleve_sol',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270005000,
        status: 'pending'
      }));

      // Refus si clé supplémentaire, usurpation uid, mauvais id, mauvais groupe, headScope/status invalide ou delete
      await assertFails(eleveDb.doc('groups/maracatu_sol/tuningRequests/tarol_2').set({
        groupId: 'maracatu_sol',
        inventoryId: 'tarol_2',
        instrumentName: 'Tarol 2',
        sectionId: 'tarol',
        headScope: 'batter',
        requestedByUid: 'eleve_sol',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270000000,
        status: 'pending',
        extra: true
      }));
      await assertFails(eleveDb.doc('groups/maracatu_sol/tuningRequests/tarol_2').set({
        groupId: 'maracatu_sol',
        inventoryId: 'tarol_2',
        instrumentName: 'Tarol 2',
        sectionId: 'tarol',
        headScope: 'batter',
        requestedByUid: 'autre_uid',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270000000,
        status: 'pending'
      }));
      await assertFails(eleveDb.doc('groups/maracatu_sol/tuningRequests/tarol_2').set({
        groupId: 'maracatu_sol',
        inventoryId: 'wrong_id',
        instrumentName: 'Tarol 2',
        sectionId: 'tarol',
        headScope: 'batter',
        requestedByUid: 'eleve_sol',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270000000,
        status: 'pending'
      }));
      await assertFails(eleveDb.doc('groups/maracatu_sol/tuningRequests/tarol_2').set({
        groupId: 'cordao',
        inventoryId: 'tarol_2',
        instrumentName: 'Tarol 2',
        sectionId: 'tarol',
        headScope: 'batter',
        requestedByUid: 'eleve_sol',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270000000,
        status: 'pending'
      }));
      await assertFails(eleveDb.doc('groups/maracatu_sol/tuningRequests/tarol_2').set({
        groupId: 'maracatu_sol',
        inventoryId: 'tarol_2',
        instrumentName: 'Tarol 2',
        sectionId: 'tarol',
        headScope: 'invalid',
        requestedByUid: 'eleve_sol',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270000000,
        status: 'pending'
      }));
      await assertFails(eleveDb.doc('groups/maracatu_sol/tuningRequests/tarol_2').set({
        groupId: 'maracatu_sol',
        inventoryId: 'tarol_2',
        instrumentName: 'Tarol 2',
        sectionId: 'tarol',
        headScope: 'resonant',
        requestedByUid: 'eleve_sol',
        requestedByLabel: 'Lucas',
        createdAtMs: 1733270000000,
        status: 'approved'
      }));
      await assertFails(reqRef.delete());
    });

    it('Refuse les comptes pending / onboarding incomplet, autres groupes et non authentifiés', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('groups/maracatu_sol/tuningRequests/alfaia_1').set({
          groupId: 'maracatu_sol',
          inventoryId: 'alfaia_1',
          instrumentName: 'Alfaia 1',
          sectionId: 'marcante',
          headScope: 'batter',
          requestedByUid: 'eleve_sol',
          requestedByLabel: 'Lucas',
          createdAtMs: 1733270000000,
          status: 'pending'
        });
      });

      const pendingDb = testEnv.authenticatedContext('eleve_pending').firestore();
      const onboardingDb = testEnv.authenticatedContext('eleve_onboarding').firestore();
      const otherMemberDb = testEnv.authenticatedContext('eleve_autre').firestore();
      const otherMestreDb = testEnv.authenticatedContext('mestre_autre').firestore();
      const unauthDb = testEnv.unauthenticatedContext().firestore();

      const validPayload = (uid) => ({
        groupId: 'maracatu_sol',
        inventoryId: 'alfaia_2',
        instrumentName: 'Alfaia 2',
        sectionId: 'marcante',
        headScope: 'batter',
        requestedByUid: uid,
        requestedByLabel: 'Test',
        createdAtMs: 1733270000000,
        status: 'pending'
      });

      await assertFails(pendingDb.doc('groups/maracatu_sol/tuningRequests/alfaia_1').get());
      await assertFails(pendingDb.doc('groups/maracatu_sol/tuningRequests/alfaia_2').set(validPayload('eleve_pending')));
      await assertFails(onboardingDb.doc('groups/maracatu_sol/tuningRequests/alfaia_1').get());
      await assertFails(onboardingDb.doc('groups/maracatu_sol/tuningRequests/alfaia_2').set(validPayload('eleve_onboarding')));
      await assertFails(otherMemberDb.doc('groups/maracatu_sol/tuningRequests/alfaia_1').get());
      await assertFails(otherMemberDb.doc('groups/maracatu_sol/tuningRequests/alfaia_2').set(validPayload('eleve_autre')));
      await assertFails(otherMestreDb.doc('groups/maracatu_sol/tuningRequests/alfaia_1').get());
      await assertFails(otherMestreDb.doc('groups/maracatu_sol/tuningRequests/alfaia_1').delete());
      await assertFails(unauthDb.doc('groups/maracatu_sol/tuningRequests/alfaia_1').get());
      await assertFails(unauthDb.doc('groups/maracatu_sol/tuningRequests/alfaia_2').set(validPayload('anon')));
      await assertFails(unauthDb.doc('groups/maracatu_sol/tuningRequests/alfaia_1').delete());
    });

    it('Autorise le Mestre du groupe à lire, créer, mettre à jour et supprimer une requête', async () => {
      const mestreDb = testEnv.authenticatedContext('mestre_sol').firestore();
      const reqRef = mestreDb.doc('groups/maracatu_sol/tuningRequests/caixa_7');

      await assertSucceeds(reqRef.set({
        groupId: 'maracatu_sol',
        inventoryId: 'caixa_7',
        instrumentName: 'Caixa 7',
        sectionId: 'caixa',
        headScope: 'resonant',
        requestedByUid: 'mestre_sol',
        requestedByLabel: 'Mestre',
        createdAtMs: 1733270000000,
        status: 'pending'
      }));
      await assertSucceeds(reqRef.get());
      await assertSucceeds(reqRef.update({ headScope: 'both' }));
      await assertSucceeds(reqRef.delete());
    });
  });
});

