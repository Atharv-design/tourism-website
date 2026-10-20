import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { Link } from 'react-router-dom';
import { GET_MY_BOOKINGS } from '../apollo/queries';
import { CANCEL_BOOKING_MUTATION } from '../apollo/mutations';
import { useAuth } from '../context/AuthContext';
import { 
  CalendarCheck, Building, Calendar, FileText, ArrowRight, 
  ShieldCheck, Clock, MessageSquare, XCircle, AlertTriangle, 
  ExternalLink, CheckCircle2 
} from 'lucide-react';

export const MyBookings = () => {
  const { user } = useAuth();
  const [cancellingId, setCancellingId] = useState(null);
  const [confirmCancelModal, setConfirmCancelModal] = useState(null); // stores booking to cancel
  const [cancellationNotice, setCancellationNotice] = useState(null);

  const { data, loading, error, refetch } = useQuery(GET_MY_BOOKINGS, {
    fetchPolicy: 'network-only',
  });

  const [cancelBookingMutation] = useMutation(CANCEL_BOOKING_MUTATION, {
    onCompleted: (res) => {
      setCancellingId(null);
      setConfirmCancelModal(null);
      setCancellationNotice({
        id: res.cancelBooking.id,
        whatsappUrl: res.cancelBooking.whatsappUrl,
      });
      refetch();
    },
    onError: (err) => {
      setCancellingId(null);
      alert(`Failed to cancel booking: ${err.message}`);
    },
  });

  const handleConfirmCancel = async () => {
    if (!confirmCancelModal) return;
    setCancellingId(confirmCancelModal.id);
    await cancelBookingMutation({
      variables: { id: confirmCancelModal.id },
    });
  };

  const bookings = data?.myBookings || [];

  return (
    <div className="min-h-screen pt-28 pb-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 bg-warm-950 text-stone-100 font-serif">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-amber-500/15 gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold tracking-wider uppercase mb-2 font-sans">
            <CalendarCheck className="w-4 h-4 text-amber-400" />
            <span>VIP Customer Ledger</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-serif text-stone-100">
            My Bookings & Invoices
          </h1>
          <p className="text-stone-400 text-sm mt-1 font-sans">
            Welcome back, <span className="text-amber-300 font-semibold">{user?.name || 'Valued Traveler'}</span>. Here are your luxury booking records and concierge vouchers.
          </p>
        </div>

        <Link
          to="/destinations"
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 text-xs font-bold inline-flex items-center gap-1.5 self-start shadow-xl shadow-amber-500/20 cursor-pointer transition-all font-sans"
        >
          Explore Destinations <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Cancellation Success Toast Banner */}
      {cancellationNotice && (
        <div className="mb-6 p-5 rounded-2xl bg-gradient-to-r from-rose-950/40 via-amber-950/30 to-emerald-950/40 border border-amber-500/25 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
            <div>
              <h4 className="text-sm font-bold text-stone-100 font-serif">
                Reservation Cancelled Successfully
              </h4>
              <p className="text-xs text-stone-300">
                Automated cancellation notice and 100% free refund confirmation dispatched to WhatsApp.
              </p>
            </div>
          </div>
          {cancellationNotice.whatsappUrl && (
            <a
              href={cancellationNotice.whatsappUrl.replace('https://api.whatsapp.com/send?', 'whatsapp://send?')}
              onClick={(e) => {
                e.preventDefault();
                window.location.href = cancellationNotice.whatsappUrl.replace('https://api.whatsapp.com/send?', 'whatsapp://send?');
              }}
              className="px-4 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-stone-950 text-xs font-bold inline-flex items-center gap-1.5 shadow-md transition-all cursor-pointer self-start sm:self-center"
            >
              <MessageSquare className="w-3.5 h-3.5 text-stone-950" />
              <span>Open in WhatsApp App</span>
            </a>
          )}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center py-20 text-amber-400">
          <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : error ? (
        <div className="p-6 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-sm font-sans">
          Failed to load bookings: {error.message}
        </div>
      ) : bookings.length === 0 ? (
        <div className="p-16 rounded-3xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/25 text-center max-w-xl mx-auto shadow-2xl backdrop-blur-xl">
          <CalendarCheck className="w-16 h-16 text-amber-400/50 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-stone-100 mb-2 font-serif">No Reservations Found</h3>
          <p className="text-stone-400 text-sm mb-6 leading-relaxed font-sans">
            You haven't reserved any luxury packages yet. Experience handpicked global destinations with concierge care today.
          </p>
          <Link
            to="/destinations"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-400 hover:to-amber-600 text-stone-950 text-sm font-bold inline-flex items-center gap-2 shadow-xl shadow-amber-500/20 font-sans"
          >
            Browse 21 Global Destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const isPending = b.bookingStatus === 'Pending';
            const isConfirmed = b.bookingStatus === 'Confirmed';
            const isCancelled = b.bookingStatus === 'Cancelled';
            const refNumber = b.bookingReference || `TRV-${b.id.slice(-8).toUpperCase()}`;

            return (
              <div
                key={b.id}
                className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-warm-900/90 to-warm-950/95 border border-amber-500/20 hover:border-amber-400/50 transition-all shadow-xl backdrop-blur-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 font-sans">
                    <span className="font-mono text-xs font-bold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2 py-0.5 rounded">
                      Ref: {refNumber}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 ${
                        isPending
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : isConfirmed
                          ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30'
                          : 'bg-rose-950/60 text-rose-300 border border-rose-500/30'
                      }`}
                    >
                      {isPending ? (
                        <Clock className="w-3 h-3 text-amber-400" />
                      ) : isCancelled ? (
                        <XCircle className="w-3 h-3 text-rose-400" />
                      ) : (
                        <ShieldCheck className="w-3 h-3 text-emerald-400" />
                      )}
                      {b.bookingStatus}
                    </span>
                    <span className="text-xs text-stone-400">
                      Logged {new Date(Number(b.createdAt) || Date.now()).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-stone-100 font-serif">
                    {b.package?.packageName || 'Luxury Escapes Package'}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-300 font-sans">
                    <span className="flex items-center gap-1 font-medium">
                      <Building className="w-3.5 h-3.5 text-amber-400" /> {b.package?.hotel || 'Curated 5-Star Resort'}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-amber-400" /> {b.checkIn} to {b.checkOut}
                    </span>
                    <span>•</span>
                    <span>{b.guests} Guests ({b.rooms} {b.rooms === 1 ? 'Room' : 'Rooms'})</span>
                    {b.roomType && (
                      <>
                        <span>•</span>
                        <span className="text-amber-300 font-medium">{b.roomType}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-amber-500/15 font-sans">
                  <div className="text-left lg:text-right pr-2">
                    <span className="text-xs text-stone-400 block">Total Rate</span>
                    <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-yellow-200 font-serif">
                      ₹{b.totalPrice?.toLocaleString()}
                    </span>
                  </div>

                  {/* WhatsApp Direct App Launch Button */}
                  {b.whatsappUrl && (
                    <a
                      href={b.whatsappUrl.replace('https://api.whatsapp.com/send?', 'whatsapp://send?')}
                      onClick={(e) => {
                        e.preventDefault();
                        window.location.href = b.whatsappUrl.replace('https://api.whatsapp.com/send?', 'whatsapp://send?');
                      }}
                      title="Launch WhatsApp Application"
                      className="px-3.5 py-2 rounded-xl bg-emerald-950/60 hover:bg-[#25D366] text-emerald-300 hover:text-stone-950 border border-emerald-500/40 text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp App</span>
                    </a>
                  )}

                  {/* View Dossier Button */}
                  <Link
                    to={`/invoice/${b.id}`}
                    className="px-4 py-2 rounded-xl bg-warm-950 hover:bg-amber-500 hover:text-stone-950 text-stone-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-all cursor-pointer border border-amber-500/30"
                  >
                    <FileText className="w-3.5 h-3.5 text-amber-400" />
                    <span>Dossier</span>
                  </Link>

                  {/* Cancel Button (if active) */}
                  {!isCancelled && (
                    <button
                      onClick={() => setConfirmCancelModal(b)}
                      disabled={cancellingId === b.id}
                      className="px-3.5 py-2 rounded-xl bg-rose-950/50 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-semibold inline-flex items-center gap-1 transition-all cursor-pointer disabled:opacity-50"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>{cancellingId === b.id ? 'Cancelling...' : 'Cancel'}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Confirmation Modal for Cancellation */}
      {confirmCancelModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/85 backdrop-blur-md font-serif">
          <div className="bg-warm-950 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-amber-500/30 shadow-2xl animate-in fade-in zoom-in-95 duration-150 text-stone-100">
            <div className="w-12 h-12 rounded-2xl bg-rose-950/60 text-rose-400 border border-rose-500/30 flex items-center justify-center mb-4">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <h3 className="text-xl font-bold font-serif text-stone-100 mb-2">
              Cancel Reservation?
            </h3>
            <p className="text-xs text-stone-300 mb-4 leading-relaxed font-sans">
              Are you sure you want to cancel booking for{' '}
              <strong className="text-amber-300 font-serif">{confirmCancelModal.package?.packageName || 'Luxury Package'}</strong> (Ref: {confirmCancelModal.bookingReference})?
            </p>

            <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-xl text-[11px] text-amber-200 mb-6 flex items-start gap-2 font-sans">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>100% Free Cancellation applies. An automated WhatsApp cancellation notice with zero-fee refund will be triggered immediately.</span>
            </div>

            <div className="flex items-center justify-end gap-3 font-sans">
              <button
                onClick={() => setConfirmCancelModal(null)}
                className="px-5 py-2.5 rounded-full bg-warm-900 hover:bg-warm-850 text-stone-300 border border-amber-500/20 text-xs font-semibold transition-all cursor-pointer"
              >
                Keep Booking
              </button>
              <button
                onClick={handleConfirmCancel}
                disabled={cancellingId === confirmCancelModal.id}
                className="px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-all cursor-pointer shadow-md shadow-rose-600/20 disabled:opacity-50"
              >
                {cancellingId === confirmCancelModal.id ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default MyBookings;
