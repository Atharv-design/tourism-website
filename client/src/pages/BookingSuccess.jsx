import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@apollo/client';
import { GET_BOOKING } from '../apollo/queries';
import { CheckCircle2, Clock, Printer, ArrowRight, Compass, ShieldCheck, PhoneCall, Sparkles, AlertCircle } from 'lucide-react';
import { WhatsAppDispatchCard } from '../components/WhatsAppDispatchCard';
import { SafarLogo } from '../components/SafarLogo';

export const BookingSuccess = () => {
  const { id } = useParams();

  const { data, loading, error } = useQuery(GET_BOOKING, {
    variables: { id },
  });

  const booking = data?.booking;

  if (loading) {
    return (
      <div className="min-h-screen bg-warm-950 flex items-center justify-center text-amber-400 font-serif">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen pt-32 text-center text-stone-400 bg-warm-950 font-serif">
        <h2 className="text-2xl font-bold mb-4 text-stone-100">Booking Record Not Found</h2>
        <Link to="/my-bookings" className="text-amber-400 font-bold underline">View All Reservations</Link>
      </div>
    );
  }

  const isPending = booking.bookingStatus === 'Pending';
  const referenceNumber = booking.bookingReference || `TRV-${booking.id.slice(-8).toUpperCase()}`;

  return (
    <div className="min-h-screen pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 bg-warm-950 text-stone-100 font-serif">
      {/* Success Notification Banner */}
      <div className={`p-6 sm:p-8 rounded-3xl text-center mb-8 border backdrop-blur-xl shadow-xl ${
        isPending 
          ? 'bg-warm-900/90 border-amber-500/30 text-stone-100'
          : 'bg-gradient-to-b from-warm-900/95 to-warm-950/98 border-amber-500/30 text-stone-100'
      }`}>
        {isPending ? (
          <Clock className="w-12 h-12 text-amber-400 mx-auto mb-3" />
        ) : (
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
        )}
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-stone-100">
          {isPending ? 'VIP Booking Request Submitted!' : 'Reservation Confirmed!'}
        </h1>
        <p className="text-stone-300 text-sm mt-2 max-w-xl mx-auto leading-relaxed font-sans">
          Your reservation request has been officially logged under reference{' '}
          <strong className="font-mono text-amber-300 bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 rounded">{referenceNumber}</strong>.
          Our VIP concierge team will review room availability and contact you within 2 hours.
        </p>
      </div>

      {/* Automated WhatsApp Concierge Dispatch Status */}
      <WhatsAppDispatchCard booking={booking} type="booking" />

      {/* Official Luxury Tax Invoice & Confirmation Dossier (Engraved VIP Pass) */}
      <div
        id="printable-invoice"
        className="engraved-pass p-8 sm:p-12 rounded-3xl text-stone-100 font-sans"
      >
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-8 mb-8 border-b border-amber-500/20 gap-4">
          <div className="flex items-center gap-3">
            <SafarLogo variant="light" animated={false} showSubtitle={false} />
          </div>

          <div className="text-left sm:text-right">
            <span className="text-[10px] uppercase tracking-[0.2em] text-amber-400/90 block font-semibold">VIP Pass Reference</span>
            <span className="font-cinzel text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 bg-amber-500/10 px-3 py-1 rounded-lg border border-amber-500/35 inline-block mt-0.5 tracking-wider">
              {referenceNumber}
            </span>
            <span className="text-xs text-stone-400 block mt-1.5 font-sans">
              Date: {new Date(Number(booking.createdAt) || Date.now()).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Guest & Reservation Specifications */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8 text-sm font-sans">
          <div className="bg-warm-950/80 border border-amber-500/20 p-5 rounded-2xl">
            <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2.5 flex items-center gap-1.5 font-sans">
              <Sparkles className="w-3.5 h-3.5" /> Billed Guest Profile
            </h4>
            <p className="text-base font-bold text-stone-100 font-serif">{booking.guestName}</p>
            <p className="text-stone-300 text-xs mt-1">{booking.guestEmail}</p>
            <p className="text-stone-300 text-xs">{booking.guestPhone}</p>
            {booking.city && <p className="text-stone-400 text-xs mt-1">{booking.city}, {booking.country}</p>}
          </div>

          <div className="bg-warm-950/80 border border-amber-500/20 p-5 rounded-2xl">
            <h4 className="text-xs font-semibold text-amber-400 uppercase tracking-widest mb-2.5 flex items-center gap-1.5 font-sans">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Booking Specifications
            </h4>
            <p className="text-stone-300 text-xs mb-1">
              <b className="text-stone-100 font-semibold">Dates:</b> {booking.checkIn} to {booking.checkOut}
            </p>
            <p className="text-stone-300 text-xs mb-1">
              <b className="text-stone-100 font-semibold">Occupancy:</b> {booking.guests} Guests ({booking.rooms} {booking.rooms === 1 ? 'Room' : 'Rooms'})
            </p>
            <p className="text-stone-300 text-xs mb-1">
              <b className="text-stone-100 font-semibold">Suite Tier:</b> {booking.roomType}
            </p>
            <p className="text-stone-300 text-xs">
              <b className="text-stone-100 font-semibold">Payment Option:</b> {booking.paymentMethod}
            </p>
            {booking.transactionId && (
              <p className="text-stone-300 text-xs mt-1">
                <b className="text-stone-100 font-semibold">FamPay UTR:</b>{' '}
                <span className="font-mono text-emerald-300 font-bold bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-500/30">
                  {booking.transactionId}
                </span>
              </p>
            )}
          </div>
        </div>

        {/* Special Requests Banner if any */}
        {booking.specialRequests && (
          <div className="mb-8 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 text-xs text-stone-200 font-sans">
            <span className="font-bold text-amber-300 uppercase tracking-wider block mb-1">Special Concierge Requests:</span>
            <span>{booking.specialRequests}</span>
          </div>
        )}

        {/* Package & Service Table */}
        <div className="overflow-x-auto mb-8 font-sans">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-amber-500/20 text-stone-400 text-xs uppercase tracking-wider font-semibold">
                <th className="py-3 px-4">Item Description</th>
                <th className="py-3 px-4">Luxury Resort / Hotel</th>
                <th className="py-3 px-4 text-center">Rooms</th>
                <th className="py-3 px-4 text-right">Estimated Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-amber-500/10">
              <tr>
                <td className="py-4 px-4 font-bold text-stone-100 font-serif">
                  {booking.package?.packageName || 'VIP Luxury Escapes Package'}
                </td>
                <td className="py-4 px-4 text-stone-300">
                  {booking.package?.hotel || 'Curated 5-Star Hotel'}
                </td>
                <td className="py-4 px-4 text-center text-stone-300 font-medium">
                  {booking.rooms}
                </td>
                <td className="py-4 px-4 text-right font-bold text-amber-300 font-serif text-base">
                  ₹{booking.totalPrice?.toLocaleString()}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Status & Total Summary */}
        <div className="p-6 rounded-2xl bg-warm-950/80 border border-amber-500/20 flex flex-wrap items-center justify-between gap-4 font-sans">
          <div>
            <span className="text-xs text-stone-400 uppercase tracking-wider block mb-1">Reservation Status</span>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isPending 
                ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                : 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
            }`}>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              {isPending ? 'Pending Concierge Verification' : booking.bookingStatus}
            </span>
            <p className="text-[11px] text-stone-400 mt-1">Payment Status: {booking.paymentStatus || 'Pending Verification'}</p>
          </div>

          <div className="text-left sm:text-right">
            <span className="text-xs text-stone-400 uppercase tracking-wider block">Total Estimated Amount</span>
            <span className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif">
              ₹{booking.totalPrice?.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-amber-500/15 font-sans">
          <button
            onClick={() => window.print()}
            className="shimmer-sweep px-6 py-2.5 rounded-full bg-warm-900 hover:bg-warm-850 text-stone-200 text-sm font-semibold flex items-center gap-2 border border-amber-500/30 transition-all cursor-pointer shadow-md"
          >
            <Printer className="w-4 h-4 text-amber-400" /> Print / Save VIP Pass PDF
          </button>

          <Link
            to="/my-bookings"
            className="shimmer-sweep px-7 py-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 hover:from-amber-400 hover:to-yellow-300 text-stone-950 text-sm font-bold flex items-center gap-2 shadow-[0_6px_25px_rgba(245,158,11,0.35)] transition-all cursor-pointer"
          >
            Go to My Bookings <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};
