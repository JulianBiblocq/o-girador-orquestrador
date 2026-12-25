import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import { getPublishedReviews } from '../services/telemetryService';
import { useLanguage } from '../hooks/useLanguage';

/**
 * Section publique des avis validés (règle Zéro Bloc Vide : masquée pendant le chargement ou sans avis).
 */
export default function PublicReviewsSection() {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const fetchReviews = async () => {
      setLoading(true);
      const data = await getPublishedReviews();
      if (!active) return;
      setReviews(Array.isArray(data) ? data : []);
      setLoading(false);
    };
    fetchReviews();
    return () => {
      active = false;
    };
  }, []);

  if (loading || reviews.length === 0) {
    return null;
  }

  const renderStars = (rating) => '⭐'.repeat(rating) + '☆'.repeat(5 - rating);

  return (
    <section id="avis" className="py-16 bg-[#fdf6e7] border-y border-[#4a2e1b]/10 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[url('/assets/texture.png')] mix-blend-overlay pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-[#4a2e1b] font-cordel mb-4 drop-shadow-sm">
            {t('reviews.titlePrefix')} <span className="text-[#d2691e]">O Girador</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-700 max-w-3xl mx-auto">{t('reviews.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.slice(0, 6).map((review) => (
            <div
              key={review.id}
              className="bg-white p-8 rounded-2xl shadow-xl shadow-[#4a2e1b]/5 flex flex-col justify-between border border-[#4a2e1b]/10 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-[#f4e8cf] opacity-50" />
              <div>
                <div className="flex flex-col mb-6 gap-2">
                  <div className="text-xl tracking-widest text-[#d99f4d]">{renderStars(review.rating || 5)}</div>
                  {review.targetApp && review.targetApp !== 'Plateforme Globale' && (
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8b4513] bg-[#fdf6e7] px-2 py-1 rounded w-fit border border-[#8b4513]/20">
                      {t('reviews.targetAppPrefix')} {review.targetApp}
                    </span>
                  )}
                </div>
                <p className="text-gray-700 leading-relaxed italic relative z-10">"{review.comment}"</p>
              </div>
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <div className="font-bold text-[#4a2e1b]">
                    {review.userEmail ? review.userEmail.split('@')[0] : t('reviews.anonymous')}
                  </div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider mt-1">
                    {review.appSource || t('reviews.defaultRole')}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
