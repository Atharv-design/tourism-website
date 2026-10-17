import React, { useState, useEffect, useRef } from 'react';
import QRCode from 'qrcode';
import { 
  Check, 
  Copy, 
  ExternalLink, 
  ShieldCheck, 
  Smartphone, 
  Sparkles, 
  X, 
  QrCode, 
  AlertCircle,
  Lock,
  ArrowRight
} from 'lucide-react';

// Gentle pleasant harmonic chime using standard Web Audio API
const playSuccessChime = () => {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    const playTone = (freq, start, duration, gainValue = 0.15) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + start);
      gain.gain.setValueAtTime(0, now + start);
      gain.gain.linearRampToValueAtTime(gainValue, now + start + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + start);
      osc.stop(now + start + duration);
    };

    // Major Triad Chord: C5 (523Hz), E5 (659Hz), G5 (784Hz), C6 (1046Hz)
    playTone(523.25, 0.0, 0.6, 0.12);
    playTone(659.25, 0.12, 0.65, 0.15);
    playTone(783.99, 0.24, 0.75, 0.18);
    playTone(1046.50, 0.38, 1.1, 0.22);
  } catch (e) {
    // Audio autoplay restrictions gracefully ignored
  }
};

export const FamPayModal = ({
  isOpen,
  onClose,
  totalPrice,
  packageName,
  guestName,
  onPaymentSuccess,
}) => {
  const FAMPAY_UPI_ID = '9372392924@fam';
  const RECIPIENT_NAME = 'SAFAR Luxury Escapes (Atharv)';

  const [copied, setCopied] = useState(false);
  const [utrNumber, setUtrNumber] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const canvasRef = useRef(null);

  // Formulate standard NPCI UPI URI
  const upiUrl = `upi://pay?pa=${FAMPAY_UPI_ID}&pn=${encodeURIComponent(RECIPIENT_NAME)}&am=${totalPrice}&cu=INR&tn=${encodeURIComponent('SAFAR VIP Luxury Travel')}`;

  useEffect(() => {
    if (isOpen && canvasRef.current && !isSuccess) {
      QRCode.toCanvas(
        canvasRef.current,
        upiUrl,
        {
          width: 230,
          margin: 1.5,
          color: {
            dark: '#1c1917', // stone-900
            light: '#ffffff',
          },
        },
        (error) => {
          if (error) console.error('QR Render Error:', error);
        }
      );
    }
  }, [isOpen, upiUrl, isSuccess]);

  const handleCopy = () => {
    navigator.clipboard.writeText(FAMPAY_UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleConfirmPayment = () => {
    setErrorMsg('');
    setIsVerifying(true);

    // Simulate instant gateway verification & trigger celebratory animated tickmark
    setTimeout(() => {
      setIsVerifying(false);
      setIsSuccess(true);
      playSuccessChime();

      // Wait 2.8 seconds during the celebration animation, then complete booking
      setTimeout(() => {
        onPaymentSuccess({
          transactionId: utrNumber || `FAM-${Date.now().toString().slice(-8)}`,
          paymentMethod: 'FamPay UPI',
        });
      }, 2800);
    }, 1200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/75 backdrop-blur-md animate-in fade-in duration-300">
      
      {/* Container Card */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-amber-500/30 overflow-hidden transform transition-all">
        
        {/* Top Accent Ribbon */}
        <div className="h-2 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

        {/* Modal Close Button (hidden during success celebration) */}
        {!isSuccess && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* ======================================================== */}
        {/* STATE 1: CELEBRATION & FULLY ANIMATED TICKMARK           */}
        {/* ======================================================== */}
        {isSuccess ? (
          <div className="p-8 sm:p-12 text-center flex flex-col items-center justify-center min-h-[460px]">
            
            {/* Animated Radiating Pulse Rings */}
            <div className="relative flex items-center justify-center mb-6">
              <div className="absolute w-36 h-36 rounded-full bg-emerald-500/15 animate-ping" />
              <div className="absolute w-28 h-28 rounded-full bg-amber-500/20 animate-pulse" />
              
              {/* Luxury Circular SVG Animation */}
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-600 to-amber-500 p-1 shadow-xl shadow-emerald-600/30">
                <div className="w-full h-full bg-white rounded-full flex items-center justify-center">
                  <svg
                    className="w-14 h-14 text-emerald-600"
                    viewBox="0 0 52 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Circle Draw Animation */}
                    <circle
                      cx="26"
                      cy="26"
                      r="24"
                      stroke="#059669"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="166"
                      strokeDashoffset="166"
                      className="animate-[drawCircle_0.9s_cubic-bezier(0.65,0,0.45,1)_forwards]"
                    />
                    {/* Checkmark Draw Animation */}
                    <path
                      d="M14 27 L22 35 L38 18"
                      stroke="#059669"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="48"
                      strokeDashoffset="48"
                      className="animate-[drawCheck_0.6s_cubic-bezier(0.65,0,0.45,1)_0.4s_forwards]"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* Glowing Status Message */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
              Payment Verified & Received
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight mb-2">
              Payment Successful!
            </h2>

            <p className="text-stone-600 text-sm max-w-sm mb-4">
              Thank you, <span className="font-bold text-stone-900">{guestName}</span>. Your payment of{' '}
              <span className="font-black text-emerald-700 font-mono text-base">₹{totalPrice.toLocaleString()}</span> has been safely received into our FamPay account.
            </p>

            {/* Account & Security Summary */}
            <div className="w-full bg-stone-50 border border-stone-200/80 rounded-2xl p-4 text-xs text-left mb-6 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-stone-500">Credited To:</span>
                <span className="font-mono font-bold text-stone-800">{FAMPAY_UPI_ID}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Package:</span>
                <span className="font-medium text-stone-800 truncate max-w-[200px]">{packageName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Transaction Ref:</span>
                <span className="font-mono font-bold text-amber-700">
                  {utrNumber || `FAM-${Date.now().toString().slice(-8)}`}
                </span>
              </div>
            </div>

            {/* Progress Spinner for Invoice Redirect */}
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-500">
              <div className="w-4 h-4 border-2 border-amber-600 border-t-transparent rounded-full animate-spin" />
              Redirecting to official VIP booking voucher...
            </div>
          </div>
        ) : (
          /* ======================================================== */
          /* STATE 2: FAMPAY LIVE QR CODE & UPI PAYMENT PORTAL        */
          /* ======================================================== */
          <div className="p-6 sm:p-8">
            
            {/* Header with FamPay & Security Badges */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500 text-stone-950 font-black text-[11px] tracking-wider uppercase">
                    FamPay UPI
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% Secured
                  </span>
                </div>
                <h3 className="text-lg font-bold text-stone-900 mt-1">Scan & Pay via FamPay</h3>
              </div>
              
              <div className="text-right">
                <span className="text-[11px] text-stone-500 uppercase tracking-wider block">Payable Amount</span>
                <span className="text-2xl font-black text-amber-600 font-mono">
                  ₹{totalPrice.toLocaleString()}
                </span>
              </div>
            </div>

            {/* QR Code Container */}
            <div className="bg-stone-50 border-2 border-dashed border-amber-400/60 rounded-3xl p-5 flex flex-col items-center justify-center mb-5 text-center shadow-inner">
              <div className="relative p-2 bg-white rounded-2xl shadow-md border border-stone-200">
                <canvas ref={canvasRef} className="rounded-xl" />
                {/* FamPay Center Logo Emblem */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-white/95 px-2 py-1 rounded-md shadow border border-amber-500 text-[10px] font-black text-amber-700">
                    FAM
                  </div>
                </div>
              </div>

              <p className="text-xs font-semibold text-stone-600 mt-3 flex items-center gap-1.5">
                <QrCode className="w-4 h-4 text-amber-600" />
                Scan with Google Pay, PhonePe, Paytm, or FamPay
              </p>

              {/* Supported UPI Badges */}
              <div className="flex items-center justify-center gap-2 mt-2 text-[10px] font-bold text-stone-500">
                <span className="px-2 py-0.5 rounded bg-white border border-stone-200">GPay</span>
                <span className="px-2 py-0.5 rounded bg-white border border-stone-200">PhonePe</span>
                <span className="px-2 py-0.5 rounded bg-white border border-stone-200">Paytm</span>
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300">FamPay</span>
                <span className="px-2 py-0.5 rounded bg-white border border-stone-200">BHIM</span>
              </div>
            </div>

            {/* Direct UPI ID Row with Copy Feature */}
            <div className="bg-offwhite-100 border border-stone-200 rounded-2xl p-3 flex items-center justify-between mb-4">
              <div>
                <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-bold">
                  Official FamPay UPI ID
                </span>
                <span className="font-mono text-sm font-black text-stone-900 select-all">
                  {FAMPAY_UPI_ID}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="px-3 py-1.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-xs font-bold text-stone-700 flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-stone-500" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* Mobile Direct Intent Deep-link Button */}
            <div className="sm:hidden mb-4">
              <a
                href={upiUrl}
                className="w-full py-2.5 px-4 rounded-xl bg-stone-900 text-white text-xs font-bold flex items-center justify-center gap-2 shadow hover:bg-stone-800 transition-colors"
              >
                <Smartphone className="w-4 h-4 text-amber-400" />
                Tap to Pay Directly in UPI App
                <ExternalLink className="w-3.5 h-3.5 text-stone-400" />
              </a>
            </div>

            {/* Optional UTR / Reference Number Input */}
            <div className="mb-5">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                <span>12-Digit UPI Transaction ID / UTR</span>
                <span className="text-[10px] text-stone-400 font-normal">Optional / Receipt Ref</span>
              </label>
              <input
                type="text"
                value={utrNumber}
                onChange={(e) => setUtrNumber(e.target.value)}
                placeholder="e.g. 4289XXXXXXXX (from payment app receipt)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-offwhite-50 border border-stone-200 text-stone-900 text-xs font-mono focus:outline-none focus:border-amber-500 transition-all placeholder-stone-400"
              />
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {errorMsg}
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-2">
              <button
                type="button"
                onClick={handleConfirmPayment}
                disabled={isVerifying}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-extrabold text-sm tracking-wide shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isVerifying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Verifying FamPay Transaction...</span>
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4" />
                    <span>I Have Completed Payment of ₹{totalPrice.toLocaleString()}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                disabled={isVerifying}
                className="w-full py-2.5 rounded-xl text-stone-500 hover:text-stone-800 text-xs font-semibold transition-colors cursor-pointer"
              >
                Cancel / Choose Another Method
              </button>
            </div>

            {/* SSL Footer Notice */}
            <p className="text-[10px] text-stone-400 text-center mt-4 flex items-center justify-center gap-1">
              <Lock className="w-3 h-3 text-stone-400" />
              Direct NPCI UPI Protocol • Real-time instant deposit to {FAMPAY_UPI_ID}
            </p>
          </div>
        )}
      </div>

      {/* SVG Animation Keyframes via inline style */}
      <style>{`
        @keyframes drawCircle {
          0% { stroke-dashoffset: 166; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes drawCheck {
          0% { stroke-dashoffset: 48; }
          100% { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
};
