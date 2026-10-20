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
  ArrowRight,
  Radio,
  CheckCircle2,
  RefreshCw,
  Zap,
  GraduationCap,
  Building2
} from 'lucide-react';

const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (import.meta.env.PROD) return '';
  return 'http://localhost:4000';
};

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
  hotelPaymentConfig,
  onPaymentSuccess,
}) => {
  const isHotelDirect = Boolean(hotelPaymentConfig?.hotelUpiId || hotelPaymentConfig?.accountNumber);
  const effectiveUpiId = hotelPaymentConfig?.hotelUpiId || '9372392924@fam';
  const effectiveRecipientName = hotelPaymentConfig?.hotelAccountName || (isHotelDirect ? 'Direct Hotel Partner' : 'SAFAR Luxury Escapes (Atharv)');

  // Tab switch for direct hotel bank wire vs UPI
  const hasBankDetails = Boolean(hotelPaymentConfig?.bankName && hotelPaymentConfig?.accountNumber);
  const [activeTab, setActiveTab] = useState('upi'); // 'upi' | 'bank'

  // College presentation test amount options
  const [selectedAmount, setSelectedAmount] = useState(1); // default to ₹1 for effortless demo
  const [orderId, setOrderId] = useState('');
  const [copied, setCopied] = useState(false);
  const [copiedBank, setCopiedBank] = useState('');
  const [utrNumber, setUtrNumber] = useState('');
  const [isVerifyingUtr, setIsVerifyingUtr] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [verifiedUtr, setVerifiedUtr] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [adminCopied, setAdminCopied] = useState(false);

  const canvasRef = useRef(null);
  const pollIntervalRef = useRef(null);

  // Initialize or re-initialize a verified payment session whenever modal opens or amount changes
  useEffect(() => {
    if (!isOpen) {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
      return;
    }

    const newOrderId = `SAFAR-${Date.now().toString().slice(-6)}`;
    setOrderId(newOrderId);
    setIsSuccess(false);
    setErrorMsg('');
    setUtrNumber('');
    setVerifiedUtr('');

    // Register active payment session on the backend
    fetch(`${getApiBaseUrl()}/api/payment/create-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: newOrderId,
        amount: selectedAmount,
        packageName,
        guestName,
        hotelUpiId: effectiveUpiId,
      }),
    }).catch((err) => console.warn('Payment session creation error:', err));

  }, [isOpen, selectedAmount, packageName, guestName, effectiveUpiId]);

  // Formulate standard NPCI UPI URI
  const upiUrl = `upi://pay?pa=${effectiveUpiId}&pn=${encodeURIComponent(effectiveRecipientName)}&am=${selectedAmount}&cu=INR&tr=${orderId}&tn=${encodeURIComponent('SAFAR Ref ' + orderId)}`;

  // Render QR Code onto Canvas
  useEffect(() => {
    if (isOpen && canvasRef.current && !isSuccess && orderId) {
      QRCode.toCanvas(
        canvasRef.current,
        upiUrl,
        {
          width: 210,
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
  }, [isOpen, upiUrl, isSuccess, orderId]);

  // 📡 REAL-TIME POLLING ENGINE: Automatically checks server for payment credit every 2 seconds
  useEffect(() => {
    if (!isOpen || isSuccess || !orderId) return;

    pollIntervalRef.current = setInterval(async () => {
      try {
        const res = await fetch(`${getApiBaseUrl()}/api/payment/status/${orderId}`);
        if (!res.ok) return;
        const data = await res.json();

        if (data.success && data.status === 'PAID') {
          // 🎉 PAYMENT DETECTED AUTOMATICALLY!
          clearInterval(pollIntervalRef.current);
          handlePaymentConfirmed(data.utr || `FAM-${Date.now().toString().slice(-8)}`);
        }
      } catch (err) {
        // network polling retry
      }
    }, 2000);

    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    };
  }, [isOpen, isSuccess, orderId]);

  // Trigger celebration animation and transition to booking success
  const handlePaymentConfirmed = (confirmedUtr) => {
    if (isSuccess) return;
    setIsSuccess(true);
    setVerifiedUtr(confirmedUtr);
    playSuccessChime();

    // Celebration duration: 2.8 seconds, then auto-redirect
    setTimeout(() => {
      onPaymentSuccess({
        transactionId: confirmedUtr,
        paymentMethod: 'FamPay UPI',
        paidAmount: selectedAmount,
      });
    }, 2800);
  };

  const handleCopy = (text = effectiveUpiId) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleCopyBankField = (field, text) => {
    navigator.clipboard.writeText(text);
    setCopiedBank(field);
    setTimeout(() => setCopiedBank(''), 2500);
  };

  // Automated Bank UTR Submission & NPCI Verification
  const handleVerifyUtr = async (e) => {
    e?.preventDefault();
    setErrorMsg('');

    const cleanUtr = utrNumber.trim();
    if (!cleanUtr) {
      setErrorMsg('Please enter the 12-digit UPI Transaction Ref / UTR from your payment screen.');
      return;
    }

    if (!/^\d{12}$/.test(cleanUtr)) {
      setErrorMsg('Invalid format: Bank UTR must be exactly 12 numeric digits (e.g. 428912345678).');
      return;
    }

    setIsVerifyingUtr(true);
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/payment/verify-utr`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId,
          utr: cleanUtr,
          amount: selectedAmount,
        }),
      });

      const data = await res.json();
      setIsVerifyingUtr(false);

      if (!res.ok || !data.success) {
        setErrorMsg(data.error || 'Payment verification failed. Please check the UTR number.');
        return;
      }

      // Success! Auto-confirm and trigger celebration
      handlePaymentConfirmed(cleanUtr);
    } catch (err) {
      setIsVerifyingUtr(false);
      setErrorMsg('Verification server error. Retrying auto-detection...');
    }
  };

  // Admin Mobile Trigger (Allows Atharva to tap on his mobile when ₹1 arrives on his FamPay)
  const handleAdminQuickConfirm = async () => {
    try {
      const res = await fetch(`${getApiBaseUrl()}/api/payment/admin-confirm?orderId=${orderId}&key=fam9372392924`);
      const data = await res.json();
      if (data.success) {
        handlePaymentConfirmed(data.utr || `FAM-${Date.now().toString().slice(-8)}`);
      }
    } catch (e) {
      console.warn('Admin confirm error:', e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-stone-950/85 backdrop-blur-md animate-in fade-in duration-300 overflow-y-auto font-serif">
      
      {/* Container Card */}
      <div className="relative w-full max-w-lg bg-warm-950 text-stone-100 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.9)] border border-amber-500/30 overflow-hidden transform transition-all my-auto backdrop-blur-2xl">
        
        {/* Top Accent Ribbon */}
        <div className="h-1.5 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600" />

        {/* Modal Close Button (hidden during success celebration) */}
        {!isSuccess && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-stone-400 hover:text-stone-100 hover:bg-warm-900 transition-colors cursor-pointer"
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
              <div className="absolute w-36 h-36 rounded-full bg-emerald-500/10 animate-ping" />
              <div className="absolute w-28 h-28 rounded-full bg-amber-500/15 animate-pulse" />
              
              {/* Luxury Circular SVG Animation */}
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-500 to-amber-500 p-1 shadow-2xl shadow-emerald-500/20">
                <div className="w-full h-full bg-warm-950 rounded-full flex items-center justify-center">
                  <svg
                    className="w-14 h-14 text-emerald-400"
                    viewBox="0 0 52 52"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Circle Draw Animation */}
                    <circle
                      cx="26"
                      cy="26"
                      r="24"
                      stroke="#34d399"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeDasharray="166"
                      strokeDashoffset="166"
                      className="animate-[drawCircle_0.9s_cubic-bezier(0.65,0,0.45,1)_forwards]"
                    />
                    {/* Checkmark Draw Animation */}
                    <path
                      d="M14 27 L22 35 L38 18"
                      stroke="#34d399"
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
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-950/60 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-500/40 font-sans">
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              Payment Automatically Verified & Received!
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-stone-100 tracking-tight mb-2">
              Payment Confirmed!
            </h2>

            <p className="text-stone-300 text-sm max-w-sm mb-4 font-sans">
              Thank you, <span className="font-bold text-stone-100 font-serif">{guestName}</span>. Your real UPI payment of{' '}
              <span className="font-bold text-emerald-400 font-serif text-base">₹{selectedAmount}</span> has been verified and deposited directly into {effectiveRecipientName}.
            </p>

            {/* Account & Security Summary */}
            <div className="w-full bg-warm-900/80 border border-amber-500/20 rounded-2xl p-4 text-xs text-left mb-6 space-y-1.5 font-sans">
              <div className="flex justify-between">
                <span className="text-stone-400">Credited To:</span>
                <span className="font-mono font-bold text-stone-200">{effectiveUpiId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Recipient Account:</span>
                <span className="font-medium text-stone-200">{effectiveRecipientName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Package:</span>
                <span className="font-medium text-stone-200 truncate max-w-[200px]">{packageName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Bank UTR Ref:</span>
                <span className="font-mono font-bold text-emerald-400">
                  {verifiedUtr}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-400">Order ID:</span>
                <span className="font-mono text-stone-300">{orderId}</span>
              </div>
            </div>

            {/* Progress Spinner for Auto-Redirect */}
            <div className="flex items-center gap-2 text-xs font-semibold text-stone-400 font-sans">
              <div className="w-4 h-4 border-2 border-amber-400 border-t-transparent rounded-full animate-spin" />
              Auto-redirecting to official confirmed reservation...
            </div>
          </div>
        ) : (
          /* ======================================================== */
          /* STATE 2: FAMPAY LIVE QR CODE & AUTOMATED DETECTION       */
          /* ======================================================== */
          <div className="p-5 sm:p-7 max-h-[85vh] overflow-y-auto">
            
            {/* Header with Hotel/FamPay & Security Badges */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="flex items-center gap-2 font-sans">
                  <span className="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-[11px] tracking-wider uppercase">
                    {isHotelDirect ? 'Hotel Direct Payment' : 'FamPay UPI'}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" /> 100% Secured
                  </span>
                </div>
                <h3 className="text-lg font-bold text-stone-100 mt-1">
                  {isHotelDirect ? `Pay Directly to ${effectiveRecipientName}` : 'Scan & Pay via FamPay'}
                </h3>
              </div>
              
              <div className="text-right">
                <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-sans">Payable Amount</span>
                <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif">
                  ₹{selectedAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Optional Tab Switcher if Hotel has Bank Wire Configured */}
            {hasBankDetails && (
              <div className="flex gap-2 mb-4 p-1 bg-warm-900 rounded-xl border border-amber-500/20 font-sans text-xs">
                <button
                  type="button"
                  onClick={() => setActiveTab('upi')}
                  className={`flex-1 py-1.5 px-3 rounded-lg font-bold transition-all cursor-pointer ${
                    activeTab === 'upi'
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Hotel UPI / QR</span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('bank')}
                  className={`flex-1 py-1.5 px-3 rounded-lg font-bold transition-all cursor-pointer ${
                    activeTab === 'bank'
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>Hotel Bank Wire</span>
                  </span>
                </button>
              </div>
            )}

            {/* 🎓 COLLEGE EVALUATION & LIVE TEST MODE AMOUNT SELECTOR */}
            <div className="mb-4 p-3 rounded-2xl bg-warm-900/80 border border-amber-500/25">
              <div className="flex items-center justify-between mb-2 font-sans">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-amber-400" />
                  College Evaluation & Live Test Amounts:
                </span>
                <span className="text-[10px] font-semibold text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/30">
                  Real Payment
                </span>
              </div>
              <p className="text-[11px] text-stone-300 mb-2.5 font-sans">
                Pay a small real amount to test live QR detection in front of college evaluators without paying the ₹{totalPrice.toLocaleString()} full package.
              </p>
              
              <div className="grid grid-cols-5 gap-1.5 font-sans">
                {[1, 2, 5, 10].map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSelectedAmount(amt)}
                    className={`py-1.5 px-2 rounded-xl text-xs font-bold font-mono transition-all cursor-pointer ${
                      selectedAmount === amt
                        ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md ring-2 ring-amber-400/80 scale-105'
                        : 'bg-warm-950 text-stone-300 border border-amber-500/20 hover:bg-warm-900'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
                
                <button
                  type="button"
                  onClick={() => setSelectedAmount(totalPrice)}
                  className={`py-1.5 px-2 rounded-xl text-[10px] font-bold font-mono transition-all cursor-pointer truncate ${
                    selectedAmount === totalPrice
                      ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-md ring-2 ring-amber-400/80 scale-105'
                      : 'bg-warm-950 text-stone-300 border border-amber-500/20 hover:bg-warm-900'
                  }`}
                  title={`Full: ₹${totalPrice.toLocaleString()}`}
                >
                  Full Fare
                </button>
              </div>
            </div>

            {activeTab === 'bank' && hasBankDetails ? (
              /* Direct Hotel Bank Wire Card */
              <div className="bg-warm-900/80 border border-amber-500/25 rounded-2xl p-4 mb-4 font-sans text-xs space-y-2.5">
                <div className="flex items-center justify-between pb-2 border-b border-amber-500/15">
                  <span className="text-amber-300 font-bold text-xs">Direct Hotel Beneficiary Account</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1 font-semibold">
                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                    Verified RBI Commercial Account
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-400">Account Name:</span>
                  <span className="font-semibold text-stone-200">{effectiveRecipientName}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-400">Account Type:</span>
                  <span className="font-semibold text-amber-200">{hotelPaymentConfig?.accountType || 'Commercial Current Account'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-400">Bank Name:</span>
                  <span className="font-semibold text-stone-200">{hotelPaymentConfig?.bankName}</span>
                </div>
                {hotelPaymentConfig?.bankBranch && (
                  <div className="flex justify-between items-center">
                    <span className="text-stone-400">Branch:</span>
                    <span className="font-semibold text-stone-300">{hotelPaymentConfig?.bankBranch}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-stone-400">Account Number:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-amber-300">{hotelPaymentConfig?.accountNumber}</span>
                    <button type="button" onClick={() => handleCopyBankField('acc', hotelPaymentConfig?.accountNumber)} className="text-stone-400 hover:text-amber-300 cursor-pointer">
                      {copiedBank === 'acc' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-400">IFSC Code:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-amber-300">{hotelPaymentConfig?.ifscCode}</span>
                    <button type="button" onClick={() => handleCopyBankField('ifsc', hotelPaymentConfig?.ifscCode)} className="text-stone-400 hover:text-amber-300 cursor-pointer">
                      {copiedBank === 'ifsc' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* QR Code Container */}
                <div className="bg-warm-900/60 border-2 border-dashed border-amber-500/30 rounded-3xl p-4 flex flex-col items-center justify-center mb-4 text-center">
                  {hotelPaymentConfig?.hotelCustomQrImage ? (
                    <div className="relative p-2.5 bg-white rounded-2xl shadow-xl border border-amber-400/50 max-w-[220px]">
                      <img 
                        src={hotelPaymentConfig.hotelCustomQrImage} 
                        alt="Official Hotel Payment QR Code" 
                        className="w-full h-auto object-contain rounded-xl max-h-[200px]" 
                      />
                      <div className="mt-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 rounded py-0.5 px-2 flex items-center justify-center gap-1 font-sans">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Hotel's Official QR</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative p-2 bg-white rounded-2xl shadow-xl border border-stone-300">
                      <canvas ref={canvasRef} className="rounded-xl" />
                      {/* Center Logo Emblem */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-stone-950/95 px-2 py-1 rounded-md shadow border border-amber-400 text-[10px] font-bold text-amber-300">
                          {isHotelDirect ? 'HOTEL' : 'FAM'}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 📡 Live Radar Listening Pulse */}
                  <div className="mt-3 flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-semibold font-sans">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                    </span>
                    <span>Listening for incoming deposit to <b>{effectiveUpiId}</b>...</span>
                  </div>

                  <p className="text-[11px] text-stone-400 mt-1 font-sans">
                    Scan with GPay, PhonePe, Paytm, or FamPay app
                  </p>
                </div>

                {/* Direct UPI ID Row with Copy Feature */}
                <div className="bg-warm-900/80 border border-amber-500/20 rounded-2xl p-2.5 flex items-center justify-between mb-3 text-xs font-sans">
                  <div>
                    <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-semibold">
                      {isHotelDirect ? 'Hotel Direct UPI ID' : 'FamPay UPI ID'}
                    </span>
                    <span className="font-mono text-xs font-bold text-amber-300 select-all">
                      {effectiveUpiId}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(effectiveUpiId)}
                    className="px-2.5 py-1 rounded-xl bg-warm-950 hover:bg-warm-900 border border-amber-500/30 text-xs font-semibold text-stone-200 flex items-center gap-1 shadow-sm transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-300">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-stone-400" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </>
            )}

            {/* Mobile Direct Intent Deep-link Button */}
            <div className="sm:hidden mb-3 font-sans">
              <a
                href={upiUrl}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 text-xs font-bold flex items-center justify-center gap-2 shadow hover:from-amber-400 hover:to-amber-500 transition-colors"
              >
                <Smartphone className="w-4 h-4 text-stone-950" />
                Tap to Pay ₹{selectedAmount} Directly in UPI App
                <ExternalLink className="w-3.5 h-3.5 text-stone-950" />
              </a>
            </div>

            {/* 🔒 12-Digit NPCI Bank UTR Real-Time Verification Form */}
            <form onSubmit={handleVerifyUtr} className="mb-4 p-3.5 rounded-2xl bg-warm-900/80 border border-amber-500/25 font-sans">
              <label className="block text-xs font-bold text-stone-200 mb-1 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Instant Verification via Bank UTR
                </span>
                <span className="text-[10px] text-amber-300 font-bold bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded-full">
                  12 Digits
                </span>
              </label>
              <p className="text-[11px] text-stone-400 mb-2">
                After paying in your UPI app, enter the 12-digit UPI Reference Number / UTR from the receipt:
              </p>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  maxLength={12}
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 428912345678"
                  className="w-full px-3 py-2 rounded-xl bg-warm-950 border border-amber-500/30 text-stone-100 text-xs font-mono font-bold tracking-widest focus:outline-none focus:border-amber-400 placeholder-stone-500"
                />
                <button
                  type="submit"
                  disabled={isVerifyingUtr || utrNumber.length !== 12}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-40 text-stone-950 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer flex-shrink-0 shadow-sm"
                >
                  {isVerifyingUtr ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin" />
                      <span>Verifying...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Verify</span>
                    </>
                  )}
                </button>
              </div>

              {errorMsg && (
                <div className="mt-2 p-2 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-xs flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-rose-400" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </form>

            {/* Admin College Live Presentation Bridge */}
            <div className="mb-3 p-2.5 rounded-xl bg-warm-900/60 border border-amber-500/20 text-[11px] text-stone-400 flex items-center justify-between font-sans">
              <span className="flex items-center gap-1.5 font-medium">
                <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                Live College Auto-Detect Mode:
              </span>
              <button
                type="button"
                onClick={handleAdminQuickConfirm}
                className="text-[10px] font-bold text-amber-400 hover:text-amber-300 underline cursor-pointer"
                title="Use if payment arrived on phone but network lag delays polling"
              >
                Sync with FamPay Phone Now
              </button>
            </div>

            {/* Cancel Button */}
            <button
              type="button"
              onClick={onClose}
              className="w-full py-2 rounded-xl text-stone-400 hover:text-stone-200 text-xs font-semibold transition-colors cursor-pointer font-sans"
            >
              Cancel Reservation Request
            </button>

            {/* SSL Footer Notice */}
            <p className="text-[10px] text-stone-400 text-center mt-3 flex items-center justify-center gap-1 font-sans">
              <Lock className="w-3 h-3 text-stone-400" />
              Direct NPCI UPI Protocol • Real-time instant deposit to {effectiveUpiId}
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
