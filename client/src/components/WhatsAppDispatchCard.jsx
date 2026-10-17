import React, { useState } from 'react';
import { MessageSquare, CheckCircle, ExternalLink, Copy, Check, Send } from 'lucide-react';

export const WhatsAppDispatchCard = ({ booking, type = 'booking' }) => {
  const [copied, setCopied] = useState(false);

  if (!booking) return null;

  const phone = booking.guestPhone || '9876543210';
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const displayPhone = cleanPhone.length === 10 ? `+91 ${cleanPhone}` : `+${cleanPhone}`;
  const isCancelled = type === 'cancellation' || booking.bookingStatus === 'Cancelled';
  const whatsappUrl = booking.whatsappUrl || `https://api.whatsapp.com/send?phone=${cleanPhone}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(whatsappUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className={`p-6 sm:p-7 rounded-3xl border transition-all mb-8 shadow-sm ${
      isCancelled
        ? 'bg-gradient-to-br from-stone-50 via-rose-50/40 to-stone-50 border-rose-200'
        : 'bg-gradient-to-br from-amber-50/60 via-emerald-50/40 to-amber-50/40 border-amber-900/15'
    }`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-stone-200/80">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${
            isCancelled ? 'bg-rose-500 text-white' : 'bg-[#25D366] text-white'
          }`}>
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                isCancelled ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {isCancelled ? 'Cancellation Notice Dispatched' : 'Automated WhatsApp Dispatch'}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Active
              </span>
            </div>
            <h3 className="text-lg font-bold text-stone-900 font-serif mt-0.5">
              {isCancelled ? 'WhatsApp Cancellation Voucher' : 'Instant WhatsApp Concierge Confirmation'}
            </h3>
          </div>
        </div>

        <span className="text-xs font-mono text-stone-600 bg-white/80 border border-stone-200 px-3 py-1.5 rounded-xl shadow-xs">
          Sent to: <strong className="text-stone-900">{displayPhone}</strong>
        </span>
      </div>

      <p className="text-xs text-stone-600 mt-4 leading-relaxed">
        {isCancelled
          ? `An official reservation cancellation dossier with your zero-fee refund details has been formatted for WhatsApp dispatch to ${displayPhone}.`
          : `A complete luxury booking dossier including voucher link, resort coordinates, guest names, and VIP concierge contacts has been automated for ${displayPhone}.`}
      </p>

      {/* Buttons */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`px-5 py-2.5 rounded-full text-white text-xs font-bold inline-flex items-center gap-2 transition-all shadow-md cursor-pointer ${
            isCancelled
              ? 'bg-stone-900 hover:bg-stone-800 shadow-stone-900/20'
              : 'bg-[#25D366] hover:bg-[#20ba59] shadow-emerald-600/20'
          }`}
        >
          <Send className="w-3.5 h-3.5" />
          <span>Open in WhatsApp</span>
          <ExternalLink className="w-3 h-3 opacity-70" />
        </a>

        <button
          onClick={handleCopyLink}
          className="px-4 py-2.5 rounded-full bg-white hover:bg-stone-100 text-stone-700 text-xs font-semibold inline-flex items-center gap-1.5 border border-stone-200 transition-all cursor-pointer shadow-xs"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-emerald-700 font-bold">Link Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-stone-500" />
              <span>Copy Dispatch Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
export default WhatsAppDispatchCard;
