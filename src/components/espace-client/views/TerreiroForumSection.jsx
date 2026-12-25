import React from 'react';
import { MessageSquare, Send, Trash2, Loader2 } from 'lucide-react';
import { useLanguage } from '../../../hooks/useLanguage';

/**
 * Section Mur d'Échanges extraite de TerreiroView (Mode Cliquet).
 */
export default function TerreiroForumSection({
  userUniverse,
  userGroupId,
  forumPosts = [],
  loadingPosts = false,
  newPostText,
  onChangeNewPostText,
  posting,
  onPostMessage,
  onDeletePost,
}) {
  const { t, language } = useLanguage();
  const localeCode = language === 'pt-BR' || language === 'pt' ? 'pt-BR' : 'fr-FR';

  return (
    <section className="bg-[#fdf6e7] rounded-xl border border-[#e6d5c3] shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <MessageSquare className="w-5 h-5 text-[#8b4513]" />
        <h3 className="font-bold text-xl text-[#4a2e1b]">{t('cockpit.terreiro.forumTitle')}</h3>
      </div>

      <form onSubmit={onPostMessage} className="mb-8">
        <div className="relative">
          <textarea
            value={newPostText}
            onChange={(e) => onChangeNewPostText(e.target.value)}
            placeholder={t('cockpit.terreiro.forumPlaceholder').replace('{universe}', userUniverse)}
            className="w-full bg-white border border-[#d4b895] rounded-xl p-4 pr-16 resize-none focus:outline-none focus:border-[#8b4513] focus:ring-1 focus:ring-[#8b4513] min-h-[100px]"
            disabled={posting}
          />
          <button
            type="submit"
            disabled={!newPostText.trim() || posting}
            className="absolute bottom-4 right-4 p-2 bg-[#8b4513] text-white rounded-lg hover:bg-[#6e370f] disabled:opacity-50 transition-colors cursor-pointer"
          >
            {posting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </div>
      </form>

      <div className="space-y-4">
        {loadingPosts ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-[#e6d5c3] flex gap-4 animate-pulse">
              <div className="w-10 h-10 bg-[#e6d5c3] rounded-full shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-[#e6d5c3] rounded w-1/4" />
                <div className="h-3 bg-[#e6d5c3] rounded w-3/4" />
                <div className="h-3 bg-[#e6d5c3] rounded w-1/2" />
              </div>
            </div>
          ))
        ) : forumPosts.length > 0 ? (
          forumPosts.map((post) => (
            <div key={post.id} className="bg-white p-4 rounded-xl border border-[#e6d5c3] flex gap-4 hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 bg-[#8b4513] text-white rounded-full flex items-center justify-center font-bold shrink-0">
                {(post.authorName || '?').charAt(0).toUpperCase()}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-[#4a2e1b] text-sm">{post.authorName}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">
                      {post.createdAt
                        ? new Date(post.createdAt.toMillis ? post.createdAt.toMillis() : Date.now()).toLocaleDateString(localeCode)
                        : t('cockpit.terreiro.justNow')}
                    </span>
                    {post.groupId === userGroupId && (
                      <button
                        type="button"
                        onClick={() => onDeletePost(post.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors ml-2 cursor-pointer"
                        title={t('cockpit.terreiro.deletePostTitle')}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">{post.text}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-8 bg-white/50 rounded-xl border border-dashed border-[#d4b895]">
            <p className="text-[#8b4513]/70">{t('cockpit.terreiro.forumEmpty')}</p>
          </div>
        )}
      </div>
    </section>
  );
}
