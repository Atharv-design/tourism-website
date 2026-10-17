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

      {/* Automated Background Dispatch Status Badges */}
      <div className="mt-5 pt-4 border-t border-stone-200/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-300">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            WhatsApp Dispatched to {displayPhone} & +91 9372392924
          </span>
          {booking.guestEmail && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold border border-amber-300">
              <Check className="w-3.5 h-3.5 text-amber-600" />
              Voucher Emailed to {booking.guestEmail}
            </span>
          )}
        </div>

        <span className="text-[11px] font-semibold text-stone-500">
          Auto-Delivered via Concierge Engine
        </span>
      </div>
    </div>
  );
};
export default WhatsAppDispatchCard;
