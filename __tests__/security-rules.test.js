// __tests__/security-rules.test.js
import { describe, it, expect, beforeAll, afterAll, beforeEach } from 'vitest';
import { initializeTestEnvironment, assertFails, assertSucceeds } from '@firebase/rules-unit-testing';
import firebase from 'firebase/compat/app';
import 'firebase/compat/firestore';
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

  it("Autorise la création de son profil avec paymentStatus 'unpaid' et bloque 'paid', 'exempted' ou cotisationAjour: true", async () => {
    const userNew1Db = testEnv.authenticatedContext('user_new1', { email: 'new1@example.com' }).firestore();
    await assertFails(userNew1Db.doc('users/user_new1').set({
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

    const userNew4Db = testEnv.authenticatedContext('user_new4', { email: 'new4@example.com' }).firestore();
    await assertFails(userNew4Db.doc('users/user_new4').set({
      role: 'membre',
      cotisationAjour: true,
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

    it('Super-Admin plateforme (isSystemAdmin / super-admin) vs non-élévation de role admin et UID fondateur sur /presets/{presetId}', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/platform_super_admin').set({ role: 'super-admin', isSystemAdmin: true });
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

      const bareLegacyUidDb = testEnv.authenticatedContext('iA0SweEHyOPzAPGIDVZdeKAV2mk1').firestore();
      const platformSuperAdminDb = testEnv.authenticatedContext('platform_super_admin').firestore();
      const tokenSuperAdminDb = testEnv.authenticatedContext('token_sys_admin', { isSystemAdmin: true }).firestore();
      const roleAdminDb = testEnv.authenticatedContext('role_admin_user').firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_standard').firestore();
      const soloDb = testEnv.authenticatedContext('solo_premium').firestore();

      // Non-Super-Admin (y compris role: 'admin' associatif et ancien UID codé en dur sans isSystemAdmin) : refus strict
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
      await assertFails(bareLegacyUidDb.doc('presets/forged_legacy_uid').set({
        name: 'Ancien UID Sans Flag',
        ownerId: 'iA0SweEHyOPzAPGIDVZdeKAV2mk1',
        visibility: 'admin_global',
        isShowcase: true
      }));
      await assertFails(roleAdminDb.doc('presets/mestre_existing').update({
        isShowcase: true,
        visibility: 'admin_global'
      }));
      await assertFails(mestreDb.doc('presets/mestre_existing').update({ isShowcase: true }));

      // Vrai Super-Admin plateforme (isSystemAdmin == true en base ou claim) : autorisé
      await assertSucceeds(tokenSuperAdminDb.doc('presets/official_showcase').set({
        name: 'Baque Vitrine Découverte',
        ownerId: 'token_sys_admin',
        visibility: 'admin_global',
        isShowcase: true
      }));
      await assertSucceeds(platformSuperAdminDb.doc('presets/mestre_existing').update({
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

  describe('Lot 1 / Palier 1C — Verrouillage Multi-Tenant SSOT (Firestore & Storage)', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('associations/asso_a').set({ nom: 'Asso A', groupId: 'asso_a' });
        await db.doc('associations/asso_b').set({ nom: 'Asso B', groupId: 'asso_b' });

        await db.doc('users/sys_superadmin').set({
          role: 'super-admin',
          isSystemAdmin: true,
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/admin_a').set({
          role: 'admin',
          groupId: 'Asso_A',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/mestre_a').set({
          role: 'mestre',
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/tagged_a').set({
          role: 'membre',
          groupId: 'asso_a',
          tags: ['Bureau', 'Trésorier', 'Logistique', 'CA', 'Agenda', 'Secrétariat', 'Modérateur', 'Vitrine'],
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/membre_a').set({
          role: 'membre',
          groupId: 'asso_a',
          isNew: true,
          isArchived: false,
          paymentStatus: 'unpaid',
          statutActuel: 'active',
          onboardingCompleted: true,
          tags: []
        });
        await db.doc('users/pending_a').set({
          role: 'membre',
          groupId: 'asso_a',
          isNew: true,
          status: 'pending',
          statutActuel: 'pending',
          onboardingCompleted: true,
          tags: []
        });
        await db.doc('users/archived_a').set({
          role: 'membre',
          groupId: 'asso_a',
          isArchived: true,
          statutActuel: 'archived',
          onboardingCompleted: true,
          tags: []
        });

        await db.doc('users/admin_b').set({
          role: 'admin',
          groupId: 'asso_b',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/membre_b').set({
          role: 'membre',
          groupId: 'asso_b',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/solo_1').set({ role: 'visiteur', groupId: '' });
        await db.doc('users/solo_2').set({ role: 'visiteur', groupId: '' });

        // Données de l'association B
        await db.doc('events/event_b').set({ groupId: 'asso_b', title: 'Répétition B', isPublic: false });
        await db.doc('events/event_b/comments/c_1').set({ auteurId: 'membre_b', texte: 'Commentaire interne B' });
        await db.doc('inventory/inv_b').set({ groupId: 'asso_b', nom: 'Alfaia B' });
        await db.doc('transactions/tx_b').set({ groupId: 'asso_b', montant: 150 });
        await db.doc('invoices/inv_doc_b').set({ groupId: 'asso_b', montant: 200 });
        await db.doc('documents/doc_b').set({ groupId: 'asso_b', titre: 'PV CA B', isPublic: false });
        await db.doc('forum/thread_b').set({ groupId: 'asso_b', authorId: 'membre_b', titre: 'Fil B' });
        await db.doc('forum/thread_b/messages/m_1').set({ authorId: 'membre_b', content: 'Message enfant sans groupId' });
        await db.doc('forum/thread_b/reponses/r_1').set({ authorId: 'membre_b', content: 'Réponse enfant sans groupId' });
        await db.doc('announcements/ann_b').set({ groupId: 'asso_b', titre: 'Annonce B' });
        await db.doc('campaigns/camp_b').set({ groupId: 'asso_b', titre: 'T-shirts B', status: 'open' });
        await db.doc('campaignRequests/req_b').set({ groupId: 'asso_b', campaignId: 'camp_b', userId: 'membre_b' });
        await db.doc('game_rooms/room_b').set({ groupId: 'asso_b', hostUid: 'membre_b', status: 'lobby' });
        await db.doc('associations/asso_b/automation_rules/rule_1').set({ titre: 'Relance J-2', isActive: true });
        await db.doc('associations/asso_b/private_settings/credentials').set({ helloAssoClientId: 'secret_b' });

        // Sous-collections utilisateurs sans champ groupId sur l'enfant
        await db.doc('users/membre_b/parcours/asso_b').set({ evaluations: { baque1: 5 } });
        await db.doc('users/membre_b/spaced_repetition/asso_b').set({ box: 3 });
        await db.doc('users/membre_b/certifications/cert_1').set({ level: 'confirmé' });
        await db.doc('users/membre_b/aisance/train_1').set({ stagesCompleted: [1, 2] });
        await db.doc('users/solo_2/parcours/solo').set({ evaluations: {} });

        // Document orphelin sans champ groupId (anti fail-open)
        await db.doc('events/orphan_no_group').set({ title: 'Orphelin sans groupId', isPublic: false });
      });
    });

    it("1. Non-élévation d'un role: 'admin' de l'asso A sur l'asso B (Firestore & Storage) et confinement au groupId", async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('events/event_a').set({ groupId: 'asso_a', title: 'Répétition A' });
        const st = context.storage();
        await st.ref('documents/asso_b/secret_b.pdf').putString('pdf-b');
        await st.ref('transactions/asso_b/banque_b.pdf').putString('tx-b');
        await st.ref('documents/asso_a/interne_a.pdf').putString('pdf-a');
      });

      const adminADb = testEnv.authenticatedContext('admin_a', { role: 'admin', groupId: 'asso_a' }).firestore();
      const adminASt = testEnv.authenticatedContext('admin_a', { role: 'admin', groupId: 'asso_a' }).storage();
      const superAdminDb = testEnv.authenticatedContext('sys_superadmin').firestore();

      // Admin A autorisé sur Asso A (insensible à la casse Asso_A vs asso_a)
      await assertSucceeds(adminADb.doc('events/event_a').get());
      await assertSucceeds(adminADb.doc('events/event_a').update({ title: 'Répétition A modifiée' }));
      await assertSucceeds(adminADb.doc('associations/asso_a').update({ nom: 'Asso A Officielle' }));
      await assertSucceeds(adminASt.ref('documents/asso_a/interne_a.pdf').getDownloadURL());
      await assertSucceeds(adminASt.ref('documents/asso_a/interne_a.pdf').delete());

      // Admin A strictement rejeté sur Asso B (Firestore + Storage) et sur les réglages globaux plateforme
      await assertFails(adminADb.doc('users/membre_b').get());
      await assertFails(adminADb.doc('users/membre_b').update({ role: 'admin' }));
      await assertFails(adminADb.doc('events/event_b').get());
      await assertFails(adminADb.doc('transactions/tx_b').get());
      await assertFails(adminADb.doc('documents/doc_b').get());
      await assertFails(adminADb.doc('associations/asso_b').update({ nom: 'Piratage B' }));
      await assertFails(adminADb.doc('associations/asso_b/private_settings/credentials').get());
      await assertFails(adminADb.doc('settings/hub_display').set({ showPricing: false }));
      await assertFails(adminADb.doc('premium_packs/pack_1').set({ title: 'Pack Faux', price: 0 }));
      await assertFails(adminASt.ref('documents/asso_b/secret_b.pdf').getDownloadURL());
      await assertFails(adminASt.ref('documents/asso_b/secret_b.pdf').delete());
      await assertFails(adminASt.ref('transactions/asso_b/banque_b.pdf').getDownloadURL());

      // Admin A ne peut pas s'auto-promouvoir Super-Admin plateforme
      await assertFails(adminADb.doc('users/admin_a').update({ isSystemAdmin: true }));
      await assertFails(adminADb.doc('users/admin_a').update({ role: 'super-admin' }));

      // Le vrai Super-Admin plateforme conserve son accès cross-tenant
      await assertSucceeds(superAdminDb.doc('events/event_b').get());
      await assertSucceeds(superAdminDb.doc('documents/doc_b').get());
    });

    it('2. Rejet cross-tenant des porteurs de badges (Bureau, Trésorier, Logistique, CA, Modérateur) de Asso A sur Asso B', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('inventory/inv_a').set({ groupId: 'asso_a', nom: 'Alfaia A' });
        await db.doc('transactions/tx_a').set({ groupId: 'asso_a', montant: 90 });
      });

      const taggedADb = testEnv.authenticatedContext('tagged_a').firestore();

      // Autorisé dans sa propre association (asso_a)
      await assertSucceeds(taggedADb.doc('inventory/inv_a').update({ nom: 'Alfaia A Révisée' }));
      await assertSucceeds(taggedADb.doc('transactions/tx_a').get());

      // Rejeté sur toutes les collections de l'association B malgré ses badges
      await assertFails(taggedADb.doc('events/event_b').update({ title: 'Sabotage Agenda B' }));
      await assertFails(taggedADb.doc('events/event_b').delete());
      await assertFails(taggedADb.doc('inventory/inv_b').get());
      await assertFails(taggedADb.doc('inventory/inv_b').update({ nom: 'Vol Alfaia B' }));
      await assertFails(taggedADb.doc('transactions/tx_b').get());
      await assertFails(taggedADb.doc('transactions/tx_forged_b').set({ groupId: 'asso_b', montant: 9999 }));
      await assertFails(taggedADb.doc('invoices/inv_doc_b').update({ montant: 0 }));
      await assertFails(taggedADb.doc('documents/doc_b').get());
      await assertFails(taggedADb.doc('documents/doc_b').delete());
      await assertFails(taggedADb.doc('forum/thread_b').get());
      await assertFails(taggedADb.doc('forum/thread_b').delete());
      await assertFails(taggedADb.doc('campaigns/camp_b').get());
      await assertFails(taggedADb.doc('campaignRequests/req_b').get());
      await assertFails(taggedADb.doc('associations/asso_b').update({ nom: 'Vitrine Piratée' }));
    });

    it("3. Blocage de l'auto-attribution de privilèges sur /users/{uid} (tags, isNew, isArchived, paymentStatus, statutActuel...) tout en préservant fcmTokens", async () => {
      const membreADb = testEnv.authenticatedContext('membre_a').firestore();
      const pendingADb = testEnv.authenticatedContext('pending_a').firestore();
      const archivedADb = testEnv.authenticatedContext('archived_a').firestore();

      // Tentatives d'auto-élévation sur update refusées
      await assertFails(membreADb.doc('users/membre_a').update({ tags: ['Bureau', 'Trésorier'] }));
      await assertFails(membreADb.doc('users/membre_a').update({ isNew: false }));
      await assertFails(membreADb.doc('users/membre_a').update({ paymentStatus: 'paid' }));
      await assertFails(membreADb.doc('users/membre_a').update({ cotisationAjour: true }));
      await assertFails(membreADb.doc('users/membre_a').update({ isCotisationExoneree: true }));
      await assertFails(membreADb.doc('users/membre_a').update({ role: 'admin' }));
      await assertFails(membreADb.doc('users/membre_a').update({ roleOfficiel: 'president' }));
      await assertFails(membreADb.doc('users/membre_a').update({ isSystemAdmin: true }));
      await assertFails(membreADb.doc('users/membre_a').update({ canViewAll: true }));
      await assertFails(membreADb.doc('users/membre_a').update({ adhesionBase: true }));
      await assertFails(membreADb.doc('users/membre_a').update({ selectedOptions: ['Danse'] }));
      await assertFails(membreADb.doc('users/membre_a').update({ groupId: 'asso_b' }));

      // Sas pending : impossible de s'auto-valider ; Archivé : impossible de se désarchiver
      await assertFails(pendingADb.doc('users/pending_a').update({ statutActuel: 'active' }));
      await assertFails(pendingADb.doc('users/pending_a').update({ status: 'active' }));
      await assertFails(pendingADb.doc('users/pending_a').update({ isNew: false }));
      await assertFails(archivedADb.doc('users/archived_a').update({ isArchived: false }));
      await assertFails(archivedADb.doc('users/archived_a').update({ statutActuel: 'active' }));

      // Tentatives d'auto-élévation sur create refusées
      const hackerCreateDb = testEnv.authenticatedContext('new_hacker', { email: 'h@example.com' }).firestore();
      await assertFails(hackerCreateDb.doc('users/new_hacker').set({ role: 'membre', isSystemAdmin: true }));
      await assertFails(hackerCreateDb.doc('users/new_hacker').set({ role: 'admin' }));
      await assertFails(hackerCreateDb.doc('users/new_hacker').set({ role: 'membre', tags: ['CA'] }));
      await assertFails(hackerCreateDb.doc('users/new_hacker').set({ role: 'membre', paymentStatus: 'paid' }));
      await assertFails(hackerCreateDb.doc('users/new_hacker').set({ role: 'membre', cotisationAjour: true }));

      // Mises à jour légitimes de fcmTokens, préférences personnelles et profil enfant dépendant préservées
      await assertSucceeds(membreADb.doc('users/membre_a').update({
        fcmTokens: ['fcm_token_device_1', 'fcm_token_device_2'],
        pushOptInContract: true,
        surnom: 'Zumbi'
      }));
      await assertSucceeds(membreADb.doc('users/membre_a').set({
        fcmTokens: ['fcm_token_device_1']
      }, { merge: true }));

      await assertSucceeds(membreADb.doc('users/child_dep_a').set({
        groupId: 'asso_a',
        role: 'membre',
        isDependent: true,
        managedBy: 'membre_a',
        prenom: 'Tiago',
        tags: []
      }));
      await assertSucceeds(membreADb.doc('users/child_dep_a').update({ prenom: 'Tiago Silva' }));
      await assertFails(membreADb.doc('users/child_dep_a').update({ tags: ['Bureau'] }));
    });

    it('4. Protocole /qr_sessions : blocage absolu de list, autorisation du get unitaire à forte entropie et protection du customToken', async () => {
      const sessionUuid = '550e8400-e29b-41d4-a716-446655440000';
      const unauthDb = testEnv.unauthenticatedContext().firestore();
      const attackerAuthDb = testEnv.authenticatedContext('membre_a').firestore();
      const approverAuthDb = testEnv.authenticatedContext('membre_b').firestore();

      // Création légitime d'une session QR en attente par le navigateur PC non authentifié
      await assertSucceeds(unauthDb.doc(`qr_sessions/${sessionUuid}`).set({
        status: 'pending',
        createdAt: new Date(),
        expiresAt: Date.now() + 300000
      }));

      // Refus d'un sessionId court ou d'une injection directe de customToken à la création
      await assertFails(unauthDb.doc('qr_sessions/short123').set({
        status: 'pending',
        createdAt: new Date(),
        expiresAt: Date.now() + 300000
      }));
      await assertFails(unauthDb.doc('qr_sessions/660e8400-e29b-41d4-a716-446655440000').set({
        status: 'approved',
        customToken: 'forged_token',
        createdAt: new Date(),
        expiresAt: Date.now() + 300000
      }));

      // Simulation de l'approbation par la Cloud Function Admin SDK
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().doc(`qr_sessions/${sessionUuid}`).update({
          status: 'approved',
          customToken: 'secret_custom_jwt_token',
          approvedBy: 'membre_b'
        });
      });

      // Listage global strictement interdit (anonyme ET authentifié)
      await assertFails(unauthDb.collection('qr_sessions').get());
      await assertFails(attackerAuthDb.collection('qr_sessions').get());

      // Lecture unitaire (get) autorisée uniquement par connaissance directe du sessionId >= 16 caractères
      await assertSucceeds(unauthDb.doc(`qr_sessions/${sessionUuid}`).get());
      await assertFails(unauthDb.doc(`qr_sessions/${sessionUuid}`).update({ status: 'pending' }));

      // Suppression réservée à l'utilisateur approuvé (approvedBy) après signInWithCustomToken
      await assertFails(attackerAuthDb.doc(`qr_sessions/${sessionUuid}`).delete());
      await assertSucceeds(approverAuthDb.doc(`qr_sessions/${sessionUuid}`).delete());
    });

    it('5. Isolation des sous-collections sans champ groupId sur le document enfant et fin du fail-open sur documents orphelins', async () => {
      const adminADb = testEnv.authenticatedContext('admin_a').firestore();
      const mestreADb = testEnv.authenticatedContext('mestre_a').firestore();
      const adminBDb = testEnv.authenticatedContext('admin_b').firestore();
      const membreBDb = testEnv.authenticatedContext('membre_b').firestore();
      const solo1Db = testEnv.authenticatedContext('solo_1').firestore();

      // Document racine sans champ groupId : plus de fail-open pour un admin/mestre
      await assertFails(adminADb.doc('events/orphan_no_group').get());
      await assertFails(mestreADb.doc('events/orphan_no_group').update({ title: 'Prise de contrôle' }));

      // Sous-collections de /users/membre_b : refusées à Admin/Mestre A et à Solo 1, autorisées à Membre B et Admin B
      for (const subPath of [
        'users/membre_b/parcours/asso_b',
        'users/membre_b/spaced_repetition/asso_b',
        'users/membre_b/certifications/cert_1',
        'users/membre_b/aisance/train_1'
      ]) {
        await assertFails(adminADb.doc(subPath).get());
        await assertFails(mestreADb.doc(subPath).set({ hacked: true }, { merge: true }));
        await assertSucceeds(membreBDb.doc(subPath).get());
        await assertSucceeds(adminBDb.doc(subPath).get());
      }
      // Deux utilisateurs solo sans groupId ('' == '') restent parfaitement isolés
      await assertFails(solo1Db.doc('users/solo_2/parcours/solo').get());

      // /associations/asso_b/automation_rules : refusé en lecture/écriture à Admin A, autorisé à Admin B / Membre B
      await assertFails(adminADb.doc('associations/asso_b/automation_rules/rule_1').get());
      await assertFails(adminADb.doc('associations/asso_b/automation_rules/rule_1').update({ isActive: false }));
      await assertSucceeds(membreBDb.doc('associations/asso_b/automation_rules/rule_1').get());
      await assertSucceeds(adminBDb.doc('associations/asso_b/automation_rules/rule_1').update({ isActive: false }));

      // /forum/thread_b/messages, /reponses et /events/event_b/comments : rattachés au groupId du parent
      await assertFails(adminADb.doc('forum/thread_b/messages/m_1').get());
      await assertFails(adminADb.doc('forum/thread_b/reponses/r_1').get());
      await assertFails(adminADb.doc('events/event_b/comments/c_1').get());
      await assertFails(adminADb.doc('events/event_b/comments/c_forged').set({ auteurId: 'admin_a', texte: 'Intrusion' }));
      await assertSucceeds(membreBDb.doc('forum/thread_b/messages/m_1').get());
      await assertSucceeds(membreBDb.doc('events/event_b/comments/c_1').get());
    });

    it('6. Cloisonnement des collections associatives/artistiques, /settings unifié, anti-spam notifications et propriété /hub_reviews', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('settings/gamification').set({ create_sequence: 10 });
        await db.doc('choreographies/choreo_b_priv').set({ tenantId: 'asso_b', title: 'Choré Privée B', isPublished: true, isPublic: false });
        await db.doc('choreographies/choreo_pub').set({ tenantId: 'asso_b', title: 'Choré Terreiro', isPublic: true });
        await db.doc('audio_masters/master_b').set({ tenantId: 'asso_b', nom: 'Master B' });
        await db.doc('audio_masters/master_default').set({ tenantId: 'default', nom: 'Master Démo' });
        await db.doc('hub_reviews/rev_a').set({ authorId: 'membre_a', comment: 'Top', rating: 5, status: 'pending' });
      });

      const unauthDb = testEnv.unauthenticatedContext().firestore();
      const membreADb = testEnv.authenticatedContext('membre_a').firestore();
      const adminADb = testEnv.authenticatedContext('admin_a').firestore();
      const membreBDb = testEnv.authenticatedContext('membre_b').firestore();

      // /settings : gamification protégé contre la lecture anonyme et toute écriture non Super-Admin
      await assertFails(unauthDb.doc('settings/gamification').get());
      await assertSucceeds(membreADb.doc('settings/gamification').get());
      await assertFails(adminADb.doc('settings/gamification').set({ create_sequence: 9999 }));

      // Collections associatives & artistiques : isolement inter-tenant + préservation public/default
      await assertFails(membreADb.doc('announcements/ann_b').get());
      await assertFails(membreADb.doc('game_rooms/room_b').get());
      await assertFails(membreADb.doc('choreographies/choreo_b_priv').get());
      await assertFails(adminADb.doc('choreographies/choreo_b_priv').update({ title: 'Hijack', tenantId: 'asso_a' }));
      await assertFails(membreADb.doc('audio_masters/master_b').get());

      await assertSucceeds(unauthDb.doc('choreographies/choreo_pub').get());
      await assertSucceeds(membreBDb.doc('choreographies/choreo_b_priv').get());
      await assertSucceeds(membreADb.doc('audio_masters/master_default').get());

      // Anti-spam notifications : interdiction d'injecter vers asso_b
      await assertFails(membreADb.doc('notifications_queue/spam_b').set({ groupId: 'asso_b', title: 'Spam' }));
      await assertFails(membreADb.doc('users/membre_b/in_app_notifications/spam_inapp').set({ groupId: 'asso_a', title: 'Spam Cross-User' }));
      await assertSucceeds(membreADb.doc('notifications_queue/legit_a').set({ groupId: 'asso_a', title: 'Info A' }));
      await assertSucceeds(membreADb.doc('users/admin_a/in_app_notifications/legit_inapp').set({ groupId: 'asso_a', title: 'Vœux A' }));

      // /hub_reviews : seul l'auteur (ou Super-Admin) peut modifier/supprimer son avis, sans s'auto-publier
      await assertFails(membreBDb.doc('hub_reviews/rev_a').update({ comment: 'Falsifié' }));
      await assertFails(membreBDb.doc('hub_reviews/rev_a').delete());
      await assertFails(membreADb.doc('hub_reviews/rev_a').update({ status: 'published' }));
      await assertSucceeds(membreADb.doc('hub_reviews/rev_a').update({ comment: 'Très bon outil !' }));
      await assertSucceeds(membreADb.doc('hub_reviews/rev_a').delete());
    });

    it('7. Durcissement Storage (signatures privées, anti-delete membre, avatars inter-groupes, dossiers médias <= 2 appels Firestore)', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const st = context.storage();
        await st.ref('associations/asso_a/signatures/sig_pres.png').putString('sig', 'raw', { contentType: 'image/png' });
        await st.ref('associations/asso_a/expenses/membre_a/frais_1.pdf').putString('pdf');
        await st.ref('transactions/asso_a/tx_1.pdf').putString('pdf');
        await st.ref('orders/asso_a/cmd_1.pdf').putString('pdf');
        await st.ref('documents/asso_a/varal_officiel.pdf').putString('pdf');
        await st.ref('documents/asso_a/sequencer/rythme_1.json').putString('{}');
        await st.ref('documents/global/sequencer/catalogue_global.json').putString('{}');
        await st.ref('avatars/membre_b/avatar.jpg').putString('jpg', 'raw', { contentType: 'image/jpeg' });
        await st.ref('avatars/membre_a/avatar.jpg').putString('jpg', 'raw', { contentType: 'image/jpeg' });
        await st.ref('sinais/mestre_a/sig_1.png').putString('png', 'raw', { contentType: 'image/png' });
        await st.ref('videos/capture_1.webm').putString('vid', 'raw', { contentType: 'video/webm' });
      });

      const unauthSt = testEnv.unauthenticatedContext().storage();
      const membreASt = testEnv.authenticatedContext('membre_a').storage();
      const taggedASt = testEnv.authenticatedContext('tagged_a').storage();
      const mestreASt = testEnv.authenticatedContext('mestre_a', { role: 'mestre', groupId: 'asso_a' }).storage();
      const membreBSt = testEnv.authenticatedContext('membre_b').storage();

      // 1. Signatures officielles : exclues de la lecture publique et cross-tenant, réservées au groupe (écriture/delete admin/trésorier)
      await assertFails(unauthSt.ref('associations/asso_a/signatures/sig_pres.png').getDownloadURL());
      await assertFails(membreBSt.ref('associations/asso_a/signatures/sig_pres.png').getDownloadURL());
      await assertSucceeds(membreASt.ref('associations/asso_a/signatures/sig_pres.png').getDownloadURL());
      await assertFails(membreASt.ref('associations/asso_a/signatures/forged.png').putString('img', 'raw', { contentType: 'image/png' }));
      await assertFails(membreASt.ref('associations/asso_a/signatures/sig_pres.png').delete());
      await assertSucceeds(taggedASt.ref('associations/asso_a/signatures/sig_tres.png').putString('img', 'raw', { contentType: 'image/png' }));

      // 2. Anti-suppression & anti-écriture abusive par un simple membre, tout en préservant ses dépôts légitimes et sequencer/**
      await assertSucceeds(membreASt.ref('associations/asso_a/expenses/membre_a/frais_2.pdf').putString('pdf'));
      await assertFails(membreASt.ref('associations/asso_a/expenses/autre_uid/frais_spoof.pdf').putString('pdf'));
      await assertFails(membreASt.ref('associations/asso_a/expenses/membre_a/frais_1.pdf').delete());
      await assertFails(membreASt.ref('transactions/asso_a/tx_1.pdf').delete());
      await assertFails(membreASt.ref('transactions/asso_a/tx_spoof.pdf').putString('pdf'));
      await assertFails(membreASt.ref('orders/asso_a/cmd_1.pdf').delete());
      await assertFails(membreASt.ref('documents/asso_a/varal_officiel.pdf').delete());
      await assertSucceeds(membreASt.ref('documents/asso_a/sequencer/rythme_1.json').getDownloadURL());
      await assertSucceeds(membreBSt.ref('documents/global/sequencer/catalogue_global.json').getDownloadURL());
      await assertSucceeds(taggedASt.ref('transactions/asso_a/tx_1.pdf').delete());

      // 3. Avatars : Mestre A ne peut ni écraser ni supprimer l'avatar de Membre B (autre groupId), mais peut gérer Asso A
      await assertFails(mestreASt.ref('avatars/membre_b/avatar.jpg').putString('hack', 'raw', { contentType: 'image/jpeg' }));
      await assertFails(mestreASt.ref('avatars/membre_b/avatar.jpg').delete());
      await assertSucceeds(mestreASt.ref('avatars/membre_a/avatar.jpg').delete());

      // 4. Médias : /sinais verrouillé sur ownerUid, /videos interdit en delete/update sauvages par simple membre
      await assertFails(membreBSt.ref('sinais/mestre_a/sig_1.png').delete());
      await assertSucceeds(mestreASt.ref('sinais/mestre_a/sig_1.png').delete());
      await assertFails(membreASt.ref('videos/capture_1.webm').delete());
      await assertFails(membreASt.ref('videos/capture_1.webm').putString('overwrite', 'raw', { contentType: 'video/webm' }));
    });
  });

  describe('Lot 2 / Palier 2C — Ponts Gouvernance (CA), CRM Diffusion, Comptes-Rendus & Fermeture /reunions', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('associations/asso_a').set({ nom: 'Asso A', groupId: 'asso_a' });

        // Super-Admin plateforme
        await db.doc('users/sys_admin_2c').set({
          role: 'super-admin',
          isSystemAdmin: true,
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });

        // Exécutif du groupe (Présidente / Bureau)
        await db.doc('users/presidente_a').set({
          role: 'membre',
          roleOfficiel: 'presidente',
          tags: ['Bureau', 'Présidente'],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });

        // Membre CA pur (sans Trésorier ni Diffusion ni Bureau)
        await db.doc('users/ca_pur_a').set({
          role: 'membre',
          tags: ['CA'],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });

        // Pôles métiers dédiés purs (sans Bureau)
        await db.doc('users/tresorier_pur_a').set({
          role: 'membre',
          tags: ['Trésorier'],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/diffusion_pur_a').set({
          role: 'membre',
          tags: ['Programmation'],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/secretaire_pur_a').set({
          role: 'membre',
          tags: ['Secrétaire'],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/logistique_pur_a').set({
          role: 'membre',
          tags: ['Logistique'],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });

        // Membres standards sans badge (dont rédacteur et validateur délégués)
        await db.doc('users/membre_std_a').set({
          role: 'membre',
          tags: [],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/redacteur_delegue_a').set({
          role: 'membre',
          tags: [],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/validateur_delegue_a').set({
          role: 'membre',
          tags: [],
          groupId: 'asso_a',
          statutActuel: 'active',
          onboardingCompleted: true
        });
        await db.doc('users/ca_other_asso').set({
          role: 'membre',
          tags: ['CA'],
          groupId: 'asso_b',
          statutActuel: 'active',
          onboardingCompleted: true
        });

        // Documents métiers existants sur asso_a
        await db.doc('transactions/tx_a_1').set({
          groupId: 'asso_a',
          type: 'recette',
          montant: 250,
          libelle: 'Cachet festival'
        });
        await db.doc('invoices/inv_a_1').set({
          groupId: 'asso_a',
          type: 'facture',
          numero: 'FAC-2026-001',
          montantTTC: 500,
          statut: 'en_attente'
        });
        await db.doc('expense_claims/claim_other_a').set({
          groupId: 'asso_a',
          userId: 'membre_std_a',
          montant: 45,
          motif: 'Peaux alfaia',
          status: 'pending'
        });
        await db.doc('gigs_pipeline/gig_a_1').set({
          groupId: 'asso_a',
          eventName: 'Carnaval de Rue',
          organizer: 'Mairie',
          status: '1_demande'
        });
        await db.doc('associations/asso_a/contacts_diffusion/contact_1').set({
          nom_structure: 'Festival des Suds',
          nom_contact: 'Claire',
          email: 'prog@festival.org',
          type: 'Festival'
        });
        await db.doc('inventory/item_a_1').set({
          groupId: 'asso_a',
          nom: 'Gonguê 1'
        });
      });
    });

    it('1. Badge CA pur : lecture consultative autorisée (get & list) mais écriture/suppression refusée en Trésorerie et Diffusion', async () => {
      const caDb = testEnv.authenticatedContext('ca_pur_a').firestore();
      const caOtherDb = testEnv.authenticatedContext('ca_other_asso').firestore();
      const tresorierDb = testEnv.authenticatedContext('tresorier_pur_a').firestore();
      const diffusionDb = testEnv.authenticatedContext('diffusion_pur_a').firestore();
      const logistiqueDb = testEnv.authenticatedContext('logistique_pur_a').firestore();
      const secretaireDb = testEnv.authenticatedContext('secretaire_pur_a').firestore();

      // A. Lecture autorisée pour CA pur sur son groupe (ponts ca-finances, ca-prestations & bilans AG useAgReportsData)
      await assertSucceeds(caDb.doc('transactions/tx_a_1').get());
      await assertSucceeds(caDb.collection('transactions').where('groupId', '==', 'asso_a').get());
      await assertSucceeds(caDb.doc('invoices/inv_a_1').get());
      await assertSucceeds(caDb.collection('invoices').where('groupId', '==', 'asso_a').get());
      await assertSucceeds(caDb.doc('expense_claims/claim_other_a').get());
      await assertSucceeds(caDb.collection('expense_claims').where('groupId', '==', 'asso_a').get());
      await assertSucceeds(caDb.doc('gigs_pipeline/gig_a_1').get());
      await assertSucceeds(caDb.collection('gigs_pipeline').where('groupId', '==', 'asso_a').get());
      await assertSucceeds(caDb.doc('associations/asso_a/contacts_diffusion/contact_1').get());
      await assertSucceeds(caDb.collection('associations/asso_a/contacts_diffusion').get());

      // Cloisonnement multi-tenant : un membre CA d'une autre association reste refusé en lecture
      await assertFails(caOtherDb.doc('transactions/tx_a_1').get());
      await assertFails(caOtherDb.doc('associations/asso_a/contacts_diffusion/contact_1').get());

      // B. Écriture & suppression strictement refusées au badge CA pur en Trésorerie
      await assertFails(caDb.doc('transactions/tx_new').set({ groupId: 'asso_a', montant: 100, libelle: 'Test CA' }));
      await assertFails(caDb.doc('transactions/tx_a_1').update({ montant: 9999 }));
      await assertFails(caDb.doc('transactions/tx_a_1').delete());

      await assertFails(caDb.doc('invoices/inv_new').set({ groupId: 'asso_a', numero: 'FAC-2026-099', montantTTC: 300 }));
      await assertFails(caDb.doc('invoices/inv_a_1').update({ statut: 'paye' }));
      await assertFails(caDb.doc('invoices/inv_a_1').delete());

      await assertFails(caDb.doc('expense_claims/claim_forged').set({
        groupId: 'asso_a',
        userId: 'membre_std_a',
        montant: 80,
        status: 'pending'
      }));
      await assertFails(caDb.doc('expense_claims/claim_other_a').update({ status: 'approved' }));
      await assertFails(caDb.doc('expense_claims/claim_other_a').delete());

      // Le membre CA conserve toutefois le droit de déposer sa propre note de frais personnelle comme tout adhérent
      await assertSucceeds(caDb.doc('expense_claims/claim_self_ca').set({
        groupId: 'asso_a',
        userId: 'ca_pur_a',
        montant: 22,
        motif: 'Déplacement réunion',
        status: 'pending'
      }));
      await assertFails(caDb.doc('expense_claims/claim_self_ca').update({ status: 'approved' }));

      // C. Écriture & suppression strictement refusées au badge CA pur en Diffusion & CRM
      await assertFails(caDb.doc('gigs_pipeline/gig_new').set({ groupId: 'asso_a', eventName: 'Date illégale' }));
      await assertFails(caDb.doc('gigs_pipeline/gig_a_1').update({ status: '4_valide' }));
      await assertFails(caDb.doc('gigs_pipeline/gig_a_1').delete());

      await assertFails(caDb.doc('associations/asso_a/contacts_diffusion/contact_new').set({ nom_structure: 'Mairie X' }));
      await assertFails(caDb.doc('associations/asso_a/contacts_diffusion/contact_1').update({ email: 'pirate@test.org' }));
      await assertFails(caDb.doc('associations/asso_a/contacts_diffusion/contact_1').delete());

      // D. Non-escalade inter-pôles & non-régression des pôles dédiés (Trésorier, Diffusion, Logistique, Secrétaire, CA)
      await assertSucceeds(tresorierDb.doc('transactions/tx_a_1').update({ montant: 275 }));
      await assertSucceeds(tresorierDb.doc('invoices/inv_a_1').update({ statut: 'paye' }));
      await assertSucceeds(tresorierDb.doc('expense_claims/claim_other_a').update({ status: 'approved' }));
      await assertFails(tresorierDb.doc('gigs_pipeline/gig_a_1').update({ status: '4_valide' }));
      await assertFails(tresorierDb.doc('associations/asso_a/contacts_diffusion/contact_1').delete());

      await assertSucceeds(diffusionDb.doc('gigs_pipeline/gig_a_1').update({ status: '2_option' }));
      await assertSucceeds(diffusionDb.doc('associations/asso_a/contacts_diffusion/contact_2').set({ nom_structure: 'Scène Nationale' }));
      await assertFails(diffusionDb.doc('transactions/tx_a_1').update({ montant: 1 }));

      await assertSucceeds(logistiqueDb.doc('inventory/item_a_1').update({ nom: 'Gonguê 1 Restauré' }));
      await assertFails(logistiqueDb.doc('transactions/tx_a_1').get());
      await assertFails(logistiqueDb.doc('transactions/tx_a_1').delete());
      await assertFails(logistiqueDb.doc('gigs_pipeline/gig_a_1').delete());
      await assertFails(logistiqueDb.doc('associations/asso_a/contacts_diffusion/contact_1').get());

      await assertSucceeds(secretaireDb.collection('transactions').where('groupId', '==', 'asso_a').get());
      await assertFails(secretaireDb.doc('transactions/tx_a_1').delete());
      await assertSucceeds(secretaireDb.doc('events/ev_sec_1').set({ groupId: 'asso_a', type: 'repetition', titre: 'Répétition' }));
      await assertSucceeds(secretaireDb.doc('documents/doc_sec_1').set({ groupId: 'asso_a', titre: 'Statuts', isPublic: false }));

      // Non-régression CA sur ses propres réunions (/events de type 'reunion') et CR (/documents de type 'report')
      await assertSucceeds(caDb.doc('events/reunion_ca_1').set({
        groupId: 'asso_a',
        type: 'reunion',
        titre: 'Réunion CA Mensuelle',
        reunionPrivacyMode: 'transparent'
      }));
      await assertSucceeds(caDb.doc('events/reunion_ca_1').update({ reunionPrivacyMode: 'huis_clos' }));
      await assertSucceeds(caDb.doc('documents/cr_ca_1').set({
        groupId: 'asso_a',
        type: 'report',
        categorie: 'ComptesRendus',
        titre: 'CR CA',
        isPublic: false
      }));
      await assertFails(caDb.doc('events/ev_non_reunion').set({
        groupId: 'asso_a',
        type: 'prestation',
        titre: 'Prestation hors CA'
      }));
    });

    it('2. Simple membre sans badge : refusé en lecture et écriture sur contacts_diffusion CRM (et transactions)', async () => {
      const membreDb = testEnv.authenticatedContext('membre_std_a').firestore();

      await assertFails(membreDb.doc('associations/asso_a/contacts_diffusion/contact_1').get());
      await assertFails(membreDb.collection('associations/asso_a/contacts_diffusion').get());
      await assertFails(membreDb.doc('associations/asso_a/contacts_diffusion/contact_hack').set({ nom_structure: 'Intrusion' }));
      await assertFails(membreDb.doc('associations/asso_a/contacts_diffusion/contact_1').update({ notes: 'Modifié' }));
      await assertFails(membreDb.doc('associations/asso_a/contacts_diffusion/contact_1').delete());

      await assertFails(membreDb.doc('transactions/tx_a_1').get());
      await assertFails(membreDb.collection('transactions').where('groupId', '==', 'asso_a').get());
    });

    it("3. Protection serveur des Comptes-Rendus (/documents) : blocage lecture anonyme (get & list) même si visibility == 'public', préservation list Varal membres et verrouillage écriture", async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        // Ancien CR avec visibility: 'public' résiduel
        await db.doc('documents/legacy_public_report').set({
          groupId: 'asso_a',
          titre: 'CR AG 2024',
          type: 'report',
          categorie: 'ComptesRendus',
          visibility: 'public',
          isPublic: false
        });
        // Ancien CR avec categorie 'ComptesRendus' sur groupe démo
        await db.doc('documents/legacy_cat_report').set({
          groupId: 'demo',
          titre: 'CR Bureau',
          categorie: 'ComptesRendus',
          visibility: 'public'
        });
        // CR huis clos interne
        await db.doc('documents/restricted_huis_clos_report').set({
          groupId: 'asso_a',
          titre: 'CR Bureau Huis Clos',
          type: 'report',
          categorie: 'ComptesRendus',
          visibility: 'restricted',
          reunionPrivacyMode: 'huis_clos',
          isPublic: false
        });
        // Document vitrine public légitime (hors compte-rendu)
        await db.doc('documents/showcase_press_kit').set({
          groupId: 'asso_a',
          titre: 'Dossier de Presse Officiel',
          type: 'pdf',
          categorie: 'Communication',
          showInVitrine: true,
          visibility: 'public',
          isPublic: true
        });
      });

      const unauthDb = testEnv.unauthenticatedContext().firestore();
      const otherGroupCaDb = testEnv.authenticatedContext('ca_other_asso').firestore();
      const membreDb = testEnv.authenticatedContext('membre_std_a').firestore();

      // Visiteur non authentifié : refusé en get ET en list sur les CR, même avec visibility == 'public' ou groupId == 'demo'
      await assertFails(unauthDb.doc('documents/legacy_public_report').get());
      await assertFails(unauthDb.doc('documents/legacy_cat_report').get());
      await assertFails(unauthDb.doc('documents/restricted_huis_clos_report').get());
      await assertFails(unauthDb.collection('documents').where('type', '==', 'report').get());
      await assertFails(unauthDb.collection('documents').where('visibility', '==', 'public').get());
      await assertFails(unauthDb.collection('documents').where('groupId', '==', 'asso_a').get());

      // Le document vitrine légitime (hors CR) reste accessible en lecture anonyme (get et list where isPublic == true)
      await assertSucceeds(unauthDb.doc('documents/showcase_press_kit').get());
      await assertSucceeds(unauthDb.collection('documents').where('isPublic', '==', true).get());

      // Un utilisateur authentifié d'une autre association ne peut pas non plus lire le CR legacy visibility == 'public'
      await assertFails(otherGroupCaDb.doc('documents/legacy_public_report').get());

      // Non-régression « Rules are not filters » pour useVaralData.js : le list par groupId d'un membre connecté du groupe fonctionne
      await assertSucceeds(membreDb.collection('documents').where('groupId', '==', 'asso_a').get());

      // Verrouillage create / update / delete sur les documents type == 'report' face à un membre non habilité
      await assertFails(membreDb.doc('documents/forged_report').set({
        groupId: 'asso_a',
        type: 'report',
        categorie: 'ComptesRendus',
        titre: 'Faux CR injecté',
        isPublic: false
      }));
      await assertFails(membreDb.doc('documents/legacy_public_report').update({
        texte: 'Falsification du PV'
      }));
      await assertFails(membreDb.doc('documents/legacy_public_report').delete());

      // Le compteur de vues Varal (lectures / viewCount) reste fonctionnel pour les membres du groupe
      await assertSucceeds(membreDb.doc('documents/legacy_public_report').update({
        viewCount: 1
      }));
    });

    it('4. Cycle de vie CR sur /events/{id} : autorise redacteur/validateur délégué avec compteRenduUpdatedAt et auto-validation J+7, refuse la mutation de reunionPrivacyMode ou compteRenduValidators par un membre ordinaire', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('events/reunion_1').set({
          groupId: 'asso_a',
          type: 'reunion',
          titre: 'CA Trimestriel',
          date: '2026-11-15T19:00:00',
          redacteurId: 'redacteur_delegue_a',
          redacteurName: 'Lucas Rédacteur',
          targetGroup: 'ca',
          reunionPrivacyMode: 'huis_clos',
          hideAgendaFromNonTarget: true,
          audience: 'ca',
          portee: 'ca',
          pointsOrdreDuJour: [{ id: 'p1', titre: 'Bilan moral', notesCR: 'Initial' }],
          compteRenduStatus: 'brouillon',
          compteRenduApprovals: {},
          compteRenduValidators: []
        });
      });

      const redacteurDb = testEnv.authenticatedContext('redacteur_delegue_a').firestore();
      const validateurDb = testEnv.authenticatedContext('validateur_delegue_a').firestore();
      const membreDb = testEnv.authenticatedContext('membre_std_a').firestore();
      const nowIso = '2026-12-11T14:00:00.000Z';

      // A. Membre ordinaire non impliqué : refus strict sur reunionPrivacyMode, compteRenduValidators et pointsOrdreDuJour
      await assertFails(membreDb.doc('events/reunion_1').update({
        reunionPrivacyMode: 'public'
      }));
      await assertFails(membreDb.doc('events/reunion_1').update({
        targetGroup: 'all',
        hideAgendaFromNonTarget: false
      }));
      await assertFails(membreDb.doc('events/reunion_1').update({
        compteRenduValidators: [{ uid: 'membre_std_a', displayName: 'Intrus' }]
      }));
      await assertFails(membreDb.doc('events/reunion_1').update({
        pointsOrdreDuJour: [{ id: 'p1', titre: 'Sabotage ODJ', notesCR: 'Faux texte' }],
        compteRenduUpdatedAt: nowIso
      }));

      // B. Membre ordinaire : RSVP, suggestions d'ODJ et propositions CR restent 100 % fonctionnels
      await assertSucceeds(membreDb.doc('events/reunion_1').update({
        inscriptions: [{ userId: 'membre_std_a', userName: 'Membre Std', status: 'present' }]
      }));
      await assertSucceeds(membreDb.doc('events/reunion_1').update({
        suggestionsOrdreDuJour: [{ id: 's1', userId: 'membre_std_a', titre: 'Question diverse', status: 'en_attente' }]
      }));
      await assertSucceeds(membreDb.doc('events/reunion_1').update({
        propositionsCR: [{ id: 'pr1', pointId: 'p1', userId: 'membre_std_a', texte: 'Précision chiffre', traitee: false }]
      }));

      // C. Rédacteur délégué (sans badge statutaire) : sauvegarde brouillon avec compteRenduUpdatedAt + soumission en relecture autorisées
      await assertSucceeds(redacteurDb.doc('events/reunion_1').update({
        pointsOrdreDuJour: [{ id: 'p1', titre: 'Bilan moral', notesCR: 'Adopté à l unanimité' }],
        compteRenduStatus: 'brouillon',
        compteRenduUpdatedAt: nowIso
      }));
      await assertSucceeds(redacteurDb.doc('events/reunion_1').update({
        pointsOrdreDuJour: [{ id: 'p1', titre: 'Bilan moral', notesCR: 'Adopté à l unanimité' }],
        compteRenduStatus: 'attente_relecture',
        compteRenduApprovals: {},
        autoValidateAfter7Days: true,
        compteRenduSubmittedAt: nowIso,
        compteRenduUpdatedAt: nowIso,
        compteRenduAutoValidateAt: '2026-12-18T14:00:00.000Z',
        compteRenduValidationMode: 'custom_users',
        compteRenduValidationTags: [],
        compteRenduValidators: [{ uid: 'validateur_delegue_a', displayName: 'Validateur Délégué' }]
      }));

      // D. Validateur délégué : vote avec compteRenduUpdatedAt autorisé sur sa propre clé, refusé sur la clé d'autrui
      await assertFails(membreDb.doc('events/reunion_1').update({
        compteRenduApprovals: {
          validateur_delegue_a: { approved: true, date: nowIso, userName: 'Usurpation' }
        },
        compteRenduUpdatedAt: nowIso
      }));

      await assertSucceeds(validateurDb.doc('events/reunion_1').update({
        compteRenduApprovals: {
          validateur_delegue_a: { approved: true, date: nowIso, commentaire: 'RAS', userName: 'Validateur Délégué' }
        },
        compteRenduUpdatedAt: nowIso
      }));

      // Publication finale au Varal (/documents + passage de /events en 'publie') par le validateur sans altération de confidentialité
      await assertSucceeds(validateurDb.doc('documents/cr_reunion_1').set({
        groupId: 'asso_a',
        eventId: 'reunion_1',
        type: 'report',
        categorie: 'ComptesRendus',
        titre: 'CR du 15/11/2026',
        texte: '### Bilan moral\n\nAdopté',
        visibility: 'restricted',
        isPublic: false
      }));
      // Impossible de profiter de la publication pour ouvrir reunionPrivacyMode en 'public'
      await assertFails(validateurDb.doc('events/reunion_1').update({
        compteRenduStatus: 'publie',
        compteRenduVaralId: 'cr_reunion_1',
        reunionPrivacyMode: 'public'
      }));
      await assertSucceeds(validateurDb.doc('events/reunion_1').update({
        compteRenduStatus: 'publie',
        compteRenduVaralId: 'cr_reunion_1',
        compteRenduUpdatedAt: nowIso,
        targetGroup: 'ca',
        reunionPrivacyMode: 'huis_clos',
        hideAgendaFromNonTarget: true,
        audience: 'ca',
        portee: 'ca',
        pointsOrdreDuJour: [{ id: 'p1', titre: 'Bilan moral', notesCR: 'Adopté à l unanimité' }]
      }));

      // E. Auto-validation J+7 (checkAndExecuteAutoValidation) préservée sur une réunion éligible
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().doc('events/reunion_autoval').set({
          groupId: 'asso_a',
          type: 'reunion',
          titre: 'Réunion Auto J+7',
          date: '2026-11-01T19:00:00',
          targetGroup: 'all',
          reunionPrivacyMode: 'public',
          hideAgendaFromNonTarget: false,
          audience: 'publique',
          portee: 'publique',
          pointsOrdreDuJour: [{ id: 'p1', titre: 'Point auto', notesCR: 'RAS' }],
          compteRenduStatus: 'attente_relecture',
          autoValidateAfter7Days: true,
          compteRenduAutoValidateAt: '2026-11-08T19:00:00.000Z',
          compteRenduApprovals: {}
        });
      });

      await assertSucceeds(membreDb.doc('documents/cr_reunion_autoval').set({
        groupId: 'asso_a',
        eventId: 'reunion_autoval',
        type: 'report',
        categorie: 'ComptesRendus',
        titre: 'CR du 01/11/2026',
        visibility: 'members',
        isPublic: false
      }));
      await assertSucceeds(membreDb.doc('events/reunion_autoval').update({
        compteRenduStatus: 'publie',
        compteRenduVaralId: 'cr_reunion_autoval',
        compteRenduAutoValidated: true,
        compteRenduAutoValidatedAt: nowIso,
        targetGroup: 'all',
        reunionPrivacyMode: 'public',
        hideAgendaFromNonTarget: false,
        audience: 'publique',
        portee: 'publique',
        pointsOrdreDuJour: [{ id: 'p1', titre: 'Point auto', notesCR: 'RAS' }]
      }));
    });

    it('5. Fermeture de la collection morte /reunions/{id} aux non-Super-Admins (lecture Super-Admin seule, écriture toujours refusée)', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().doc('reunions/old_reunion_1').set({
          groupId: 'asso_a',
          titre: 'Reliquat historique'
        });
      });

      const unauthDb = testEnv.unauthenticatedContext().firestore();
      const membreDb = testEnv.authenticatedContext('membre_std_a').firestore();
      const caDb = testEnv.authenticatedContext('ca_pur_a').firestore();
      const secretaireDb = testEnv.authenticatedContext('secretaire_pur_a').firestore();
      const presidenteDb = testEnv.authenticatedContext('presidente_a').firestore();
      const sysAdminDb = testEnv.authenticatedContext('sys_admin_2c').firestore();

      for (const clientDb of [unauthDb, membreDb, caDb, secretaireDb, presidenteDb]) {
        await assertFails(clientDb.doc('reunions/old_reunion_1').get());
        await assertFails(clientDb.collection('reunions').where('groupId', '==', 'asso_a').get());
        await assertFails(clientDb.doc('reunions/new_reunion').set({ groupId: 'asso_a', titre: 'Interdit' }));
        await assertFails(clientDb.doc('reunions/old_reunion_1').delete());
      }

      // Seul le Super-Admin plateforme conserve la lecture d'audit, et toute écriture est verrouillée (allow write: if false)
      await assertSucceeds(sysAdminDb.doc('reunions/old_reunion_1').get());
      await assertFails(sysAdminDb.doc('reunions/new_reunion').set({ groupId: 'asso_a', titre: 'Même sysadmin bloqué en écriture' }));
      await assertFails(sysAdminDb.doc('reunions/old_reunion_1').delete());
    });
  });

  describe('Lot 4 / Palier 4C — Workflow complet du Pôle Diffusion (Devis, Encaissement atomique, Options /events, Compteur billing)', () => {
    const activeProfile = (groupId, tags, role = 'membre') => ({
      role,
      tags,
      groupId,
      statutActuel: 'active',
      onboardingCompleted: true
    });

    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('associations/assoA').set({ nom: 'Asso A', groupId: 'assoA' });
        await db.doc('associations/assoB').set({ nom: 'Asso B', groupId: 'assoB' });

        await db.doc('users/diffusion_pur').set(activeProfile('assoA', ['Diffusion']));
        await db.doc('users/diffusion_b').set(activeProfile('assoB', ['Diffusion']));
        await db.doc('users/ca_pur').set(activeProfile('assoA', ['CA']));
        await db.doc('users/membre_simple').set(activeProfile('assoA', []));
        await db.doc('users/tresorier_pur').set(activeProfile('assoA', ['Trésorier']));
        await db.doc('users/secretaire_pur').set(activeProfile('assoA', ['Secrétaire']));
        await db.doc('users/logistique_pur').set(activeProfile('assoA', ['Logistique']));
        await db.doc('users/tourneur_pur').set(activeProfile('assoA', ['Tourneur']));
        await db.doc('users/commercial_pur').set(activeProfile('assoA', ['Commercial']));
        await db.doc('users/charge_diffusion_pur').set(activeProfile('assoA', ['Chargé de diffusion']));
        await db.doc('users/booking_role_pur').set(activeProfile('assoA', [], 'booking'));

        await db.doc('invoices/inv_gig_devis').set({
          groupId: 'assoA', gigId: 'gig_1', type: 'devis', statut: 'devis', montantTTC: 900
        });
        await db.doc('invoices/inv_gig_payee').set({
          groupId: 'assoA', gigId: 'gig_1', type: 'facture', statut: 'payee', montantTTC: 900
        });
        await db.doc('invoices/inv_sans_gig').set({
          groupId: 'assoA', type: 'facture', statut: 'brouillon', montantTTC: 120
        });

        await db.doc('transactions/tx_grand_livre').set({
          groupId: 'assoA', type: 'recette', montant: 250, source: 'manuel'
        });
        await db.doc('transactions/inv_pay_existante').set({
          groupId: 'assoA', type: 'recette', montant: 900, source: 'facturation_gig'
        });
        await db.doc('transactions/inv_pay_etrangere').set({
          groupId: 'assoB', type: 'recette', montant: 300, source: 'facturation_gig'
        });

        await db.doc('events/option_a').set({
          groupId: 'assoA', type: 'prestation', isOption: true, gigId: 'gig_1', titre: '[OPTION] Festival'
        });
        await db.doc('events/option_b').set({
          groupId: 'assoB', type: 'prestation', isOption: true, gigId: 'gig_b', titre: '[OPTION] Autre troupe'
        });
        await db.doc('events/prestation_libre_a').set({
          groupId: 'assoA', type: 'prestation', titre: 'Prestation sans dossier'
        });
        await db.doc('events/reunion_a').set({
          groupId: 'assoA', type: 'reunion', titre: 'Réunion CA'
        });
        await db.doc('gigs_pipeline/gig_1').set({
          groupId: 'assoA', eventName: 'Festival', status: '1_demande'
        });
      });
    });

    it('1. Diffusion pur : devis & factures liés à une prestation (create/update, delete limité aux brouillons et devis)', async () => {
      const db = testEnv.authenticatedContext('diffusion_pur').firestore();

      await assertSucceeds(db.doc('invoices/inv_nouvelle').set({
        groupId: 'assoA', gigId: 'gig_1', type: 'devis', statut: 'devis', montantTTC: 1500
      }));
      await assertSucceeds(db.doc('invoices/inv_gig_devis').update({ montantTTC: 1000, statut: 'facture_emise' }));
      await assertSucceeds(db.doc('invoices/inv_gig_payee').update({ notes: 'Relance courrier' }));

      // Hors prestation, cross-tenant ou détournement du lien gigId : refusé
      await assertFails(db.doc('invoices/inv_orpheline').set({ groupId: 'assoA', type: 'facture', montantTTC: 10 }));
      await assertFails(db.doc('invoices/inv_orpheline_vide').set({ groupId: 'assoA', gigId: '', montantTTC: 10 }));
      await assertFails(db.doc('invoices/inv_autre_asso').set({ groupId: 'assoB', gigId: 'gig_1', montantTTC: 10 }));
      await assertFails(db.doc('invoices/inv_gig_devis').update({ gigId: 'gig_2' }));
      await assertFails(db.doc('invoices/inv_gig_devis').update({ groupId: 'assoB' }));
      await assertFails(db.doc('invoices/inv_sans_gig').update({ montantTTC: 1 }));

      // Suppression : brouillon/devis lié uniquement, jamais une facture payée ni un document hors prestation
      await assertFails(db.doc('invoices/inv_gig_payee').delete());
      await assertFails(db.doc('invoices/inv_sans_gig').delete());
      await assertSucceeds(db.doc('invoices/inv_nouvelle').delete());
    });

    it('2. Diffusion pur : encaissement atomique runTransaction (compteur billing_2026 + transaction déterministe inv_pay_)', async () => {
      const db = testEnv.authenticatedContext('diffusion_pur').firestore();
      const counterRef = db.doc('associations/assoA/counters/billing_2026');

      // Lecture d'un compteur inexistant puis incrémentation
      await assertSucceeds(counterRef.get());
      await assertSucceeds(counterRef.set({ groupId: 'assoA', value: 1 }));
      await assertSucceeds(counterRef.update({ value: 2 }));
      await assertFails(counterRef.delete());

      const txRef = db.doc('transactions/inv_pay_123');
      await assertSucceeds(txRef.get());
      await assertSucceeds(db.runTransaction(async (tx) => {
        const counterSnap = await tx.get(counterRef);
        const existingTx = await tx.get(txRef);
        if (!existingTx.exists) {
          tx.set(txRef, {
            groupId: 'assoA', source: 'facturation_gig', type: 'recette', montant: 500, invoiceId: 'inv_gig_devis'
          });
        }
        tx.update(counterRef, { value: counterSnap.data().value + 1 });
      }));
      await assertSucceeds(txRef.get());
      await assertSucceeds(db.doc('transactions/gig_acompte_abc').set({
        groupId: 'assoA', source: 'facturation_gig', type: 'recette', montant: 200
      }));
      await assertSucceeds(db.doc('transactions/inv_pay_existante').get());
    });

    it('3. Diffusion pur : Grand Livre /transactions verrouillé (list, update, delete, dépenses, clés libres, cross-tenant)', async () => {
      const db = testEnv.authenticatedContext('diffusion_pur').firestore();

      await assertFails(db.collection('transactions').where('groupId', '==', 'assoA').get());
      await assertFails(db.doc('transactions/inv_pay_existante').delete());
      await assertFails(db.doc('transactions/inv_pay_existante').update({ montant: 1 }));
      await assertFails(db.doc('transactions/tx_grand_livre').delete());
      await assertFails(db.doc('transactions/tx_grand_livre').get());

      await assertFails(db.doc('transactions/inv_pay_depense').set({
        groupId: 'assoA', source: 'facturation_gig', type: 'depense', montant: 50
      }));
      await assertFails(db.doc('transactions/inv_pay_source_libre').set({
        groupId: 'assoA', source: 'manuel', type: 'recette', montant: 50
      }));
      await assertFails(db.doc('transactions/tx_cle_libre').set({
        groupId: 'assoA', source: 'facturation_gig', type: 'recette', montant: 50
      }));
      await assertFails(db.doc('transactions/inv_pay_autre_asso').set({
        groupId: 'assoB', source: 'facturation_gig', type: 'recette', montant: 50
      }));
      await assertFails(db.doc('transactions/inv_pay_etrangere').get());
    });

    it('4. Diffusion pur : options /events de prestation (create, levée d\'option, suppression) et refus sur réunion / cross-tenant', async () => {
      const db = testEnv.authenticatedContext('diffusion_pur').firestore();

      await assertSucceeds(db.doc('events/option_nouvelle').set({
        groupId: 'assoA', type: 'prestation', isOption: true, gigId: 'gig_2', titre: '[OPTION] Carnaval'
      }));
      await assertSucceeds(db.doc('events/option_nouvelle').update({
        isOption: false, titre: 'Carnaval confirmé', lieu: 'Place du Capitole'
      }));
      await assertSucceeds(db.doc('events/option_a').update({ horaire: '21:00' }));
      await assertSucceeds(db.doc('events/option_a').delete());
      await assertSucceeds(db.doc('events/option_nouvelle').delete());

      // Prestation sans option ni dossier lié : suppression refusée
      await assertFails(db.doc('events/prestation_libre_a').delete());

      // Type réunion, détournement de type et cross-tenant : refusés
      await assertFails(db.doc('events/reunion_creee').set({ groupId: 'assoA', type: 'reunion', titre: 'Interdit' }));
      await assertFails(db.doc('events/reunion_a').update({ titre: 'Modifié' }));
      await assertFails(db.doc('events/reunion_a').delete());
      await assertFails(db.doc('events/prestation_libre_a').update({ type: 'reunion' }));
      await assertFails(db.doc('events/prestation_libre_a').update({ groupId: 'assoB' }));
      await assertFails(db.doc('events/option_b').update({ horaire: '22:00' }));
      await assertFails(db.doc('events/option_b').delete());
      await assertFails(db.doc('events/option_b_creee').set({
        groupId: 'assoB', type: 'prestation', isOption: true, gigId: 'gig_b2'
      }));

      // Le pipeline Diffusion reste accessible
      await assertSucceeds(db.doc('gigs_pipeline/gig_1').update({ status: '2_option' }));
    });

    it('5. Diffusion de l\'asso B : aucun accès cross-tenant sur les documents de l\'asso A', async () => {
      const db = testEnv.authenticatedContext('diffusion_b').firestore();

      await assertFails(db.doc('invoices/inv_gig_devis').update({ montantTTC: 1 }));
      await assertFails(db.doc('invoices/inv_gig_devis').delete());
      await assertFails(db.doc('invoices/inv_intrusion').set({ groupId: 'assoA', gigId: 'gig_1' }));
      await assertFails(db.doc('associations/assoA/counters/billing_2026').get());
      await assertFails(db.doc('associations/assoA/counters/billing_2026').set({ groupId: 'assoA', value: 9 }));
      await assertFails(db.doc('transactions/inv_pay_existante').get());
      await assertFails(db.doc('transactions/inv_pay_intrusion').set({
        groupId: 'assoA', source: 'facturation_gig', type: 'recette', montant: 1
      }));
      await assertFails(db.doc('events/option_a').update({ horaire: '23:00' }));
      await assertFails(db.doc('events/option_a').delete());
      await assertSucceeds(db.doc('associations/assoB/counters/billing_2026').set({ groupId: 'assoB', value: 1 }));
    });

    it('6. Badge CA pur & simple membre : toujours refusés en écriture (invoices, transactions, counters, gigs_pipeline, events de prestation)', async () => {
      for (const uid of ['ca_pur', 'membre_simple']) {
        const db = testEnv.authenticatedContext(uid).firestore();

        await assertFails(db.doc('invoices/inv_intrusion').set({ groupId: 'assoA', gigId: 'gig_1', montantTTC: 1 }));
        await assertFails(db.doc('invoices/inv_gig_devis').update({ montantTTC: 1 }));
        await assertFails(db.doc('invoices/inv_gig_devis').delete());

        await assertFails(db.doc('transactions/inv_pay_intrusion').set({
          groupId: 'assoA', source: 'facturation_gig', type: 'recette', montant: 1
        }));
        await assertFails(db.doc('transactions/tx_grand_livre').update({ montant: 1 }));
        await assertFails(db.doc('transactions/tx_grand_livre').delete());

        await assertFails(db.doc('associations/assoA/counters/billing_2026').set({ groupId: 'assoA', value: 1 }));
        await assertFails(db.doc('associations/assoA/counters/billing_2026').get());
        await assertFails(db.doc('associations/assoA/counters/billing_2026').delete());

        await assertFails(db.doc('gigs_pipeline/gig_intrusion').set({ groupId: 'assoA', eventName: 'Intrus' }));
        await assertFails(db.doc('gigs_pipeline/gig_1').update({ status: '9_annule' }));
        await assertFails(db.doc('gigs_pipeline/gig_1').delete());

        await assertFails(db.doc('events/prestation_intrusion').set({
          groupId: 'assoA', type: 'prestation', isOption: true, gigId: 'gig_1'
        }));
        await assertFails(db.doc('events/option_a').update({ horaire: '20:00' }));
        await assertFails(db.doc('events/option_a').delete());
      }

      // Garantie Palier 2C : la lecture consultative du CA est préservée, celle du simple membre non
      const caDb = testEnv.authenticatedContext('ca_pur').firestore();
      const membreDb = testEnv.authenticatedContext('membre_simple').firestore();
      await assertSucceeds(caDb.doc('transactions/tx_grand_livre').get());
      await assertSucceeds(caDb.doc('invoices/inv_gig_devis').get());
      await assertFails(membreDb.doc('transactions/tx_grand_livre').get());
      await assertFails(membreDb.doc('transactions/inv_pay_inexistante').get());
    });

    it('7. Tags Diffusion cohérents : Tourneur, Commercial, Chargé de diffusion et rôle booking autorisés ; Secrétaire, Logistique, CA et membre refusés', async () => {
      const counterPath = 'associations/assoA/counters/billing_2026';
      for (const uid of ['diffusion_pur', 'tourneur_pur', 'commercial_pur', 'charge_diffusion_pur', 'booking_role_pur']) {
        const db = testEnv.authenticatedContext(uid).firestore();
        await assertSucceeds(db.doc(counterPath).set({ groupId: 'assoA', value: 1 }));
        await assertSucceeds(db.doc('gigs_pipeline/gig_1').update({ status: '3_confirme' }));
      }
      for (const uid of ['secretaire_pur', 'logistique_pur', 'ca_pur', 'membre_simple']) {
        const db = testEnv.authenticatedContext(uid).firestore();
        await assertFails(db.doc(counterPath).set({ groupId: 'assoA', value: 1 }));
        await assertFails(db.doc('gigs_pipeline/gig_1').update({ status: '3_confirme' }));
      }
    });

    it('8. Régression Trésorier : conserve la gestion complète des factures, du Grand Livre et du compteur', async () => {
      const db = testEnv.authenticatedContext('tresorier_pur').firestore();

      await assertSucceeds(db.doc('invoices/inv_sans_gig').update({ montantTTC: 130 }));
      await assertSucceeds(db.doc('invoices/inv_gig_payee').delete());
      await assertSucceeds(db.collection('transactions').where('groupId', '==', 'assoA').get());
      await assertSucceeds(db.doc('transactions/tx_libre_tresorier').set({
        groupId: 'assoA', type: 'depense', montant: 40, source: 'manuel'
      }));
      await assertSucceeds(db.doc('transactions/tx_grand_livre').delete());
      await assertSucceeds(db.doc('associations/assoA/counters/billing_2026').set({ groupId: 'assoA', value: 4 }));
      await assertFails(db.doc('associations/assoA/counters/billing_2026').delete());
      await assertFails(db.doc('associations/assoB/counters/billing_2026').set({ groupId: 'assoB', value: 1 }));
    });
  });

  describe('Brique 1 — Alignement SSOT Dançador (Firestore & Storage)', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('associations/assoA').set({ nom: 'Asso A', groupId: 'assoA' });
        await db.doc('associations/assoB').set({ nom: 'Asso B', groupId: 'assoB' });

        await db.doc('users/mestra_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['mestra de dança'],
          statutActuel: 'active',
        });
        await db.doc('users/maitre_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['maître de danse'],
          statutActuel: 'active',
        });
        await db.doc('users/writer_flag_a').set({
          groupId: 'assoA',
          role: 'membre',
          canWriteDansador: true,
          statutActuel: 'active',
        });
        await db.doc('users/eleve_a').set({
          groupId: 'assoA',
          role: 'eleve',
          statutActuel: 'active',
        });
        await db.doc('users/membre_b').set({
          groupId: 'assoB',
          role: 'membre',
          statutActuel: 'active',
        });

        await db.doc('events/event_asso_a').set({
          groupId: 'assoA',
          title: 'Répétition Danse',
          type: 'repetition',
          includesDance: true,
        });
        await db.doc('events/event_asso_b').set({
          groupId: 'assoB',
          title: 'Spectacle Asso B',
          type: 'prestation',
          includesDance: true,
        });
      });
    });

    it('1. Profils Dançador (mestra de dança, maître de danse, canWriteDansador) : CRUD choreographies/programs/audio_masters et champs whitelistés sur /events', async () => {
      for (const uid of ['mestra_a', 'maitre_a', 'writer_flag_a']) {
        const db = testEnv.authenticatedContext(uid).firestore();

        // CRUD sur choreographies, programs et audio_masters du groupe
        const choreoRef = db.doc(`choreographies/choreo_${uid}`);
        await assertSucceeds(choreoRef.set({
          title: 'Chorégraphie Test',
          tenantId: 'assoA',
          groupId: 'assoA',
          ownerId: uid,
          isPublished: false,
        }));
        await assertSucceeds(choreoRef.update({ isPublished: true, groupId: 'assoA', tenantId: 'assoA' }));
        await assertSucceeds(choreoRef.delete());

        const progRef = db.doc(`programs/prog_${uid}`);
        await assertSucceeds(progRef.set({
          title: 'Programme Scène',
          tenantId: 'assoA',
          groupId: 'assoA',
          ownerId: uid,
          sequence: [],
        }));
        await assertSucceeds(progRef.update({ title: 'Programme Scène v2', groupId: 'assoA', tenantId: 'assoA' }));
        await assertSucceeds(progRef.delete());

        const audioRef = db.doc(`audio_masters/audio_${uid}`);
        await assertSucceeds(audioRef.set({
          nom: 'Boucle Gonguê',
          bpm: 118,
          audioUrl: 'https://storage.example/boucle.mp3',
          groupId: 'assoA',
          tenantId: 'assoA',
          ownerId: uid,
          visibility: 'private',
          categorie: 'section',
        }));
        await assertSucceeds(audioRef.update({ bpm: 122, groupId: 'assoA', tenantId: 'assoA' }));
        await assertSucceeds(audioRef.delete());

        // Mise à jour autorisée des seuls champs Dançador sur /events/{id} du même groupId
        await assertSucceeds(db.doc('events/event_asso_a').update({
          linkedProgramId: `prog_${uid}`,
          dancadorChoreoIds: [`choreo_${uid}`],
          dancadorStepsIds: ['pas_1'],
          costumeId: 'costume_1',
          casting: { eleves: ['eleve_a'], mestres: [uid] },
        }));

        // Refus strict des champs administratifs ou financiers et du cross-tenant sur /events
        await assertFails(db.doc('events/event_asso_a').update({ title: 'Titre piraté' }));
        await assertFails(db.doc('events/event_asso_a').update({ montantRecette: 9999 }));
        await assertFails(db.doc('events/event_asso_b').update({ linkedProgramId: `prog_${uid}` }));
      }

      // Un élève standard du groupe est refusé en écriture sur Dançador et /events
      const eleveDb = testEnv.authenticatedContext('eleve_a').firestore();
      await assertFails(eleveDb.doc('choreographies/choreo_eleve').set({
        title: 'Interdit',
        tenantId: 'assoA',
        groupId: 'assoA',
      }));
      await assertFails(eleveDb.doc('events/event_asso_a').update({ linkedProgramId: 'prog_hack' }));
    });

    it('2. Storage /spritesheets/{groupId}/pas1.webp : écriture mestra de dança, lecture élève même groupe, refus élève en écriture et cross-tenant', async () => {
      const mestraSt = testEnv.authenticatedContext('mestra_a').storage();
      const eleveSt = testEnv.authenticatedContext('eleve_a').storage();
      const membreBSt = testEnv.authenticatedContext('membre_b').storage();

      await assertSucceeds(
        mestraSt.ref('spritesheets/assoA/pas1.webp').putString('webp-data', 'raw', { contentType: 'image/webp' })
      );
      await assertSucceeds(eleveSt.ref('spritesheets/assoA/pas1.webp').getDownloadURL());
      await assertFails(
        eleveSt.ref('spritesheets/assoA/pas2.webp').putString('webp-data', 'raw', { contentType: 'image/webp' })
      );
      await assertFails(membreBSt.ref('spritesheets/assoA/pas1.webp').getDownloadURL());
    });

    it('3. Storage /audios/{groupId}/boucle.mp3 : privé par groupId (mestra écrit, élève lit, autre groupe et /audios/default refusés)', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.storage().ref('audios/default/boucle.mp3').putString('mp3', 'raw', { contentType: 'audio/mpeg' });
      });

      const mestraSt = testEnv.authenticatedContext('mestra_a').storage();
      const eleveSt = testEnv.authenticatedContext('eleve_a').storage();
      const membreBSt = testEnv.authenticatedContext('membre_b').storage();

      await assertSucceeds(
        mestraSt.ref('audios/assoA/boucle.mp3').putString('mp3-data', 'raw', { contentType: 'audio/mpeg' })
      );
      await assertSucceeds(eleveSt.ref('audios/assoA/boucle.mp3').getDownloadURL());
      await assertFails(membreBSt.ref('audios/assoA/boucle.mp3').getDownloadURL());
      await assertFails(eleveSt.ref('audios/default/boucle.mp3').getDownloadURL());
      await assertFails(membreBSt.ref('audios/default/boucle.mp3').getDownloadURL());
    });

    it('4. Storage /videos/{groupId}/pas1.webm vs legacy /videos/capture_1.webm : isolation multi-tenant et non-régression', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.storage().ref('videos/capture_1.webm').putString('legacy', 'raw', { contentType: 'video/webm' });
      });

      const mestraSt = testEnv.authenticatedContext('mestra_a').storage();
      const eleveSt = testEnv.authenticatedContext('eleve_a').storage();
      const membreBSt = testEnv.authenticatedContext('membre_b').storage();

      // Dossier cloisonné /videos/{groupId}/**
      await assertSucceeds(
        mestraSt.ref('videos/assoA/pas1.webm').putString('vid-data', 'raw', { contentType: 'video/webm' })
      );
      await assertSucceeds(eleveSt.ref('videos/assoA/pas1.webm').getDownloadURL());
      await assertFails(
        eleveSt.ref('videos/assoA/pas2.webm').putString('vid-data', 'raw', { contentType: 'video/webm' })
      );
      await assertFails(membreBSt.ref('videos/assoA/pas1.webm').getDownloadURL());
      await assertFails(
        membreBSt.ref('videos/assoA/pas_hack.webm').putString('vid-data', 'raw', { contentType: 'video/webm' })
      );
      await assertSucceeds(mestraSt.ref('videos/assoA/pas1.webm').delete());

      // Non-régression legacy /videos/{videoFile}
      await assertSucceeds(eleveSt.ref('videos/capture_1.webm').getDownloadURL());
      await assertFails(
        eleveSt.ref('videos/capture_1.webm').putString('overwrite', 'raw', { contentType: 'video/webm' })
      );
      await assertFails(membreBSt.ref('videos/capture_1.webm').delete());
    });

    it('5. Collection /dancador_signs & Storage /spritesheets/{groupId}/vignettes/{assetId}.webp : CRUD mestra/canWriteDansador, lecture élève + public, refus élève/cross-tenant', async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('dancador_signs/sign_public').set({
          nom: 'Appel Public Universel',
          groupId: 'global',
          tenantId: 'global',
          visibility: 'public',
          dureeMesures: 1,
        });
        await db.doc('dancador_signs/sign_asso_b').set({
          nom: 'Signe Privé Asso B',
          groupId: 'assoB',
          tenantId: 'assoB',
          visibility: 'private',
          dureeMesures: 1,
        });
      });

      const mestraDb = testEnv.authenticatedContext('mestra_a').firestore();
      const writerFlagDb = testEnv.authenticatedContext('writer_flag_a').firestore();
      const eleveDb = testEnv.authenticatedContext('eleve_a').firestore();
      const membreBDb = testEnv.authenticatedContext('membre_b').firestore();

      // CRUD autorisé pour mestra de dança et canWriteDansador sur leur groupId
      const signMestraRef = mestraDb.doc('dancador_signs/sign_mestra_a');
      await assertSucceeds(signMestraRef.set({
        nom: 'Appel Virada',
        groupId: 'assoA',
        tenantId: 'assoA',
        ownerId: 'mestra_a',
        visibility: 'private',
        dureeMesures: 1,
      }));
      await assertSucceeds(signMestraRef.update({
        nom: 'Appel Virada v2',
        groupId: 'assoA',
        tenantId: 'assoA',
      }));

      const signFlagRef = writerFlagDb.doc('dancador_signs/sign_flag_a');
      await assertSucceeds(signFlagRef.set({
        nom: 'Préparation Salut',
        groupId: 'assoA',
        tenantId: 'assoA',
        ownerId: 'writer_flag_a',
        visibility: 'private',
        dureeMesures: 1,
      }));
      await assertSucceeds(signFlagRef.update({ nom: 'Préparation Salut v2', groupId: 'assoA', tenantId: 'assoA' }));
      await assertSucceeds(signFlagRef.delete());

      // Lecture autorisée pour un élève du même groupId et sur un signe visibility: 'public'
      await assertSucceeds(eleveDb.doc('dancador_signs/sign_mestra_a').get());
      await assertSucceeds(eleveDb.doc('dancador_signs/sign_public').get());

      // Refus d'écriture pour l'élève
      await assertFails(eleveDb.doc('dancador_signs/sign_eleve_forged').set({
        nom: 'Signe Interdit',
        groupId: 'assoA',
        tenantId: 'assoA',
        ownerId: 'eleve_a',
        visibility: 'private',
      }));
      await assertFails(eleveDb.doc('dancador_signs/sign_mestra_a').update({
        nom: 'Modif Interdite',
        groupId: 'assoA',
        tenantId: 'assoA',
      }));
      await assertFails(eleveDb.doc('dancador_signs/sign_mestra_a').delete());

      // Refus cross-tenant (lecture et écriture)
      await assertFails(membreBDb.doc('dancador_signs/sign_mestra_a').get());
      await assertFails(mestraDb.doc('dancador_signs/sign_asso_b').get());
      await assertFails(mestraDb.doc('dancador_signs/sign_asso_b').update({
        nom: 'Sabotage Cross-Tenant',
        groupId: 'assoB',
        tenantId: 'assoB',
      }));
      await assertFails(mestraDb.doc('dancador_signs/sign_cross_forged').set({
        nom: 'Faux Signe B',
        groupId: 'assoB',
        tenantId: 'assoB',
        ownerId: 'mestra_a',
        visibility: 'private',
      }));

      // Suppression autorisée pour mestra_a
      await assertSucceeds(signMestraRef.delete());

      // Storage : upload vignette transparente sous /spritesheets/{groupId}/vignettes/{assetId}.webp
      const mestraSt = testEnv.authenticatedContext('mestra_a').storage();
      const eleveSt = testEnv.authenticatedContext('eleve_a').storage();
      const membreBSt = testEnv.authenticatedContext('membre_b').storage();
      const vignettePath = 'spritesheets/assoA/vignettes/sign-123.webp';

      await assertSucceeds(
        mestraSt.ref(vignettePath).putString('webp-vignette', 'raw', {
          contentType: 'image/webp',
          customMetadata: { ownerId: 'mestra_a', groupId: 'assoA' },
        })
      );
      await assertSucceeds(eleveSt.ref(vignettePath).getDownloadURL());
      await assertFails(
        eleveSt.ref('spritesheets/assoA/vignettes/sign-eleve.webp').putString('hack', 'raw', {
          contentType: 'image/webp',
        })
      );
      await assertFails(membreBSt.ref(vignettePath).getDownloadURL());
      await assertSucceeds(mestraSt.ref(vignettePath).delete());
    });
  });

  describe('Budget CEL (< 1 000 expressions) & non-régression update /events/{event}', () => {
    const expectPermissionDeniedWithoutCelOverflow = async (promise) => {
      let caughtError = null;
      try {
        await promise;
      } catch (err) {
        caughtError = err;
      }
      expect(caughtError).not.toBeNull();
      const message = String(caughtError?.message || caughtError || '');
      expect(message).toContain('PERMISSION_DENIED');
      expect(message).not.toContain('1000 expressions');
      expect(message).not.toContain('Unable to evaluate');
    };

    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/membre_tags_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['Batuque', 'CustomTag'],
          statutActuel: 'active',
        });
        await db.doc('users/studio_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['Communication'],
          statutActuel: 'active',
        });
        await db.doc('users/tresorier_a').set({
          groupId: 'assoA',
          role: 'tresorier',
          tags: ['Trésorerie'],
          statutActuel: 'active',
        });
        await db.doc('users/membre_b').set({
          groupId: 'assoB',
          role: 'membre',
          tags: ['Batuque'],
          statutActuel: 'active',
        });

        await db.doc('events/reunion_relecture_a').set({
          groupId: 'assoA',
          type: 'reunion',
          title: 'AG Relecture',
          redacteurId: 'autre_redacteur_a',
          compteRenduStatus: 'attente_relecture',
          compteRenduApprovals: {},
          reunionPrivacyMode: 'public',
        });
        await db.doc('events/prestation_a').set({
          groupId: 'assoA',
          type: 'prestation',
          title: 'Concert Place Centrale',
        });
      });
    });

    it('Refuse les updates /events non autorisés dans le pire cas sans atteindre le plafond de 1 000 expressions CEL', async () => {
      const membreADb = testEnv.authenticatedContext('membre_tags_a').firestore();
      const membreBDb = testEnv.authenticatedContext('membre_b').firestore();

      await expectPermissionDeniedWithoutCelOverflow(
        membreADb.doc('events/reunion_relecture_a').update({
          title: 'Titre interdit',
          compteRenduStatus: 'publie',
        })
      );
      await expectPermissionDeniedWithoutCelOverflow(
        membreADb.doc('events/prestation_a').update({
          title: 'Prestation piratée',
        })
      );
      await expectPermissionDeniedWithoutCelOverflow(
        membreBDb.doc('events/reunion_relecture_a').update({
          inscriptions: [{ userId: 'membre_b', status: 'present' }],
        })
      );
    });

    it('Préserve l\'iso-sécurité des branches réordonnées (RSVP membre, soumission publication, Studio, Trésorerie)', async () => {
      const membreADb = testEnv.authenticatedContext('membre_tags_a').firestore();
      const studioADb = testEnv.authenticatedContext('studio_a').firestore();
      const tresorierADb = testEnv.authenticatedContext('tresorier_a').firestore();

      await assertSucceeds(
        membreADb.doc('events/prestation_a').update({
          inscriptions: [{ userId: 'membre_tags_a', status: 'present' }],
          covoiturage: [{ userId: 'membre_tags_a', places: 3 }],
          updatedAt: '2026-12-14T16:00:00.000Z',
        })
      );

      await assertSucceeds(
        membreADb.doc('events/prestation_a').update({
          statutPublication: 'en_attente',
          publicationTexte: 'Texte proposé',
          publicationRedacteurId: 'membre_tags_a',
        })
      );
      await assertFails(
        membreADb.doc('events/prestation_a').update({
          statutPublication: 'publie',
          publicationTexte: 'Bypass validation',
        })
      );

      await assertSucceeds(
        studioADb.doc('events/prestation_a').update({
          socialVideoUrl: 'https://example.org/video.mp4',
          publierSurVaral: true,
        })
      );
      await assertFails(
        membreADb.doc('events/prestation_a').update({
          socialVideoUrl: 'https://example.org/hack.mp4',
        })
      );

      await assertSucceeds(
        tresorierADb.doc('events/prestation_a').update({
          montantRecette: 1200,
          budgetRecettes: 1500,
          updatedAt: '2026-12-14T16:05:00.000Z',
        })
      );
      await assertFails(membreADb.doc('events/prestation_a').update({
        montantRecette: 9999,
      }));
    });
  });

  describe('Palier A — Tunnel Pilote, Newsletter, Subscriptions, PaperScanDrafts, Prestations & Storage', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/sys_admin').set({
          groupId: 'orquestrador',
          role: 'super-admin',
          isSystemAdmin: true,
          statutActuel: 'active',
        });
        await db.doc('users/mestre_std_a').set({
          groupId: 'assoA',
          role: 'mestre',
          isSystemAdmin: false,
          statutActuel: 'active',
        });
        await db.doc('users/membre_std_a').set({
          groupId: 'assoA',
          role: 'membre',
          statutActuel: 'active',
        });
        await db.doc('users/mestre_std_b').set({
          groupId: 'assoB',
          role: 'mestre',
          isSystemAdmin: false,
          statutActuel: 'active',
        });
        await db.doc('users/coauthor_a').set({
          groupId: 'assoA',
          role: 'eleve',
          canWriteSequenciador: true,
          canWriteCantador: true,
          statutActuel: 'active',
        });
        await db.doc('subscriptions/sub_asso_a').set({
          groupId: 'assoA',
          plan: 'integrale',
          status: 'active',
        });
        await db.doc('prestations/prest_a').set({
          groupId: 'assoA',
          titre: 'Festival Carnaval',
        });
        await db.doc('paperScanDrafts/draft_coauthor_a').set({
          id: 'draft_coauthor_a',
          title: 'Import Papier 1',
          ownerId: 'coauthor_a',
          authorUid: 'coauthor_a',
          uid: 'coauthor_a',
          groupId: 'assoA',
          isProcessed: false,
        });
        await db.doc('forum_posts/post_1').set({
          text: 'Ancien post Terreiro',
          universeId: 'maracatu',
        });

        const st = context.storage();
        await st.ref('bounces/presets/preset_mestre.wav').putString('wav-data', 'raw', {
          contentType: 'audio/wav',
          customMetadata: { ownerId: 'mestre_std_a', groupId: 'assoA' },
        });
        await st.ref('bounces/presets/preset_coauthor.wav').putString('wav-data', 'raw', {
          contentType: 'audio/wav',
          customMetadata: { ownerId: 'coauthor_a', groupId: 'assoA' },
        });
        await st.ref('vocalRecordings/toada1_p1.wav').putString('wav-data', 'raw', {
          contentType: 'audio/wav',
          customMetadata: { ownerId: 'mestre_std_a', groupId: 'assoA' },
        });
        await st.ref('videos/legacy_mestre.webm').putString('vid-data', 'raw', {
          contentType: 'video/webm',
          customMetadata: { ownerId: 'mestre_std_a', groupId: 'assoA' },
        });
      });
    });

    it('1. /pilot_requests : création publique valide OK, payload forgé/onboarded/lecture publique REJETÉS, Super-Admin OK', async () => {
      const anonDb = testEnv.unauthenticatedContext().firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_std_a').firestore();
      const adminDb = testEnv.authenticatedContext('sys_admin', { isSystemAdmin: true }).firestore();

      const validPayload = {
        groupName: 'Baque Atlantique',
        universe: 'maracatu',
        cityCountry: 'Nantes, France',
        groupSize: '15_35',
        contactName: 'Maria Silva',
        contactRole: 'mestre_direction',
        email: 'maria@baque-atlantique.fr',
        phone: '+33601020304',
        desiredTools: ['organizador_mostrador', 'sequenciador'],
        message: 'Souhaitons démarrer à la rentrée.',
        rgpdConsent: true,
        status: 'pending',
        utmSource: 'demo',
        utmMedium: 'banner',
        lang: 'fr',
      };

      await assertSucceeds(anonDb.doc('pilot_requests/req_valid').set(validPayload));

      // Payloads forgés / invalides rejetés
      await assertFails(anonDb.doc('pilot_requests/req_forged_status').set({ ...validPayload, status: 'onboarded' }));
      await assertFails(anonDb.doc('pilot_requests/req_no_rgpd').set({ ...validPayload, rgpdConsent: false }));
      await assertFails(anonDb.doc('pilot_requests/req_bad_email').set({ ...validPayload, email: 'not-an-email' }));
      await assertFails(anonDb.doc('pilot_requests/req_extra_key').set({ ...validPayload, isAdmin: true }));

      // Lecture/update/delete interdits aux visiteurs et membres
      await assertFails(anonDb.doc('pilot_requests/req_valid').get());
      await assertFails(anonDb.collection('pilot_requests').get());
      await assertFails(mestreDb.doc('pilot_requests/req_valid').get());
      await assertFails(mestreDb.doc('pilot_requests/req_valid').update({ status: 'contacted' }));
      await assertFails(mestreDb.doc('pilot_requests/req_valid').delete());

      // Super-Admin autorisé en lecture, mise à jour et suppression
      await assertSucceeds(adminDb.doc('pilot_requests/req_valid').get());
      await assertSucceeds(adminDb.doc('pilot_requests/req_valid').update({ status: 'onboarded' }));
      await assertSucceeds(adminDb.doc('pilot_requests/req_valid').delete());
    });

    it('2. /newsletter_subscribers & /prospects : création publique bornée OK, lecture/abus REJETÉS, Super-Admin OK', async () => {
      const anonDb = testEnv.unauthenticatedContext().firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_std_a').firestore();
      const adminDb = testEnv.authenticatedContext('sys_admin', { isSystemAdmin: true }).firestore();

      await assertSucceeds(anonDb.doc('newsletter_subscribers/sub_1').set({
        email: 'contact@batucada.org',
        lang: 'pt-BR',
        source: 'orquestrador_footer',
      }));
      await assertFails(anonDb.doc('newsletter_subscribers/sub_bad').set({
        email: 'invalide',
        lang: 'fr',
      }));
      await assertFails(anonDb.doc('newsletter_subscribers/sub_extra').set({
        email: 'ok@batucada.org',
        role: 'admin',
      }));
      await assertFails(anonDb.doc('newsletter_subscribers/sub_1').get());
      await assertFails(mestreDb.doc('newsletter_subscribers/sub_1').get());

      await assertSucceeds(anonDb.doc('prospects/pros_1').set({
        email: 'ancien@batucada.org',
        source: 'hub_vitrine',
        status: 'active',
      }));
      await assertFails(mestreDb.doc('prospects/pros_1').get());

      await assertSucceeds(adminDb.doc('newsletter_subscribers/sub_1').get());
      await assertSucceeds(adminDb.doc('prospects/pros_1').get());
    });

    it('3. /subscriptions : lecture Mestre même groupId OK, autre groupe/membre/écriture Mestre REJETÉS', async () => {
      const mestreADb = testEnv.authenticatedContext('mestre_std_a').firestore();
      const membreADb = testEnv.authenticatedContext('membre_std_a').firestore();
      const mestreBDb = testEnv.authenticatedContext('mestre_std_b').firestore();
      const adminDb = testEnv.authenticatedContext('sys_admin', { isSystemAdmin: true }).firestore();

      await assertSucceeds(mestreADb.doc('subscriptions/sub_asso_a').get());
      await assertFails(membreADb.doc('subscriptions/sub_asso_a').get());
      await assertFails(mestreBDb.doc('subscriptions/sub_asso_a').get());
      await assertFails(mestreADb.doc('subscriptions/sub_asso_a').update({ plan: 'free' }));
      await assertSucceeds(adminDb.doc('subscriptions/sub_asso_a').update({ plan: 'createur' }));
    });

    it('4. /paperScanDrafts & /prestations : isolation propriétaire / groupId et verrouillage /forum_posts', async () => {
      const coauthorDb = testEnv.authenticatedContext('coauthor_a').firestore();
      const mestreADb = testEnv.authenticatedContext('mestre_std_a').firestore();
      const membreADb = testEnv.authenticatedContext('membre_std_a').firestore();
      const mestreBDb = testEnv.authenticatedContext('mestre_std_b').firestore();
      const adminDb = testEnv.authenticatedContext('sys_admin', { isSystemAdmin: true }).firestore();

      // paperScanDrafts : propriétaire & Mestre du groupe autorisés, tiers refusés
      await assertSucceeds(coauthorDb.doc('paperScanDrafts/draft_coauthor_a').get());
      await assertSucceeds(coauthorDb.doc('paperScanDrafts/draft_coauthor_a').update({ isProcessed: true }));
      await assertSucceeds(mestreADb.doc('paperScanDrafts/draft_coauthor_a').update({ isProcessed: false }));
      await assertFails(mestreBDb.doc('paperScanDrafts/draft_coauthor_a').get());
      await assertFails(membreADb.doc('paperScanDrafts/draft_coauthor_a').get());
      await assertSucceeds(coauthorDb.doc('paperScanDrafts/draft_new').set({
        id: 'draft_new',
        ownerId: 'coauthor_a',
        groupId: 'assoA',
        title: 'Import 2',
      }));
      await assertSucceeds(coauthorDb.doc('paperScanDrafts/draft_new').delete());

      // prestations : lecture membre assoA OK, écriture Mestre assoA OK, membre/cross-tenant refusés
      await assertSucceeds(membreADb.doc('prestations/prest_a').get());
      await assertSucceeds(mestreADb.doc('prestations/prest_a').update({ titre: 'Carnaval Confirmé' }));
      await assertFails(membreADb.doc('prestations/prest_a').update({ titre: 'Sabotage' }));
      await assertFails(mestreBDb.doc('prestations/prest_a').get());
      await assertFails(mestreBDb.doc('prestations/prest_a').update({ titre: 'Cross-tenant' }));

      // forum_posts : verrouillé sauf Super-Admin
      await assertFails(mestreADb.doc('forum_posts/post_1').get());
      await assertFails(mestreADb.doc('forum_posts/post_new').set({ text: 'Spam' }));
      await assertSucceeds(adminDb.doc('forum_posts/post_1').get());
    });

    it('5. Storage /bounces, /vocalRecordings, /audios & /videos : Mestre standard (isSystemAdmin=false) OK, simple membre REJETÉ', async () => {
      const mestreASt = testEnv.authenticatedContext('mestre_std_a').storage();
      const membreASt = testEnv.authenticatedContext('membre_std_a').storage();
      const mestreBSt = testEnv.authenticatedContext('mestre_std_b').storage();

      // Mestre standard (sans custom claims) : update + delete sur bounces et vocalRecordings
      await assertSucceeds(
        mestreASt.ref('bounces/presets/preset_mestre.wav').putString('wav-v2', 'raw', {
          contentType: 'audio/wav',
          customMetadata: { ownerId: 'mestre_std_a', groupId: 'assoA' },
        })
      );
      await assertSucceeds(
        mestreASt.ref('bounces/presets/preset_coauthor.wav').putString('wav-mestre', 'raw', {
          contentType: 'audio/wav',
          customMetadata: { ownerId: 'coauthor_a', groupId: 'assoA' },
        })
      );
      await assertSucceeds(
        mestreASt.ref('vocalRecordings/toada1_p1.wav').putString('wav-v2', 'raw', {
          contentType: 'audio/wav',
          customMetadata: { ownerId: 'mestre_std_a', groupId: 'assoA' },
        })
      );
      await assertSucceeds(mestreASt.ref('vocalRecordings/toada1_p1.wav').delete());
      await assertSucceeds(mestreASt.ref('bounces/presets/preset_mestre.wav').delete());

      // Simple membre refusé sur update/delete bounces et vocalRecordings
      await assertFails(
        membreASt.ref('bounces/presets/preset_coauthor.wav').putString('hack', 'raw', { contentType: 'audio/wav' })
      );
      await assertFails(membreASt.ref('bounces/presets/preset_coauthor.wav').delete());

      // Storage /audios/{groupId} & /audios/{audioFile} + /videos/{videoFile} pour Mestre standard Dançador
      await assertSucceeds(
        mestreASt.ref('audios/assoA/groove.mp3').putString('mp3', 'raw', { contentType: 'audio/mpeg' })
      );
      await assertSucceeds(
        mestreASt.ref('audios/flat_groove.mp3').putString('mp3', 'raw', { contentType: 'audio/mpeg' })
      );
      await assertSucceeds(
        mestreASt.ref('videos/legacy_mestre.webm').putString('vid-v2', 'raw', {
          contentType: 'video/webm',
          customMetadata: { ownerId: 'mestre_std_a', groupId: 'assoA' },
        })
      );
      await assertFails(
        membreASt.ref('audios/flat_hack.mp3').putString('mp3', 'raw', { contentType: 'audio/mpeg' })
      );
      await assertFails(
        mestreBSt.ref('audios/assoA/hack.mp3').putString('mp3', 'raw', { contentType: 'audio/mpeg' })
      );
    });
  });

  describe('Sécurité Firestore — ecosystem_settings & papier peint P2', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/eleve_wp').set({ groupId: 'asso_wp', role: 'membre' });
        await db.doc('users/mestre_wp').set({ groupId: 'asso_wp', role: 'mestre' });
        await db.doc('users/mestre_other').set({ groupId: 'asso_other', role: 'mestre' });
        await db.doc('users/sysadmin_wp').set({ groupId: 'asso_wp', role: 'super-admin', isSystemAdmin: true });
        await db.doc('associations/asso_wp').set({ nom: 'Asso WP', wallpaper: 'damas' });
        await db.doc('ecosystem_settings/appearance').set({ wallpaper: 'damas' });
      });
    });

    it('ecosystem_settings/appearance : lecture publique OK, écriture Super-Admin uniquement', async () => {
      const anonDb = testEnv.unauthenticatedContext().firestore();
      const eleveDb = testEnv.authenticatedContext('eleve_wp').firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_wp').firestore();
      const adminDb = testEnv.authenticatedContext('sysadmin_wp', { isSystemAdmin: true }).firestore();

      await assertSucceeds(anonDb.doc('ecosystem_settings/appearance').get());
      await assertSucceeds(eleveDb.doc('ecosystem_settings/appearance').get());
      await assertSucceeds(mestreDb.doc('ecosystem_settings/appearance').get());

      await assertFails(anonDb.doc('ecosystem_settings/appearance').set({ wallpaper: 'rosace' }, { merge: true }));
      await assertFails(eleveDb.doc('ecosystem_settings/appearance').set({ wallpaper: 'rosace' }, { merge: true }));
      await assertFails(mestreDb.doc('ecosystem_settings/appearance').set({ wallpaper: 'rosace' }, { merge: true }));
      await assertSucceeds(adminDb.doc('ecosystem_settings/appearance').set({ wallpaper: 'rosace' }, { merge: true }));
    });

    it('associations/{groupId}.wallpaper : écriture autorisée pour le Mestre du groupe, refusée aux élèves et tiers', async () => {
      const eleveDb = testEnv.authenticatedContext('eleve_wp').firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_wp').firestore();
      const otherMestreDb = testEnv.authenticatedContext('mestre_other').firestore();

      await assertSucceeds(mestreDb.doc('associations/asso_wp').update({ wallpaper: 'gravure' }));
      await assertFails(eleveDb.doc('associations/asso_wp').update({ wallpaper: 'rosace' }));
      await assertFails(otherMestreDb.doc('associations/asso_wp').update({ wallpaper: 'none' }));
    });
  });

  describe('Chantier 5B-1A — Ouverture SSOT Dançador (events PDF, repertoire, dancador_venues, carnet_aisance & Storage PDFs)', () => {
    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('users/mestre_danse_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['Maître de danse'],
          statutActuel: 'active',
          onboardingCompleted: true,
        });
        await db.doc('users/mestre_a').set({
          groupId: 'assoA',
          role: 'mestre',
          statutActuel: 'active',
          onboardingCompleted: true,
        });
        await db.doc('users/eleve_a').set({
          groupId: 'assoA',
          role: 'membre',
          statutActuel: 'active',
          onboardingCompleted: true,
        });
        await db.doc('users/parent_a').set({
          groupId: 'assoA',
          role: 'membre',
          statutActuel: 'active',
          onboardingCompleted: true,
        });
        await db.doc('users/enfant_a').set({
          groupId: 'assoA',
          role: 'membre',
          isDependent: true,
          managedBy: 'parent_a',
          statutActuel: 'active',
          onboardingCompleted: true,
        });
        await db.doc('users/mestre_b').set({
          groupId: 'assoB',
          role: 'mestre',
          tags: ['Maître de danse'],
          statutActuel: 'active',
          onboardingCompleted: true,
        });

        await db.doc('events/evt_a').set({
          groupId: 'assoA',
          title: 'Spectacle Douarnenez',
          type: 'prestation',
        });
        await db.doc('associations/assoA/repertoire/piece_a').set({
          groupId: 'assoA',
          titre: 'Opanijé',
        });
        await db.doc('dancador_venues/venue_a').set({
          nom: 'Scène Douarnenez',
          groupId: 'assoA',
          tenantId: 'assoA',
          modeLieu: 'plateau',
          largeurMetres: 10,
          profondeurMetres: 8,
        });
        await db.doc('carnet_aisance/entry_eleve_a').set({
          userId: 'eleve_a',
          groupId: 'assoA',
          discipline: 'danse',
          niveauAisance: 'a_retravailler',
        });
        await db.doc('carnet_aisance/entry_enfant_a').set({
          userId: 'enfant_a',
          groupId: 'assoA',
          discipline: 'chant',
          niveauAisance: 'a_decouvrir',
        });
      });
    });

    it('1. events.dancadorPlacementPdfUrl : update OK pour Maître de danse du groupe, refus simple membre / champ hors whitelist / inter-groupe', async () => {
      const mDanseDb = testEnv.authenticatedContext('mestre_danse_a').firestore();
      const eleveDb = testEnv.authenticatedContext('eleve_a').firestore();
      const otherDb = testEnv.authenticatedContext('mestre_b').firestore();

      await assertSucceeds(mDanseDb.doc('events/evt_a').update({
        dancadorPlacementPdfUrl: 'https://firebasestorage.googleapis.com/placement.pdf',
      }));
      await assertFails(mDanseDb.doc('events/evt_a').update({
        title: 'Titre détourné',
      }));
      await assertFails(eleveDb.doc('events/evt_a').update({
        dancadorPlacementPdfUrl: 'https://firebasestorage.googleapis.com/hack.pdf',
      }));
      await assertFails(otherDb.doc('events/evt_a').update({
        dancadorPlacementPdfUrl: 'https://firebasestorage.googleapis.com/cross.pdf',
      }));
    });

    it('2. associations/{assocId}/repertoire/{pieceId} : update whitelisté Dançador OK, create/delete/hors-whitelist/inter-groupe refusés', async () => {
      const mDanseDb = testEnv.authenticatedContext('mestre_danse_a').firestore();
      const eleveDb = testEnv.authenticatedContext('eleve_a').firestore();
      const otherDb = testEnv.authenticatedContext('mestre_b').firestore();

      await assertSucceeds(mDanseDb.doc('associations/assoA/repertoire/piece_a').update({
        dancadorChoreoId: 'choreo_1',
        dancadorStepIds: ['step_1', 'step_2'],
        dancadorTrainingSessions: [],
        dancadorPlacementPdfUrl: 'https://firebasestorage.googleapis.com/rep.pdf',
      }));
      await assertFails(mDanseDb.doc('associations/assoA/repertoire/piece_a').update({
        titre: 'Piraté',
      }));
      await assertFails(mDanseDb.doc('associations/assoA/repertoire/piece_new').set({
        titre: 'Création illégale',
      }));
      await assertFails(mDanseDb.doc('associations/assoA/repertoire/piece_a').delete());
      await assertFails(eleveDb.doc('associations/assoA/repertoire/piece_a').update({
        dancadorChoreoId: 'choreo_hack',
      }));
      await assertFails(otherDb.doc('associations/assoA/repertoire/piece_a').update({
        dancadorChoreoId: 'choreo_cross',
      }));
    });

    it('3. dancador_venues : lecture membre + CRUD Maître de danse du groupe OK, refus simple membre écriture & inter-groupe', async () => {
      const mDanseDb = testEnv.authenticatedContext('mestre_danse_a').firestore();
      const eleveDb = testEnv.authenticatedContext('eleve_a').firestore();
      const otherDb = testEnv.authenticatedContext('mestre_b').firestore();

      await assertSucceeds(eleveDb.doc('dancador_venues/venue_a').get());
      await assertFails(eleveDb.doc('dancador_venues/venue_hack').set({
        nom: 'Rue',
        groupId: 'assoA',
        tenantId: 'assoA',
      }));
      await assertSucceeds(mDanseDb.doc('dancador_venues/venue_new').set({
        nom: 'Rue Auber',
        groupId: 'assoA',
        tenantId: 'assoA',
        modeLieu: 'rue',
        largeurMetres: 4.5,
        profondeurMetres: 12,
      }));
      await assertSucceeds(mDanseDb.doc('dancador_venues/venue_a').update({ largeurMetres: 11 }));
      await assertSucceeds(mDanseDb.doc('dancador_venues/venue_a').delete());

      await assertFails(otherDb.doc('dancador_venues/venue_new').get());
      await assertFails(otherDb.doc('dancador_venues/venue_new').update({ nom: 'Cross' }));
    });

    it('4. carnet_aisance : propriétaire/parent/encadrant même groupe OK, refus tiers/enums invalides/mutation groupId', async () => {
      const eleveDb = testEnv.authenticatedContext('eleve_a').firestore();
      const parentDb = testEnv.authenticatedContext('parent_a').firestore();
      const mDanseDb = testEnv.authenticatedContext('mestre_danse_a').firestore();
      const mestreDb = testEnv.authenticatedContext('mestre_a').firestore();
      const otherDb = testEnv.authenticatedContext('mestre_b').firestore();

      await assertSucceeds(eleveDb.doc('carnet_aisance/entry_eleve_a').get());
      await assertSucceeds(eleveDb.doc('carnet_aisance/entry_eleve_a').update({
        userId: 'eleve_a',
        groupId: 'assoA',
        discipline: 'danse',
        niveauAisance: 'a_l_aise',
      }));
      await assertFails(eleveDb.doc('carnet_aisance/entry_eleve_a').update({
        userId: 'eleve_a',
        groupId: 'assoB',
        discipline: 'danse',
        niveauAisance: 'a_l_aise',
      }));
      await assertFails(eleveDb.doc('carnet_aisance/entry_bad').set({
        userId: 'eleve_a',
        groupId: 'assoA',
        discipline: 'invalide',
        niveauAisance: 'a_decouvrir',
      }));
      await assertSucceeds(eleveDb.doc('carnet_aisance/entry_new').set({
        userId: 'eleve_a',
        groupId: 'assoA',
        discipline: 'percussion',
        niveauAisance: 'a_decouvrir',
      }));
      await assertSucceeds(eleveDb.doc('carnet_aisance/entry_new').delete());

      await assertSucceeds(parentDb.doc('carnet_aisance/entry_enfant_a').get());
      await assertSucceeds(parentDb.doc('carnet_aisance/entry_enfant_a').update({
        userId: 'enfant_a',
        groupId: 'assoA',
        discipline: 'chant',
        niveauAisance: 'a_l_aise',
      }));
      await assertFails(parentDb.doc('carnet_aisance/entry_eleve_a').get());

      await assertSucceeds(mDanseDb.doc('carnet_aisance/entry_eleve_a').get());
      await assertSucceeds(mestreDb.doc('carnet_aisance/entry_eleve_a').get());
      await assertFails(otherDb.doc('carnet_aisance/entry_eleve_a').get());
    });

    it('5. Storage /exports_danse/{groupId}/pdfs/** : PDF OK Maître de danse, lecture membre OK, refus MIME non-PDF & inter-groupe', async () => {
      const mDanseSt = testEnv.authenticatedContext('mestre_danse_a').storage();
      const eleveSt = testEnv.authenticatedContext('eleve_a').storage();
      const otherSt = testEnv.authenticatedContext('mestre_b').storage();

      await assertSucceeds(
        mDanseSt.ref('exports_danse/assoA/pdfs/placement_evt_a.pdf').putString('%PDF-1.4', 'raw', {
          contentType: 'application/pdf',
        })
      );
      await assertFails(
        mDanseSt.ref('exports_danse/assoA/pdfs/not_pdf.png').putString('png', 'raw', {
          contentType: 'image/png',
        })
      );
      await assertSucceeds(
        eleveSt.ref('exports_danse/assoA/pdfs/placement_evt_a.pdf').getDownloadURL()
      );
      await assertFails(
        eleveSt.ref('exports_danse/assoA/pdfs/hack.pdf').putString('%PDF-1.4', 'raw', {
          contentType: 'application/pdf',
        })
      );
      await assertFails(
        otherSt.ref('exports_danse/assoA/pdfs/placement_evt_a.pdf').getDownloadURL()
      );
      await assertFails(
        otherSt.ref('exports_danse/assoA/pdfs/cross.pdf').putString('%PDF-1.4', 'raw', {
          contentType: 'application/pdf',
        })
      );
      await assertSucceeds(
        mDanseSt.ref('exports_danse/assoA/pdfs/placement_evt_a.pdf').delete()
      );
    });
  });

  describe('Coffre-fort de Signatures Officielles (Firestore & Storage)', () => {
    const deleteFieldValue = () => firebase.firestore.FieldValue.delete();

    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (context) => {
        const db = context.firestore();
        await db.doc('associations/assoA').set({
          nom: 'Baque Sol',
          groupId: 'assoA',
          signaturePresidentUrl: 'https://legacy.example.com/old-pres.png',
          signatureTresorierUrl: 'https://legacy.example.com/old-tres.png',
          permissionsMatrice: { diffusion: true },
        });
        await db.doc('associations/assoB').set({
          nom: 'Baque Lua',
          groupId: 'assoB',
        });

        await db.doc('users/copres_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['Co-présidente'],
          statutActuel: 'active',
        });
        await db.doc('users/tres_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['Trésorière'],
          statutActuel: 'active',
        });
        await db.doc('users/diff_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: ['Diffusion'],
          statutActuel: 'active',
        });
        await db.doc('users/admin_a').set({
          groupId: 'assoA',
          role: 'admin',
          tags: [],
          statutActuel: 'active',
        });
        await db.doc('users/membre_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: [],
          statutActuel: 'active',
        });
        await db.doc('users/sortant_a').set({
          groupId: 'assoA',
          role: 'membre',
          tags: [],
          statutActuel: 'active',
        });
        await db.doc('users/admin_b').set({
          groupId: 'assoB',
          role: 'admin',
          tags: [],
          statutActuel: 'active',
        });
        await db.doc('users/copres_b').set({
          groupId: 'assoB',
          role: 'membre',
          tags: ['Co-présidente'],
          statutActuel: 'active',
        });

        await db.doc('invoices/inv_a1').set({
          groupId: 'assoA',
          gigId: 'gig_a1',
          type: 'facture',
          numero: 'FAC-2026-001',
          montantTTC: 1200,
          statut: 'envoye',
        });
        await db.doc('gigs_pipeline/gig_a1').set({
          groupId: 'assoA',
          title: 'Festival Été',
          status: '5_facture_emise',
          amount: 1200,
        });
      });
    });

    it("1. private_signatures (Firestore + Storage) : dépôt/lecture OK titulaire membre+badge, rejet downloadUrl, lecture refusée Admin/tiers/anonyme/cross-tenant, delete Admin OK", async () => {
      const copresDb = testEnv.authenticatedContext('copres_a').firestore();
      const copresSt = testEnv.authenticatedContext('copres_a').storage();
      const tresDb = testEnv.authenticatedContext('tres_a').firestore();
      const tresSt = testEnv.authenticatedContext('tres_a').storage();
      const adminDb = testEnv.authenticatedContext('admin_a').firestore();
      const adminSt = testEnv.authenticatedContext('admin_a').storage();
      const membreDb = testEnv.authenticatedContext('membre_a').firestore();
      const membreSt = testEnv.authenticatedContext('membre_a').storage();
      const anonDb = testEnv.unauthenticatedContext().firestore();
      const anonSt = testEnv.unauthenticatedContext().storage();
      const adminBDb = testEnv.authenticatedContext('admin_b').firestore();
      const adminBSt = testEnv.authenticatedContext('admin_b').storage();

      const presPath = 'associations/assoA/private_signatures/president/copres_a_signature.png';
      const tresPath = 'associations/assoA/private_signatures/tresorier/tres_a_signature.png';

      // Dépôt Storage + Firestore OK pour Co-présidente et Trésorière (role: 'membre' + badge)
      await assertSucceeds(
        copresSt.ref(presPath).putString('png-pres', 'raw', { contentType: 'image/png' })
      );
      await assertSucceeds(copresSt.ref(presPath).getDownloadURL());
      await assertSucceeds(
        copresDb.doc('associations/assoA/private_signatures/president').set({
          groupId: 'assoA',
          roleKey: 'president',
          storagePath: presPath,
          holderUid: 'copres_a',
          holderName: 'Clara Silva',
          holderTitle: 'Co-présidente',
          updatedAt: '2026-12-18T00:00:00Z',
        })
      );
      await assertSucceeds(copresDb.doc('associations/assoA/private_signatures/president').get());

      await assertSucceeds(
        tresSt.ref(tresPath).putString('png-tres', 'raw', { contentType: 'image/png' })
      );
      await assertSucceeds(
        tresDb.doc('associations/assoA/private_signatures/tresorier').set({
          groupId: 'assoA',
          roleKey: 'tresorier',
          storagePath: tresPath,
          holderUid: 'tres_a',
          holderName: 'Léo Costa',
          holderTitle: 'Trésorière',
          updatedAt: '2026-12-18T00:00:00Z',
        })
      );
      await assertSucceeds(tresDb.doc('associations/assoA/private_signatures/tresorier').get());

      // Rejet si downloadUrl est présent dans le document privé
      await assertFails(
        copresDb.doc('associations/assoA/private_signatures/president').set({
          groupId: 'assoA',
          roleKey: 'president',
          storagePath: presPath,
          holderUid: 'copres_a',
          holderName: 'Clara Silva',
          holderTitle: 'Co-présidente',
          downloadUrl: 'https://public.example.com/leak.png',
          updatedAt: '2026-12-18T00:00:00Z',
        })
      );

      // Listage interdit même pour le titulaire et l'Admin
      await assertFails(copresDb.collection('associations/assoA/private_signatures').get());
      await assertFails(adminDb.collection('associations/assoA/private_signatures').get());

      // Lecture Firestore (get) & Storage refusée à Admin, autre membre/signataire, anonyme et cross-tenant
      await assertFails(adminDb.doc('associations/assoA/private_signatures/president').get());
      await assertFails(adminSt.ref(presPath).getDownloadURL());
      await assertFails(tresDb.doc('associations/assoA/private_signatures/president').get());
      await assertFails(tresSt.ref(presPath).getDownloadURL());
      await assertFails(membreDb.doc('associations/assoA/private_signatures/president').get());
      await assertFails(membreSt.ref(presPath).getDownloadURL());
      await assertFails(anonDb.doc('associations/assoA/private_signatures/president').get());
      await assertFails(anonSt.ref(presPath).getDownloadURL());
      await assertFails(adminBDb.doc('associations/assoA/private_signatures/president').get());
      await assertFails(adminBSt.ref(presPath).getDownloadURL());

      // Suppression refusée à un simple membre et en cross-tenant
      await assertFails(membreDb.doc('associations/assoA/private_signatures/president').delete());
      await assertFails(membreSt.ref(presPath).delete());
      await assertFails(adminBDb.doc('associations/assoA/private_signatures/president').delete());
      await assertFails(adminBSt.ref(presPath).delete());

      // Suppression autorisée à l'Admin du groupe (role: 'admin', sans tags) pour purge changement de bureau
      await assertSucceeds(adminDb.doc('associations/assoA/private_signatures/president').delete());
      await assertSucceeds(adminSt.ref(presPath).delete());

      // Auto-révocation (delete) autorisée au titulaire
      await assertSucceeds(tresDb.doc('associations/assoA/private_signatures/tresorier').delete());
      await assertSucceeds(tresSt.ref(tresPath).delete());
    });

    it("2. associations/{assocId} (officialSignaturesMeta) : maj + deleteField OK sur son poste, refus autre poste / autre champ, révocation dirigeant sortant & reset Admin OK", async () => {
      const copresDb = testEnv.authenticatedContext('copres_a').firestore();
      const tresDb = testEnv.authenticatedContext('tres_a').firestore();
      const adminDb = testEnv.authenticatedContext('admin_a').firestore();
      const sortantDb = testEnv.authenticatedContext('sortant_a').firestore();

      // Mise à jour de son poste + purge deleteField des anciennes URLs OK pour Co-présidente
      await assertSucceeds(
        copresDb.doc('associations/assoA').update({
          'officialSignaturesMeta.president': {
            isConfigured: true,
            holderUid: 'copres_a',
            holderName: 'Clara Silva',
            holderTitle: 'Co-présidente',
            updatedAt: '2026-12-18T00:00:00Z',
          },
          signaturePresidentUrl: deleteFieldValue(),
          signatureTresorierUrl: deleteFieldValue(),
        })
      );

      // Rejet si tentative de réintroduire une URL publique de signature
      await assertFails(
        copresDb.doc('associations/assoA').update({
          'officialSignaturesMeta.president': {
            isConfigured: true,
            holderUid: 'copres_a',
            holderName: 'Clara Silva',
            holderTitle: 'Co-présidente',
            updatedAt: '2026-12-18T00:01:00Z',
          },
          signaturePresidentUrl: 'https://evil.example.com/sig.png',
        })
      );

      // Refus si la Co-présidente tente d'écraser le poste trésorier ou un autre champ (nom, permissionsMatrice) — sans dépassement CEL
      const expectDeniedNoCel = async (promise) => {
        let caught = null;
        try {
          await promise;
        } catch (err) {
          caught = err;
        }
        expect(caught).not.toBeNull();
        const msg = String(caught?.message || caught || '');
        expect(msg).toContain('PERMISSION_DENIED');
        expect(msg).not.toContain('1000 expressions');
        expect(msg).not.toContain('Unable to evaluate');
      };

      await expectDeniedNoCel(
        copresDb.doc('associations/assoA').update({
          'officialSignaturesMeta.tresorier': {
            isConfigured: true,
            holderUid: 'copres_a',
            holderName: 'Clara Silva',
            holderTitle: 'Trésorière',
            updatedAt: '2026-12-18T00:01:00Z',
          },
        })
      );
      await expectDeniedNoCel(copresDb.doc('associations/assoA').update({ nom: 'Piratage Nom' }));
      await expectDeniedNoCel(copresDb.doc('associations/assoA').update({ permissionsMatrice: { all: true } }));

      // Cloisonnement symétrique : la Trésorière configure son poste mais ne peut pas écraser la présidence
      await assertSucceeds(
        tresDb.doc('associations/assoA').update({
          'officialSignaturesMeta.tresorier': {
            isConfigured: true,
            holderUid: 'tres_a',
            holderName: 'Léo Costa',
            holderTitle: 'Trésorière',
            updatedAt: '2026-12-18T00:02:00Z',
          },
        })
      );
      await assertFails(
        tresDb.doc('associations/assoA').update({
          'officialSignaturesMeta.president': {
            isConfigured: true,
            holderUid: 'tres_a',
            holderName: 'Léo Costa',
            holderTitle: 'Président',
            updatedAt: '2026-12-18T00:02:00Z',
          },
        })
      );

      // Dirigeant sortant (sans badge) enregistré comme holderUid peut révoquer (isConfigured: false), mais pas re-configurer
      await testEnv.withSecurityRulesDisabled(async (context) => {
        await context.firestore().doc('associations/assoA').update({
          'officialSignaturesMeta.president': {
            isConfigured: true,
            holderUid: 'sortant_a',
            holderName: 'Ex Président',
            holderTitle: 'Présidence',
            updatedAt: '2026-01-01T00:00:00Z',
          },
        });
      });

      await assertFails(
        sortantDb.doc('associations/assoA').update({
          'officialSignaturesMeta.president': {
            isConfigured: true,
            holderUid: 'sortant_a',
            holderName: 'Ex Président',
            holderTitle: 'Présidence',
            updatedAt: '2026-12-18T00:03:00Z',
          },
        })
      );
      await assertSucceeds(
        sortantDb.doc('associations/assoA').update({
          'officialSignaturesMeta.president': {
            isConfigured: false,
            holderUid: null,
            holderName: null,
            holderTitle: null,
            updatedAt: '2026-12-18T00:03:00Z',
          },
        })
      );

      // Admin peut réinitialiser le poste trésorier (changement de bureau) mais pas forger isConfigured: true
      await assertFails(
        adminDb.doc('associations/assoA').update({
          'officialSignaturesMeta.tresorier': {
            isConfigured: true,
            holderUid: 'membre_a',
            holderName: 'Forged',
            holderTitle: 'Trésorier',
            updatedAt: '2026-12-18T00:04:00Z',
          },
        })
      );
      await assertSucceeds(
        adminDb.doc('associations/assoA').update({
          'officialSignaturesMeta.tresorier': {
            isConfigured: false,
            holderUid: null,
            holderName: null,
            holderTitle: null,
            updatedAt: '2026-12-18T00:04:00Z',
          },
        })
      );
    });

    it("3. signature_requests + invoices / gigs_pipeline + signed_documents + notifications : workflow complet Diffusion <-> titulaire membre+badge, rejets anonyme & cross-tenant", async () => {
      const diffDb = testEnv.authenticatedContext('diff_a').firestore();
      const copresDb = testEnv.authenticatedContext('copres_a').firestore();
      const copresSt = testEnv.authenticatedContext('copres_a').storage();
      const membreDb = testEnv.authenticatedContext('membre_a').firestore();
      const membreSt = testEnv.authenticatedContext('membre_a').storage();
      const adminDb = testEnv.authenticatedContext('admin_a').firestore();
      const anonSt = testEnv.unauthenticatedContext().storage();
      const copresBDb = testEnv.authenticatedContext('copres_b').firestore();
      const copresBSt = testEnv.authenticatedContext('copres_b').storage();

      const reqRefPath = 'associations/assoA/signature_requests/req_1';

      // Rédacteur Diffusion ne peut pas forcer status: 'signed' à la création
      await assertFails(
        diffDb.doc(reqRefPath).set({
          groupId: 'assoA',
          targetRole: 'president',
          targetHolderUid: 'copres_a',
          requestedByUid: 'diff_a',
          status: 'signed',
          docType: 'contrat',
        })
      );

      // Création attente_signature par rédacteur Diffusion OK
      await assertSucceeds(
        diffDb.doc(reqRefPath).set({
          groupId: 'assoA',
          targetRole: 'president',
          targetHolderUid: 'copres_a',
          targetHolderName: 'Clara Silva',
          requestedByUid: 'diff_a',
          requestedByName: 'Marc Diffusion',
          docType: 'contrat',
          sourceCollection: 'gigs_pipeline',
          sourceDocId: 'gig_a1',
          status: 'attente_signature',
          comment: '',
          signedPdfPath: null,
        })
      );

      // Suivi initial attente_signature sur invoices & gigs_pipeline + notifications vers titulaire membre+badge
      await assertSucceeds(
        diffDb.doc('invoices/inv_a1').update({
          signatureStatus: 'attente_signature',
          signatureRequestId: 'req_1',
          signatureRole: 'president',
          updatedAt: '2026-12-18T00:05:00Z',
        })
      );
      await assertSucceeds(
        diffDb.doc('gigs_pipeline/gig_a1').update({
          signatureStatus: 'attente_signature',
          signatureRequestId: 'req_1',
          signatureRole: 'president',
          updatedAt: '2026-12-18T00:05:00Z',
        })
      );
      await assertSucceeds(
        diffDb.collection('users/copres_a/in_app_notifications').add({
          groupId: 'assoA',
          type: 'signature_request',
          title: 'Signature demandée',
          message: 'Contrat Festival Été',
          read: false,
        })
      );
      await assertSucceeds(
        diffDb.collection('notifications_queue').add({
          groupId: 'assoA',
          recipientId: 'copres_a',
          title: 'Signature demandée',
          body: 'Contrat Festival Été',
        })
      );

      // Rédacteur Diffusion ne peut pas valider lui-même la demande
      await assertFails(
        diffDb.doc(reqRefPath).update({ status: 'signed' })
      );

      // Titulaire membre+badge lit ses demandes (get & query list) ; membre lambda et cross-tenant refusés
      await assertSucceeds(copresDb.doc(reqRefPath).get());
      await assertSucceeds(
        copresDb
          .collection('associations/assoA/signature_requests')
          .where('targetHolderUid', '==', 'copres_a')
          .get()
      );
      await assertFails(membreDb.doc(reqRefPath).get());
      await assertFails(copresBDb.doc(reqRefPath).get());

      // Demande de correction (changes_requested) + suivi signatureComment par la titulaire OK
      await assertSucceeds(
        copresDb.doc(reqRefPath).update({
          status: 'changes_requested',
          comment: 'Corriger le SIRET',
          reviewedByUid: 'copres_a',
        })
      );
      await assertSucceeds(
        copresDb.doc('gigs_pipeline/gig_a1').update({
          signatureStatus: 'changes_requested',
          signatureRequestId: 'req_1',
          signatureComment: 'Corriger le SIRET',
          updatedAt: '2026-12-18T00:06:00Z',
        })
      );

      // Upload PDF signé (Storage signed_documents) + validation signed + suivi invoices/gigs_pipeline + notif retour
      const signedPdfPath = 'associations/assoA/signed_documents/req_1.pdf';
      await assertFails(
        copresSt.ref(signedPdfPath).putString('not-a-pdf', 'raw', { contentType: 'image/png' })
      );
      await assertSucceeds(
        copresSt.ref(signedPdfPath).putString('%PDF-1.4 signed', 'raw', { contentType: 'application/pdf' })
      );
      await assertSucceeds(membreSt.ref(signedPdfPath).getDownloadURL());
      await assertFails(anonSt.ref(signedPdfPath).getDownloadURL());
      await assertFails(copresBSt.ref(signedPdfPath).getDownloadURL());
      await assertFails(
        copresBSt.ref('associations/assoA/signed_documents/cross.pdf').putString('%PDF-1.4', 'raw', {
          contentType: 'application/pdf',
        })
      );

      await assertSucceeds(
        copresDb.doc(reqRefPath).update({
          status: 'signed',
          signedByUid: 'copres_a',
          signedByName: 'Clara Silva',
          signedPdfPath,
          comment: '',
        })
      );
      await assertSucceeds(
        copresDb.doc('invoices/inv_a1').update({
          signatureStatus: 'signed',
          signatureRequestId: 'req_1',
          signatureRole: 'president',
          signedPdfPath,
          signedByName: 'Clara Silva',
          signedAt: '2026-12-18T00:07:00Z',
          updatedAt: '2026-12-18T00:07:00Z',
        })
      );
      await assertSucceeds(
        copresDb.doc('gigs_pipeline/gig_a1').update({
          signatureStatus: 'signed',
          signatureRequestId: 'req_1',
          signatureRole: 'president',
          signedPdfPath,
          signedByName: 'Clara Silva',
          signedAt: '2026-12-18T00:07:00Z',
          updatedAt: '2026-12-18T00:07:00Z',
        })
      );

      // Refus si la titulaire tente de modifier un champ métier hors suivi sur invoices ou gigs_pipeline
      await assertFails(copresDb.doc('invoices/inv_a1').update({ montantTTC: 9999 }));
      await assertFails(copresDb.doc('gigs_pipeline/gig_a1').update({ amount: 9999 }));

      // Notification retour de la titulaire vers le rédacteur Diffusion OK ; cross-tenant refusé
      await assertSucceeds(
        copresDb.collection('users/diff_a/in_app_notifications').add({
          groupId: 'assoA',
          type: 'signature_signed',
          title: 'Document signé',
          message: 'Contrat prêt',
          read: false,
        })
      );
      await assertFails(
        copresBDb.collection('users/copres_a/in_app_notifications').add({
          groupId: 'assoB',
          type: 'signature_request',
          title: 'Spam cross-tenant',
        })
      );

      // Cas 2 : auto-signature directe par le titulaire + mise à jour signedPdfPath OK ; delete interdit aux non-super-admins
      await assertSucceeds(
        copresDb.doc('associations/assoA/signature_requests/req_self').set({
          groupId: 'assoA',
          targetRole: 'president',
          targetHolderUid: 'copres_a',
          requestedByUid: 'copres_a',
          status: 'signed',
          docType: 'contrat',
          signedPdfPath: null,
        })
      );
      await assertSucceeds(
        copresDb.doc('associations/assoA/signature_requests/req_self').update({
          signedPdfPath: 'associations/assoA/signed_documents/req_self.pdf',
        })
      );
      await assertFails(adminDb.doc(reqRefPath).delete());
      await assertFails(copresDb.doc(reqRefPath).delete());
    });
  });
});


