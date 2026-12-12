import React, { useState, useEffect } from 'react';
import { StorageService } from '../services/storage';
import { useAuth } from '../context/AuthContext';
import { Star, MessageSquarePlus, CheckCircle2, AlertCircle, X, ShieldCheck } from 'lucide-react';

interface TestimonialsPageProps {
  onNavigate: (view: string, params?: any) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate }) => {
  const { currentUser, loginWithGoogle } = useAuth();
  const testimonials = StorageService.getTestimonials(true);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState(currentUser?.fullName || '');
  const [title, setTitle] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  useEffect(() => {
    if (currentUser?.fullName) {
      setName((prev) => prev || currentUser.fullName);
    }
  }, [currentUser]);

  const handleGoogleSignInForReview = async () => {
    setError(null);
    setAuthLoading(true);
    const res = await loginWithGoogle('customer');
    setAuthLoading(false);
    if (!res.success && res.error) {
      setError(res.error);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const res = StorageService.submitReview({
      customerName: name,
      customerTitle: title,
      rating,
      reviewText
    });

    if (res.success) {
      setSuccess(true);
      setName('');
      setTitle('');
      setReviewText('');
      setTimeout(() => {
        setSuccess(false);
        setModalOpen(false);
      }, 4000);
    } else {
      setError(res.error || 'Failed to submit review.');
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Editorial Page Banner */}
      <section className="page-banner-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-2">
            <button type="button" onClick={() => onNavigate('home')} className="hover:text-white transition cursor-pointer">
              Home
            </button>
            <span>/</span>
            <span className="text-slate-200">Reviews & Stories</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-2 font-display tracking-tight">
            Traveler Experiences
          </h1>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
            Verified accounts from travelers who journeyed through Cox's Bazar, Saint Martin, Sajek Valley, Sreemangal, and beyond.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12 pb-6 border-b border-slate-100">
          <div>
            <span className="text-blue-600 font-bold text-xs uppercase tracking-widest block mb-1">
              Verified Feedback
            </span>
            <h2 className="text-3xl font-extrabold text-slate-950 font-display">
              {testimonials.length} Traveler Reviews
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="bg-slate-950 hover:bg-blue-600 text-white font-bold text-xs px-5 py-3 rounded-xl transition flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <MessageSquarePlus className="w-4 h-4" />
            <span>Submit Your Review</span>
          </button>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-2xl p-7 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-700 text-sm leading-relaxed mb-6">
                  "{t.reviewText}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-950 text-sm font-display">{t.customerName}</h4>
                  <p className="text-[11px] text-slate-500">{t.customerTitle || 'Verified Traveler'}</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md">
                  Verified Traveler
                </span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Review Submission Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl border border-slate-100 relative">
            
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-1">
              Share Your Journey
            </span>
            <h3 className="text-xl font-extrabold text-slate-950 font-display mb-1">
              Submit Traveler Review
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Reviews are verified by our moderation team before appearing on the public website.
            </p>

            {success ? (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-6 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm">Thank You!</h4>
                <p className="text-xs text-emerald-700">
                  Your review has been submitted for review and will be published shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                    Trip Destination / Title *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Cox's Bazar Family Holiday"
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                    Rating *
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="cursor-pointer"
                      >
                        <Star
                          className={`w-6 h-6 ${
                            star <= rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-600 uppercase tracking-wider block mb-1">
                    Your Review *
                  </label>
                  <textarea
                    rows={4}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    placeholder="Describe your tour experience, guides, hotel quality..."
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-600 focus:outline-none"
                    required
                  />
                </div>

                {error && (
                  <p className="text-xs text-rose-600 font-semibold">{error}</p>
                )}

                {!currentUser ? (
                  <button
                    type="button"
                    onClick={handleGoogleSignInForReview}
                    disabled={authLoading}
                    className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition text-xs cursor-pointer shadow-xs"
                  >
                    {authLoading ? 'Connecting to Google...' : 'Sign in with Google to Submit Review'}
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="w-full bg-slate-950 hover:bg-blue-600 text-white font-bold py-3 rounded-xl transition text-xs cursor-pointer shadow-xs"
                  >
                    Post Review for Moderation
                  </button>
                )}
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
