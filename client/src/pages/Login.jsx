import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { Compass, ShieldCheck, Sparkles, AlertCircle, ArrowLeft } from 'lucide-react';
import { SafarLogo } from '../components/SafarLogo';

export const Login = () => {
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const { handleGoogleAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const redirectUrl = queryParams.get('redirect') || '/';
  const alertMessage = location.state?.message;

  const onGoogleSuccess = async (credentialResponse) => {
    setErrorMsg('');
    setLoading(true);
    try {
      await handleGoogleAuth(credentialResponse);
      navigate(redirectUrl, { replace: true });
    } catch (err) {
      setErrorMsg('Google login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFirebaseGoogleLogin = async () => {
    setErrorMsg('');
    setLoading(true);
    try {
      await handleGoogleAuth();
      navigate(redirectUrl, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Google authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-16 flex items-center justify-center px-4 bg-warm-950 text-stone-100 font-serif">
      <div className="w-full max-w-md p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 shadow-2xl backdrop-blur-xl relative">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-sans font-semibold mb-6 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>

        <div className="text-center mb-8 flex flex-col items-center">
          <div className="mb-4">
            <SafarLogo variant="light" animated={true} showSubtitle={false} />
          </div>
          <p className="text-stone-300 text-xs mt-1 max-w-xs mx-auto leading-relaxed font-sans">
            Sign in with Google to manage your SAFAR bookings, vouchers, and luxury travel requests.
          </p>
        </div>

        {alertMessage && (
          <div className="p-3.5 mb-6 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5 font-sans">
            <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <span>{alertMessage}</span>
          </div>
        )}

        {errorMsg && (
          <div className="p-3.5 mb-6 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-2.5 font-sans">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Pure Google Login Options */}
        <div className="space-y-4 mb-6">
          <button
            type="button"
            disabled={loading}
            onClick={handleFirebaseGoogleLogin}
            className="w-full py-3.5 px-5 rounded-2xl bg-warm-900 hover:bg-warm-850 border border-amber-500/30 text-stone-100 text-sm font-semibold flex items-center justify-center gap-3 transition-all duration-200 shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99] cursor-pointer font-sans"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-amber-400 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                </svg>
                <span>Continue with Google</span>
              </>
            )}
          </button>

          <div className="flex justify-center pt-2">
            <GoogleLogin
              onSuccess={onGoogleSuccess}
              onError={() => setErrorMsg('Google sign-in was cancelled or failed.')}
              theme="filled_black"
              shape="pill"
              text="signin_with"
              size="large"
              width="340px"
            />
          </div>
        </div>

        {/* Security & Setup Guidelines */}
        <div className="pt-6 border-t border-amber-500/15 space-y-2 text-[11px] text-stone-400 font-sans">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
            <span>Secure Firebase & Google OAuth 2.0 Identity Flow</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
            <span>Fast one-click authorization without passwords</span>
          </div>
        </div>
      </div>
    </div>
  );
};
