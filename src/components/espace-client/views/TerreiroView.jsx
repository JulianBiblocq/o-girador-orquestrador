import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy, limit, addDoc, deleteDoc, doc, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { ArrowLeft, Flame, MapPin, Search, Compass, Sparkles, Trophy, Medal, Globe2 } from 'lucide-react';
import { db } from '../../../services/firebase';
import { useLanguage } from '../../../hooks/useLanguage';
import { getEcosystemUrl } from '../../../constants/ecosystemUrls';
import artisansData from '../../../data/artisans.json';
import WorldMapNetwork from '../../ui/WorldMapNetwork';
import TerreiroSharedBank from './TerreiroSharedBank';
import TerreiroArtisansSection from './TerreiroArtisansSection';
import TerreiroForumSection from './TerreiroForumSection';
import TerreiroAxeTiersLegend from './TerreiroAxeTiersLegend';
import { confirmDialog } from '../../../utils/feedbackBus';

function resolveGroupShowcaseUrl(groupItem) {
  const raw =
    (groupItem.customDomains && groupItem.customDomains[0]) ||
    groupItem.customDomain ||
    groupItem.website ||
    '';
  if (raw) return raw.startsWith('http') ? raw : `https://${raw}`;
  return getEcosystemUrl('mostrador', `/?tenant=${encodeURIComponent(groupItem.id)}`);
}

