import React, { useState } from 'react';
import { MessageSquare, CheckCircle, ExternalLink, Copy, Check, Send } from 'lucide-react';
import { getDirectWhatsAppUrl } from '../utils/whatsappHelper';

export const WhatsAppDispatchCard = ({ booking, type = 'booking' }) => {
  const [copied, setCopied] = useState(false);

  if (!booking) return null;

  const phone = booking.guestPhone || '9876543210';
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const displayPhone = cleanPhone.length === 10 ? `+91 ${cleanPhone}` : `+${cleanPhone}`;
  const isCancelled = type === 'cancellation' || booking.bookingStatus === 'Cancelled';
  const whatsappUrl = booking.whatsappUrl?.startsWith('whatsapp://')
    ? booking.whatsappUrl
    : getDirectWhatsAppUrl(cleanPhone);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(whatsappUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className={`p-6 sm:p-7 rounded-3xl border transition-all mb-8 shadow-xl font-serif ${
      isCancelled
        ? 'bg-gradient-to-br from-warm-950 via-rose-950/30 to-warm-950 border-rose-500/30 text-stone-100'
        : 'bg-gradient-to-br from-warm-900/90 via-warm-950/95 to-warm-950 border-amber-500/25 text-stone-100'
    }`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-amber-500/15">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg ${
            isCancelled ? 'bg-rose-500 text-white' : 'bg-[#25D366] text-stone-950'
          }`}>
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 font-sans">
              <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                isCancelled ? 'bg-rose-950/60 text-rose-300 border border-rose-500/30' : 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
              }`}>
                {isCancelled ? 'Cancellation Notice Dispatched' : 'Automated WhatsApp Dispatch'}
              </span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Active
              </span>
            </div>
            <h3 className="text-lg font-bold text-stone-100 font-serif mt-0.5">
              {isCancelled ? 'WhatsApp Cancellation Voucher' : 'Instant WhatsApp Concierge Confirmation'}
            </h3>
          </div>
        </div>

        <span className="text-xs font-mono text-stone-300 bg-warm-950/80 border border-amber-500/25 px-3 py-1.5 rounded-xl shadow-xs">
          Sent to: <strong className="text-amber-300">{displayPhone}</strong>
        </span>
      </div>

      <p className="text-xs text-stone-300 mt-4 leading-relaxed font-sans">
        {isCancelled
          ? `An official reservation cancellation dossier with your zero-fee refund details has been formatted for WhatsApp dispatch to ${displayPhone}.`
          : `A complete luxury booking dossier including voucher link, resort coordinates, guest names, and VIP concierge contacts has been automated for ${displayPhone}.`}
      </p>

      {/* Automated Background Dispatch Status Badges */}
      <div className="mt-5 pt-4 border-t border-amber-500/15 flex flex-wrap items-center justify-between gap-3 font-sans">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/50 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            WhatsApp Dispatched to {displayPhone} & +91 9372392924
          </span>
          {booking.guestEmail && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/50 text-amber-300 text-xs font-semibold border border-amber-500/30">
              <Check className="w-3.5 h-3.5 text-amber-400" />
              Voucher Emailed to {booking.guestEmail}
            </span>
          )}
        </div>

        <span className="text-[11px] font-semibold text-stone-400">
          Auto-Delivered via Concierge Engine
        </span>
      </div>
    </div>
  );
};
export default WhatsAppDispatchCard;
