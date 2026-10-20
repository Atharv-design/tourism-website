import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@apollo/client';
import { 
  Building2, 
  Lock, 
  Mail, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  AlertCircle,
  ChevronRight
} from 'lucide-react';
import { LOGIN_MUTATION } from '../apollo/mutations';
import { useAuth } from '../context/AuthContext';

export const PartnerLogin = () => {
  const navigate = useNavigate();
  const { setAuthSession } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [loginMutation, { loading }] = useMutation(LOGIN_MUTATION);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    try {
      const { data } = await loginMutation({
        variables: {
          email: email.trim().toLowerCase(),
          password,
        },
      });

      if (data?.login?.token) {
        const user = data.login.user;
        if (user.role !== 'hotel_manager' && user.role !== 'super_admin') {
          setErrorMsg('Access Restricted: This portal is exclusively for verified hotel managers and platform administrators.');
          return;
        }

        setAuthSession(data.login.token, user);
        navigate('/partner/dashboard', { replace: true });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please verify your email and password.');
    }
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-serif pt-32 pb-16 px-4 sm:px-6 lg:px-8 selection:bg-amber-500 selection:text-stone-950 flex items-center justify-center">
      
      {/* Background ambient glow */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 blur-[130px] rounded-full" />
      </div>

      <div className="relative w-full max-w-md">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase mb-3 font-sans">
            <Building2 className="w-3.5 h-3.5" />
            Partner Portal Login
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-stone-100">
            Manager Access
          </h1>
          <p className="mt-2 text-stone-400 text-xs sm:text-sm font-sans">
            Manage your hotel's suites, real-time room stock, guest reservations, and review replies.
          </p>
        </div>

        {/* Error notification banner */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-950/50 border border-rose-500/50 text-rose-300 text-xs font-sans flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form Container */}
        <div className="bg-warm-950/80 backdrop-blur-2xl border border-amber-500/25 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/80">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2 font-sans flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                Manager Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="manager@hotel.com"
                className="w-full px-4 py-3 rounded-xl bg-warm-900/90 border border-amber-500/30 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 transition-colors font-sans text-sm"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-300 uppercase tracking-wider mb-2 font-sans flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-amber-400" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl bg-warm-900/90 border border-amber-500/30 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 transition-colors font-sans text-sm"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-600 hover:brightness-110 text-stone-950 font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-amber-500/25 transition-all cursor-pointer disabled:opacity-50 font-sans"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                  <span>Authenticating Manager...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Enter Partner Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Data security reminder */}
          <div className="mt-6 pt-4 border-t border-amber-500/15 flex items-center gap-2 text-[11px] text-stone-400 font-sans">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>Strict data isolation: You only see your hotel's reservations.</span>
          </div>
        </div>

        {/* Bottom register link */}
        <p className="mt-6 text-center text-xs text-stone-400 font-sans">
          Want to register a new luxury hotel on SAFAR?{' '}
          <Link to="/partner-register" className="text-amber-400 hover:text-amber-300 font-bold underline transition-colors">
            Register Property Here
          </Link>
        </p>

      </div>
    </div>
  );
};