export default function TerreiroView({ associationData, userData, onBack }) {
  const { t } = useLanguage();
  const [networkGroups, setNetworkGroups] = useState([]);
  const [loadingGroups, setLoadingGroups] = useState(true);
  const [artisans, setArtisans] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [forumPosts, setForumPosts] = useState([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [newPostText, setNewPostText] = useState('');
  const [posting, setPosting] = useState(false);

  const userUniverse = associationData?.universeId || 'maracatu';

  useEffect(() => {
    setArtisans(artisansData.artisans.filter((art) => art.universeId === userUniverse || art.isUniversal));

    const fetchNetworkGroups = async () => {
      try {
        const snap = await getDocs(collection(db, 'associations'));
        const docs = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if ((data.name || data.nom) && data.isPublicInTerreiro !== false) {
            docs.push({ id: docSnap.id, ...data });
          }
        });
        setNetworkGroups(docs);
      } catch (error) {
        console.error('Erreur fetch groupes:', error);
      } finally {
        setLoadingGroups(false);
      }
    };

    const fetchLeaderboard = async () => {
      try {
        const q = query(collection(db, 'associations'), orderBy('contributionPoints', 'desc'), limit(5));
        const snap = await getDocs(q);
        const docs = [];
        snap.forEach((docSnap) => {
          const data = docSnap.data();
          if (data.contributionPoints > 0) docs.push({ id: docSnap.id, ...data });
        });
        setLeaderboard(docs);
      } catch (error) {
        console.error('Erreur fetch leaderboard:', error);
      }
    };

    fetchNetworkGroups();
    fetchLeaderboard();

    const qPosts = query(collection(db, 'forum_posts'), where('universeId', '==', userUniverse));
    const unsubscribe = onSnapshot(
      qPosts,
      (snap) => {
        const docs = [];
        snap.forEach((d) => docs.push({ id: d.id, ...d.data() }));
        docs.sort((a, b) => (b.createdAt?.toMillis?.() || Date.now()) - (a.createdAt?.toMillis?.() || Date.now()));
        setForumPosts(docs.slice(0, 20));
        setLoadingPosts(false);
      },
      (error) => {
        console.error('Erreur fetch forum:', error);
        setLoadingPosts(false);
      }
    );

    return () => unsubscribe();
  }, [userUniverse, userData?.groupId]);

  const handlePostMessage = async (e) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    setPosting(true);
    try {
      await addDoc(collection(db, 'forum_posts'), {
        text: newPostText.trim(),
        authorName: associationData?.name || associationData?.nom || t('cockpit.terreiro.defaultGroup'),
        universeId: userUniverse,
        groupId: userData?.groupId,
        createdAt: serverTimestamp(),
      });
      setNewPostText('');
    } catch (error) {
      console.error('Erreur publication forum:', error);
    } finally {
      setPosting(false);
    }
  };

  const handleDeletePost = async (id) => {
    const confirmed = await confirmDialog(t('cockpit.terreiro.deleteConfirm'));
    if (!confirmed) return;
    try {
      await deleteDoc(doc(db, 'forum_posts', id));
    } catch (error) {
      console.error('Erreur suppression message:', error);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-12">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 text-amber-800 hover:text-amber-600 font-bold text-sm transition-colors w-max bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-100 mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('cockpit.terreiro.back')}
        </button>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#8b4513] text-white rounded-xl p-8 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('/assets/texture.png')] mix-blend-overlay pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl font-black font-cordel mb-2 flex items-center gap-3 text-[#fdf6e7]">
              <div className="w-10 h-10 rounded-full border-2 border-white/20 shadow-md bg-amber-500/20 flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6 text-white" />
              </div>
              {t('cockpit.terreiro.title')}
            </h2>
            <p className="text-amber-100 text-sm md:text-base leading-relaxed">{t('cockpit.terreiro.subtitle')}</p>
          </div>
        </div>
      </div>

      <section className="bg-white rounded-xl border border-[#e6d5c3] shadow-sm p-6 relative overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-xl text-[#4a2e1b] flex items-center gap-2">
            <Globe2 className="w-5 h-5 text-[#8b4513]" />
            {t('cockpit.terreiro.networkTitle')}
          </h3>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
            {t('cockpit.terreiro.worldBadge')}
          </span>
        </div>

        {!loadingGroups && <div className="mb-8"><WorldMapNetwork associations={networkGroups} /></div>}

        {loadingGroups ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => <div key={i} className="h-32 bg-amber-50/50 rounded-xl border border-amber-100 animate-pulse" />)}
          </div>
        ) : networkGroups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {networkGroups.map((groupItem) => (
              <div key={groupItem.id} className="bg-[#fdf6e7] border border-[#d4b895] rounded-xl p-5 flex flex-col justify-between hover:shadow-md transition-all group">
                <div>
                  <h4 className="font-bold text-[#4a2e1b] text-lg leading-tight mb-1">
                    {groupItem.nom || groupItem.name || t('cockpit.terreiro.defaultGroup')}
                  </h4>
                  {groupItem.city && (
                    <p className="text-sm text-[#8b4513] flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {groupItem.city}
                    </p>
                  )}
                </div>
                <a
                  href={resolveGroupShowcaseUrl(groupItem)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center justify-center gap-2 w-full py-2 bg-white border border-[#d4b895] rounded-lg text-sm font-bold text-[#8b4513] group-hover:bg-[#8b4513] group-hover:text-white transition-colors"
                >
                  <Search className="w-4 h-4" />
                  {t('cockpit.terreiro.visitShowcase')}
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-[#fdf6e7]/50 rounded-xl border border-dashed border-[#d4b895]">
            <Compass className="w-12 h-12 text-[#d4b895] mx-auto mb-4" />
            <p className="text-[#8b4513] font-bold text-lg mb-2">{t('cockpit.terreiro.pioneersTitle')}</p>
            <p className="text-[#8b4513]/70 max-w-md mx-auto text-sm">
              {t('cockpit.terreiro.pioneersBody').replace('{universe}', userUniverse)}
            </p>
          </div>
        )}
      </section>

      <TerreiroArtisansSection artisans={artisans} />
      <TerreiroSharedBank userData={userData} associationData={associationData} />

      <TerreiroForumSection
        userUniverse={userUniverse}
        userGroupId={userData?.groupId}
        forumPosts={forumPosts}
        loadingPosts={loadingPosts}
        newPostText={newPostText}
        onChangeNewPostText={setNewPostText}
        posting={posting}
        onPostMessage={handlePostMessage}
        onDeletePost={handleDeletePost}
      />

      <section className="bg-gradient-to-br from-[#8b4513] to-[#4a2e1b] rounded-xl shadow-lg p-1 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/assets/texture.png')] mix-blend-overlay opacity-20 pointer-events-none" />
        <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 relative z-10 border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b border-white/10 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg transform -rotate-3">
                <Trophy className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="font-bold text-2xl text-white font-cordel">{t('cockpit.terreiro.patronsTitle')}</h3>
                <p className="text-amber-200 text-sm">{t('cockpit.terreiro.patronsSubtitle')}</p>
              </div>
            </div>

            <div className="bg-black/20 rounded-lg px-4 py-2 text-center shrink-0">
              <p className="text-[10px] text-amber-200/70 font-bold uppercase tracking-widest mb-1">
                {t('cockpit.terreiro.yourAxePoints')}
              </p>
              <div className="text-2xl font-black text-amber-400 font-cordel flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5" />
                {associationData?.contributionPoints || 0}
              </div>
            </div>
          </div>

          {leaderboard.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {leaderboard.map((assoc, index) => (
                <div key={assoc.id} className="bg-white/10 hover:bg-white/20 transition-colors rounded-xl p-4 flex items-center gap-4 border border-white/5">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-lg shrink-0 shadow-inner ${
                    index === 0 ? 'bg-gradient-to-br from-yellow-300 to-yellow-600 text-yellow-900' :
                    index === 1 ? 'bg-gradient-to-br from-gray-300 to-gray-500 text-gray-900' :
                    index === 2 ? 'bg-gradient-to-br from-orange-300 to-orange-700 text-orange-900' :
                    'bg-white/20 text-amber-100'
                  }`}>
                    {index < 3 ? <Medal className="w-5 h-5" /> : `#${index + 1}`}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-white truncate">
                      {assoc.nom || assoc.name || t('cockpit.terreiro.defaultGroup')}
                    </p>
                    <p className="text-xs text-amber-200/80 truncate flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> {assoc.contributionPoints} pts
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Sparkles className="w-12 h-12 text-white/20 mx-auto mb-3" />
              <p className="text-amber-100/70">{t('cockpit.terreiro.emptyLeaderboard')}</p>
              <p className="text-sm font-bold text-amber-400 mt-2">{t('cockpit.terreiro.firstPatronCta')}</p>
            </div>
          )}

          <TerreiroAxeTiersLegend />
        </div>
      </section>
    </div>
  );
}
