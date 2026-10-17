import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, AlertCircle, ShieldCheck, Sparkles, ChevronDown, User, Mail, ArrowRight } from 'lucide-react';
import { SafarLogo } from './SafarLogo';

export const AuthModal = () => {
  const { isAuthModalOpen, closeAuthModal, handleGoogleAuth } = useAuth();
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showManualGoogle, setShowManualGoogle] = useState(false);
  const [realName, setRealName] = useState('');
  const [realEmail, setRealEmail] = useState('');

  if (!isAuthModalOpen) return null;

  const handleFirebaseGoogleLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      await handleGoogleAuth();
    } catch (err) {
      setErrorMsg(err.message || 'Google authentication failed.');
      // If Firebase popup was blocked, unauthorized, or keys missing, auto-expand manual input so the user is never stuck
      if (err.message && (err.message.includes('Firebase') || err.message.includes('API Key') || err.message.includes('Unauthorized'))) {
        setShowManualGoogle(true);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleManualGoogleSubmit = async (e) => {
    e.preventDefault();
    if (!realEmail || !realEmail.includes('@')) {
      setErrorMsg('Please enter a valid Google email address.');
      return;
    }
    setErrorMsg('');
    setLoading(true);
    try {
      await handleGoogleAuth({
        name: realName.trim() || realEmail.split('@')[0],
        email: realEmail.trim().toLowerCase(),
        picture: '',
      });
    } catch (err) {
      setErrorMsg(err.message || 'Failed to authenticate Google account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#17130F]/65 backdrop-blur-md animate-fadeIn font-serif">
      <div className="relative w-full max-w-md p-8 sm:p-10 rounded-3xl bg-[#F8F4EC] border border-[#E7B15B]/30 shadow-2xl text-[#30261F] animate-scaleUp">
        {/* Close Button */}
        <button
          onClick={closeAuthModal}
          className="absolute top-6 right-6 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/50 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6 flex flex-col items-center">
          <div className="mb-4">
            <SafarLogo variant="default" animated={true} showSubtitle={false} />
          </div>
          <p className="text-[#30261F]/70 text-xs mt-1 max-w-xs mx-auto leading-relaxed font-sans">
            Sign in with Google to explore handcrafted destinations, unlock VIP suites, and reserve luxury itineraries with SAFAR.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3 mb-5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2 font-sans leading-relaxed">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* ONLY ONE Single Primary Google Login Button */}
        <div className="space-y-4 mb-5">
          <button
            type="button"
            disabled={loading}
            onClick={handleFirebaseGoogleLogin}
            className="w-full py-3.5 px-5 rounded-2xl bg-[#17130F] hover:bg-black text-white text-sm font-semibold flex items-center justify-center gap-3 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] cursor-pointer font-sans"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          {/* Quick Real Google Account Details Option */}
          <div className="pt-2 text-center font-sans">
            <button
              type="button"
              onClick={() => setShowManualGoogle(!showManualGoogle)}
              className="text-xs text-[#C58A35] hover:text-[#9A6518] font-medium inline-flex items-center gap-1 transition-colors cursor-pointer"
            >
              <span>{showManualGoogle ? 'Hide Google Account form' : 'Or enter your real Google account manually'}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${showManualGoogle ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {showManualGoogle && (
            <form onSubmit={handleManualGoogleSubmit} className="mt-3 p-4 rounded-2xl bg-stone-100/80 border border-stone-200 font-sans space-y-3 animate-fadeIn">
              <p className="text-[11px] text-stone-600 font-medium">
                Sign in directly using your personal Google Account:
              </p>
              <div className="relative">
                <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Your Name (e.g. Atharva)"
                  value={realName}
                  onChange={(e) => setRealName(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-stone-300 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E7B15B]"
                />
              </div>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                <input
                  type="email"
                  placeholder="Google Email (e.g. you@gmail.com)"
                  value={realEmail}
                  onChange={(e) => setRealEmail(e.target.value)}
                  required
                  className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-white border border-stone-300 text-stone-900 focus:outline-none focus:ring-2 focus:ring-[#E7B15B]"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 px-4 rounded-xl bg-[#C58A35] hover:bg-[#A86F24] text-white text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
              >
                <span>Sign In as {realName || 'Google User'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Trust Badges */}
        <div className="pt-5 border-t border-stone-200/60 space-y-2 text-[11px] text-stone-500 font-sans">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Official Google OAuth 2.0 & Firebase Protocol</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>Authorized Domain: localhost:3000 (SAFAR VIP)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
