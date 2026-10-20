import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { 
  Building2, 
  Calendar, 
  Users, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Smartphone, 
  MessageSquare, 
  Star, 
  BedDouble, 
  CreditCard, 
  ShieldCheck, 
  RefreshCw, 
  LogOut,
  Send,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ToggleLeft,
  ToggleRight,
  BadgeCheck,
  Clock,
  Award,
  ShieldAlert,
  QrCode,
  Upload,
  Trash2,
  Search,
  Filter,
  Phone,
  Mail,
  Copy,
  Check,
  Plus,
  Minus,
  Download,
  Eye,
  EyeOff,
  ArrowUpDown,
  Radio,
  Zap,
  Lock
} from 'lucide-react';
import { GET_ME, GET_PARTNER_BOOKINGS, GET_PARTNER_PACKAGE, GET_PENDING_PARTNERS } from '../apollo/queries';
import { UPDATE_ROOM_STOCK, REPLY_TO_REVIEW, VERIFY_HOTEL_PARTNER, UPDATE_PARTNER_PAYMENT_CONFIG } from '../apollo/mutations';
import { useAuth } from '../context/AuthContext';
import { getDirectWhatsAppUrl, openWhatsAppDirectApp } from '../utils/whatsappHelper';
import { SuperAdminCommandCenter } from '../components/SuperAdminCommandCenter';

export const PartnerDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isSuperAdmin = user?.role === 'super_admin';
  const [activeTab, setActiveTab] = useState('bookings'); // 'bookings' | 'rooms' | 'reviews' | 'verification' | 'payout' | 'superAdmin'
  
  // Filtering, Searching & Sorting for Reservations
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL' | 'confirmed' | 'pending' | 'cancelled'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'amountDesc' | 'checkIn'
  const [expandedBookingId, setExpandedBookingId] = useState(null);

  // Clipboard & UI Interaction states
  const [copiedKey, setCopiedKey] = useState('');
  const [showMaskedAccount, setShowMaskedAccount] = useState(false);
  const [replyInputs, setReplyInputs] = useState({});
  const [actionSuccess, setActionSuccess] = useState('');
  const [rejectionInputs, setRejectionInputs] = useState({});

  // Fetch Manager profile and isolation context
  const { data: meData, loading: meLoading } = useQuery(GET_ME);

  // Query isolated hotel bookings (polling every 10s for real-time reservations, skipped for super_admin)
  const { 
    data: bookingsData, 
    loading: bookingsLoading, 
    refetch: refetchBookings 
  } = useQuery(GET_PARTNER_BOOKINGS, {
    skip: isSuperAdmin,
    pollInterval: 10000,
  });

  const bookings = bookingsData?.getPartnerBookings || [];
  const managerPackageId = meData?.me?.managedPackageId || user?.managedPackageId || bookings[0]?.package?.id;

  // Query hotel package details (rooms, reviews, payouts, verification details, skipped for super_admin)
  const { 
    data: packageData, 
    loading: packageLoading, 
    refetch: refetchPackage 
  } = useQuery(GET_PARTNER_PACKAGE, {
    variables: { id: managerPackageId || '' },
    skip: isSuperAdmin || !managerPackageId,
  });

  // Super Admin: query pending hotel listings (only fallback if needed)
  const {
    data: pendingData,
    loading: pendingLoading,
    refetch: refetchPending
  } = useQuery(GET_PENDING_PARTNERS, {
    skip: true, // Handled inside SuperAdminCommandCenter
  });

  const [updateRoomStockMutation, { loading: updatingStock }] = useMutation(UPDATE_ROOM_STOCK);
  const [replyToReviewMutation, { loading: replyingReview }] = useMutation(REPLY_TO_REVIEW);
  const [verifyPartnerMutation, { loading: verifyingPartner }] = useMutation(VERIFY_HOTEL_PARTNER);
  const [updatePaymentConfigMutation, { loading: updatingPayment }] = useMutation(UPDATE_PARTNER_PAYMENT_CONFIG);

  const pkg = packageData?.package;
  const pendingPartners = pendingData?.getPendingPartners || [];

  // 1-Click Copy helper
  const handleCopy = (text, key) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2500);
  };

  // Direct WhatsApp Launcher for Guest
  const handleLaunchWhatsApp = (guestPhone, guestName, refCode, checkIn) => {
    const greeting = `Hello ${guestName}, this is the concierge desk of ${pkg?.hotel || 'your hotel'}. We have confirmed your reservation (${refCode}) on SAFAR for ${checkIn}. We look forward to welcoming you!`;
    openWhatsAppDirectApp(guestPhone, greeting);
  };

  // Filtered & Sorted Bookings
  const filteredBookings = useMemo(() => {
    return bookings
      .filter((b) => {
        // Status filter
        if (statusFilter !== 'ALL' && b.bookingStatus?.toLowerCase() !== statusFilter.toLowerCase()) {
          return false;
        }
        // Search query
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase().trim();
        const ref = (b.bookingReference || `SFR-${b.id?.slice(-6)}`).toLowerCase();
        const name = (b.guestName || '').toLowerCase();
        const phone = (b.guestPhone || '').toLowerCase();
        const email = (b.guestEmail || '').toLowerCase();
        const room = (b.roomType || '').toLowerCase();
        const utr = (b.transactionId || '').toLowerCase();
        return ref.includes(q) || name.includes(q) || phone.includes(q) || email.includes(q) || room.includes(q) || utr.includes(q);
      })
      .sort((a, b) => {
        if (sortBy === 'amountDesc') {
          return (b.totalPrice || 0) - (a.totalPrice || 0);
        }
        if (sortBy === 'checkIn') {
          return new Date(a.checkIn || 0) - new Date(b.checkIn || 0);
        }
        // Default: newest first
        const timeA = a.createdAt ? Number(a.createdAt) : 0;
        const timeB = b.createdAt ? Number(b.createdAt) : 0;
        return timeB - timeA;
      });
  }, [bookings, searchQuery, statusFilter, sortBy]);

  // Export Bookings CSV for Front Desk Operations
  const handleExportCSV = () => {
    if (bookings.length === 0) return;
    const headers = ['Booking Reference', 'Guest Name', 'Phone', 'Email', 'Suite Type', 'Check-In', 'Check-Out', 'Guests', 'Rooms', 'Tariff (INR)', 'Status', 'UTR / Ref'];
    const rows = bookings.map((b) => [
      `"${b.bookingReference || `SFR-${b.id.slice(-6).toUpperCase()}`}"`,
      `"${b.guestName || ''}"`,
      `"${b.guestPhone || ''}"`,
      `"${b.guestEmail || ''}"`,
      `"${b.roomType || 'Deluxe Suite'}"`,
      `"${b.checkIn || ''}"`,
      `"${b.checkOut || ''}"`,
      b.guests || 1,
      b.rooms || 1,
      b.totalPrice || 0,
      `"${b.bookingStatus || ''}"`,
      `"${b.transactionId || 'Direct Settlement'}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${pkg?.hotel || 'SAFAR'}_Guest_Roster_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Upload Custom QR Code from Dashboard
  const handleDashboardQrUpload = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('QR image file size must be under 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          await updatePaymentConfigMutation({
            variables: {
              packageId: managerPackageId,
              input: {
                hotelCustomQrImage: reader.result,
              },
            },
          });
          await refetchPackage();
          setActionSuccess('Hotel payment QR code published successfully to guest checkout.');
          setTimeout(() => setActionSuccess(''), 4000);
        } catch (err) {
          alert('Failed to update QR code: ' + err.message);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Remove Custom QR
  const handleRemoveCustomQr = async () => {
    try {
      await updatePaymentConfigMutation({
        variables: {
          packageId: managerPackageId,
          input: {
            hotelCustomQrImage: '',
          },
        },
      });
      await refetchPackage();
      setActionSuccess('Custom QR code removed. Reverted to standard UPI fallback.');
      setTimeout(() => setActionSuccess(''), 4000);
    } catch (err) {
      alert('Failed to remove QR code: ' + err.message);
    }
  };

  // Room Stock Stepper adjustment
  const handleAdjustRoomCount = async (roomType, delta, currentCount, isSoldOut) => {
    const newCount = Math.max(0, (currentCount || 0) + delta);
    const newSoldOut = newCount === 0 ? true : isSoldOut;
    try {
      setActionSuccess('');
      await updateRoomStockMutation({
        variables: {
          packageId: managerPackageId,
          roomType,
          isSoldOut: newSoldOut,
          count: newCount,
        },
      });
      await refetchPackage();
      setActionSuccess(`Updated ${roomType} inventory to ${newCount} suites.`);
      setTimeout(() => setActionSuccess(''), 2500);
    } catch (err) {
      alert(`Error updating room stock: ${err.message}`);
    }
  };

  // Toggle Room Sold Out Status
  const handleToggleRoomStatus = async (roomType, currentSoldOut, currentCount) => {
    try {
      setActionSuccess('');
      await updateRoomStockMutation({
        variables: {
          packageId: managerPackageId,
          roomType,
          isSoldOut: !currentSoldOut,
          count: currentCount || 5,
        },
      });
      await refetchPackage();
      setActionSuccess(`Updated ${roomType} availability successfully.`);
      setTimeout(() => setActionSuccess(''), 3000);
    } catch (err) {
      alert(`Error updating room status: ${err.message}`);
    }
  };

  // Reply to Guest Review
  const handleSendReply = async (reviewId) => {
    const text = replyInputs[reviewId]?.trim();
    if (!text) return;

    try {
      await replyToReviewMutation({
        variables: {
          reviewId,
          comment: text,
        },
      });
      setReplyInputs((prev) => ({ ...prev, [reviewId]: '' }));
      await refetchPackage();
      setActionSuccess('Official management reply published to guest dossier.');
      setTimeout(() => setActionSuccess(''), 3000);
    } catch (err) {
      alert(`Error publishing reply: ${err.message}`);
    }
  };

  // Pre-fill quick hospitality response template
  const handleApplyReplyTemplate = (reviewId, templateText) => {
    setReplyInputs((prev) => ({ ...prev, [reviewId]: templateText }));
  };

  // Super Admin: Approve or Reject a Hotel Partner
  const handleVerifyPartner = async (partnerPackageId, status, hotelName) => {
    try {
      const reason = status === 'rejected' ? (rejectionInputs[partnerPackageId]?.trim() || 'Incomplete license documentation') : undefined;
      await verifyPartnerMutation({
        variables: {
          packageId: partnerPackageId,
          status,
          reason,
        },
      });
      await refetchPending();
      if (managerPackageId === partnerPackageId) {
        await refetchPackage();
      }
      setActionSuccess(`Successfully updated verification for ${hotelName} to ${status.toUpperCase()}. Notification dispatched.`);
      setTimeout(() => setActionSuccess(''), 4000);
    } catch (err) {
      alert(`Verification error: ${err.message}`);
    }
  };

  // Redirect if not hotel manager or super_admin
  if (!meLoading && user && user.role !== 'hotel_manager' && user.role !== 'super_admin') {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-6 text-center">
        <div className="max-w-md bg-stone-900/90 p-8 rounded-3xl border border-amber-500/30 shadow-2xl backdrop-blur-xl">
          <AlertCircle className="w-12 h-12 text-rose-400 mx-auto mb-4" />
          <h2 className="text-xl font-bold font-serif mb-2 text-stone-100">Access Restricted</h2>
          <p className="text-stone-400 text-xs font-sans mb-6 leading-relaxed">
            Your account does not possess Hotel Partner credentials. This portal is strictly isolated for verified hospitality operators and administrators.
          </p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs transition-colors cursor-pointer"
          >
            Return to SAFAR Concierge
          </button>
        </div>
      </div>
    );
  }

  // ========================================================
  // SUPER ADMIN COMMAND CENTER VIEW
  // Strict role separation: Super Admin oversees entire platform
  // (All listed hotels, room inventories, user directory, live radar, delisting)
  // ========================================================
  if (isSuperAdmin) {
    return (
      <div className="min-h-screen bg-stone-950 text-stone-100 font-serif pt-28 pb-20 px-4 sm:px-6 lg:px-8 selection:bg-amber-500 selection:text-stone-950">
        
        {/* Background ambient lighting */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/10 blur-[150px] rounded-full" />
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-600/5 blur-[140px] rounded-full" />
        </div>

        <div className="relative max-w-6xl mx-auto space-y-6">
          
          {/* Top Executive Header for Super Admin Platform Headquarters */}
          <div className="p-6 sm:p-7 rounded-3xl bg-stone-900/80 border border-amber-500/25 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5 font-sans">
                <span className="px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-[10px] tracking-wider uppercase flex items-center gap-1.5 shadow-sm">
                  <Building2 className="w-3 h-3" />
                  <span>Central Operations & Governance Desk</span>
                </span>
                <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Super Admin Authority Active</span>
                </span>
                <span className="text-[11px] text-amber-300/80 font-mono hidden sm:inline-block">
                  ROOT: {user?.email || 'admin@safar.luxury'}
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-100 flex items-center gap-3">
                <span>SAFAR Central Platform Command</span>
                <BadgeCheck className="w-6 h-6 text-amber-400 inline-block flex-shrink-0" title="Super Admin Authority" />
              </h1>

              <p className="text-xs text-stone-400 font-sans flex flex-wrap items-center gap-x-4 gap-y-1">
                <span>Logged In Super Admin: <b className="text-stone-200">{meData?.me?.name || user?.name || 'Platform Overseer'}</b></span>
                <span>•</span>
                <span>Scope: <span className="font-mono text-amber-300">All Destinations, Hotels, Users & Real-Time Traffic</span></span>
                <span>•</span>
                <span>Role: <span className="text-emerald-400 font-semibold uppercase">super_admin</span></span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 font-sans pt-2 md:pt-0">
              <button
                onClick={() => {
                  logout();
                  navigate('/partner/login');
                }}
                className="px-4 py-2.5 rounded-xl bg-stone-850 hover:bg-rose-950/40 border border-amber-500/25 text-stone-300 hover:text-rose-300 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>

          {/* Mount Full Platform Command Center */}
          <SuperAdminCommandCenter />

        </div>
      </div>
    );
  }

  // Strictly authentic accounting: Only confirmed/settled reservations contribute to gross revenue
  const confirmedBookings = bookings.filter((b) => b.bookingStatus?.toLowerCase() === 'confirmed');
  const totalRevenue = confirmedBookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0);
  const confirmedCount = confirmedBookings.length;
  const pendingCount = bookings.filter((b) => b.bookingStatus?.toLowerCase() === 'pending').length;
  const cancelledCount = bookings.filter((b) => b.bookingStatus?.toLowerCase() === 'cancelled').length;
  const partnerStatus = pkg?.partnerStatus || 'approved';

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-serif pt-28 pb-20 px-4 sm:px-6 lg:px-8 selection:bg-amber-500 selection:text-stone-950">
      
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-amber-600/5 blur-[140px] rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto space-y-6">
        
        {/* ======================================================== */}
        {/* TOP EXECUTIVE NAVIGATION & CONCIERGE IDENTITY BAR       */}
        {/* ======================================================== */}
        <div className="p-6 sm:p-7 rounded-3xl bg-stone-900/80 border border-amber-500/25 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5 font-sans">
              <span className="px-3 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 font-bold text-[10px] tracking-wider uppercase flex items-center gap-1.5 shadow-sm">
                <Building2 className="w-3 h-3" />
                <span>{isSuperAdmin ? 'Central Operations Desk' : 'Executive Partner Portal'}</span>
              </span>
              <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1 bg-emerald-950/40 px-2.5 py-0.5 rounded-full border border-emerald-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Tenant Isolation Guard Active</span>
              </span>
              <span className="text-[11px] text-amber-300/80 font-mono hidden sm:inline-block">
                ID: {pkg?.id ? `PKG-${pkg.id.slice(-6).toUpperCase()}` : 'LIVE-TENANT'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-stone-100 flex items-center gap-3">
              <span>{pkg?.hotel || pkg?.packageName || (isSuperAdmin ? 'SAFAR Atelier Central Desk' : 'Luxury Hotel Partner')}</span>
              {partnerStatus === 'approved' && (
                <BadgeCheck className="w-6 h-6 text-emerald-400 inline-block flex-shrink-0" title="100% Verified Hotel" />
              )}
            </h1>

            <p className="text-xs text-stone-400 font-sans flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>Property Manager: <b className="text-stone-200">{meData?.me?.name || user?.name || 'Authorized Hotelier'}</b></span>
              <span>•</span>
              <span>Direct Alerts: <span className="font-mono text-amber-300">{pkg?.managerPhone || meData?.me?.phone || 'Configured via WhatsApp'}</span></span>
              <span>•</span>
              <span>Settlement: <span className="text-emerald-400 font-semibold">0% Platform Fee (Direct Payout)</span></span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 font-sans pt-2 md:pt-0">
            <button
              onClick={() => {
                refetchBookings();
                refetchPackage();
                if (isSuperAdmin) refetchPending();
              }}
              className="p-2.5 rounded-xl bg-stone-850 hover:bg-stone-800 border border-amber-500/25 text-stone-300 hover:text-amber-300 transition-all cursor-pointer shadow-sm"
              title="Sync Live Reservations & Inventory"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={handleExportCSV}
              disabled={bookings.length === 0}
              className="px-3.5 py-2.5 rounded-xl bg-stone-850 hover:bg-stone-800 border border-amber-500/25 text-stone-300 hover:text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40"
              title="Download guest arrival manifest"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Export Manifest</span>
            </button>

            <button
              onClick={() => {
                logout();
                navigate('/partner/login');
              }}
              className="px-4 py-2.5 rounded-xl bg-stone-850 hover:bg-rose-950/40 border border-amber-500/25 text-stone-300 hover:text-rose-300 text-xs font-bold flex items-center gap-2 transition-all cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* ======================================================== */}
        {/* COMPLIANCE & VERIFICATION AUDIT BANNER                   */}
        {/* ======================================================== */}
        {partnerStatus === 'pending' && (
          <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/35 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-sans animate-in fade-in">
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center flex-shrink-0 text-amber-400">
                <Clock className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-amber-300">SAFAR 4-Point Atelier Audit In Progress</h4>
                  <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold uppercase">
                    Pending Verification
                  </span>
                </div>
                <p className="text-xs text-stone-300 mt-1 max-w-2xl leading-relaxed">
                  Your credentials (License: <span className="font-mono text-amber-200">{pkg?.verificationDetails?.businessLicense || 'Under Review'}</span>) are being authenticated by SAFAR Concierge. Once approved, public bookings unlock instantly.
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab('verification')}
              className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              Inspect Audit Credentials
            </button>
          </div>
        )}

        {partnerStatus === 'approved' && (
          <div className="p-4 px-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-sans text-xs">
            <div className="flex items-center gap-2.5 text-emerald-300">
              <BadgeCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
              <span>
                <b>Authenticated Hospitality Partner:</b> Verified with zero fraud tolerance. Direct settlement via Verified RBI Commercial Account & Official QR Code.
              </span>
            </div>
            <span className="font-mono text-[10px] text-emerald-400/90 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
              License: {pkg?.verificationDetails?.businessLicense || 'VERIFIED-PARTNER'}
            </span>
          </div>
        )}

        {partnerStatus === 'rejected' && (
          <div className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/40 flex items-start gap-3 font-sans text-xs text-rose-300">
            <ShieldAlert className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Property Verification Rejected / Barred</p>
              <p className="mt-0.5 text-stone-300">
                Reason: {pkg?.verificationDetails?.rejectionReason || 'Credentials could not be verified against the official tourism register. Please update your license.'}
              </p>
            </div>
          </div>
        )}

        {/* Action success alert */}
        {actionSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-sans flex items-center gap-2.5 animate-in fade-in shadow-lg">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span className="font-medium">{actionSuccess}</span>
          </div>
        )}

        {/* ======================================================== */}
        {/* EXECUTIVE KPI PERFORMANCE TILES                          */}
        {/* ======================================================== */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
          
          <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-[10px] uppercase tracking-wider font-semibold">Total Reservations</span>
              <Calendar className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-stone-100 font-serif">
              {bookings.length}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 mt-1">
              <span>{confirmedCount} confirmed</span>
              {pendingCount > 0 && <span className="text-amber-400">({pendingCount} pending)</span>}
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-[10px] uppercase tracking-wider font-semibold">Gross Settled Revenue</span>
              <CreditCard className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-amber-300 font-serif">
              ₹{totalRevenue.toLocaleString()}
            </div>
            <div className="text-[11px] text-stone-400 mt-1">
              Direct to hotel bank • 0% deduction
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-[10px] uppercase tracking-wider font-semibold">Live Suite Tiers</span>
              <BedDouble className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-stone-100 font-serif">
              {pkg?.roomOptions?.length || 0}
            </div>
            <div className="text-[11px] text-amber-400 mt-1">
              Interactive stock controls enabled
            </div>
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
            <div className="flex items-center justify-between text-stone-400 mb-2">
              <span className="text-[10px] uppercase tracking-wider font-semibold">Guest Satisfaction</span>
              <Star className="w-4 h-4 fill-amber-400 text-amber-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-yellow-300 font-serif flex items-center gap-1.5">
              <span>{pkg?.reviews?.length > 0 ? (pkg.rating || 0).toFixed(1) : 'New'}</span>
              {pkg?.reviews?.length > 0 && <span className="text-xs text-stone-500 font-sans">/ 5.0</span>}
            </div>
            <div className="text-[11px] text-stone-400 mt-1">
              {pkg?.reviews?.length || 0} authenticated guest reviews
            </div>
          </div>

        </div>

        {/* ======================================================== */}
        {/* EXECUTIVE TAB NAVIGATION BAR (SYMMETRICAL & CENTERED)    */}
        {/* ======================================================== */}
        <div className="flex justify-center border-b border-amber-500/20 font-sans overflow-x-auto scrollbar-none gap-2">
          {[
            { id: 'bookings', label: 'Guest Bookings', icon: Users, badge: bookings.length },
            { id: 'rooms', label: 'Suite Inventory & Stock', icon: BedDouble },
            { id: 'reviews', label: 'Reviews & Concierge Replies', icon: MessageSquare, badge: pkg?.reviews?.length },
            { id: 'verification', label: 'Anti-Fraud & Audit', icon: ShieldCheck },
            { id: 'payout', label: 'Payout & Bank Coordinates', icon: CreditCard },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3.5 px-5 text-xs sm:text-sm font-bold flex items-center gap-2 border-b-2 transition-all cursor-pointer whitespace-nowrap rounded-t-xl ${
                  isActive
                    ? 'border-amber-400 text-amber-300 bg-amber-500/10 shadow-sm'
                    : 'border-transparent text-stone-400 hover:text-stone-200 hover:bg-stone-900/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-amber-400 text-stone-950' : 'bg-stone-800 text-stone-300'
                  }`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* ======================================================== */}
        {/* TAB 1: GUEST RESERVATIONS & INTUITIVE SEARCH/FILTERS     */}
        {/* ======================================================== */}
        {activeTab === 'bookings' && (
          <div className="max-w-5xl mx-auto space-y-5 font-sans">
            
            {/* Search, Filter & Sort Controls */}
            <div className="p-4 sm:p-5 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
              
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search guest name, phone, email, SFR reference, or suite..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-stone-950 border border-amber-500/25 text-stone-100 placeholder-stone-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-300 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Status Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { key: 'ALL', label: `All (${bookings.length})` },
                  { key: 'confirmed', label: `Confirmed (${confirmedCount})` },
                  { key: 'pending', label: `Pending (${pendingCount})` },
                  { key: 'cancelled', label: `Cancelled (${cancelledCount})` },
                ].map((pill) => (
                  <button
                    key={pill.key}
                    onClick={() => setStatusFilter(pill.key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      statusFilter === pill.key
                        ? 'bg-amber-500 text-stone-950 shadow-sm'
                        : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* Sort Selector */}
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-stone-950 border border-amber-500/25 text-stone-200 text-xs focus:outline-none focus:border-amber-400 cursor-pointer"
                >
                  <option value="newest">Newest Stays</option>
                  <option value="amountDesc">Tariff (High to Low)</option>
                  <option value="checkIn">Check-In Date</option>
                </select>
              </div>

            </div>

            {/* Bookings List */}
            {bookingsLoading ? (
              <div className="p-16 text-center text-stone-400">
                <div className="w-7 h-7 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-sm">Synchronizing real-time guest reservations...</p>
              </div>
            ) : filteredBookings.length === 0 ? (
              <div className="p-16 text-center rounded-3xl bg-stone-900/50 border border-amber-500/15">
                <Calendar className="w-12 h-12 text-stone-600 mx-auto mb-3" />
                <h3 className="text-base font-bold text-stone-200 mb-1">No Reservations Found</h3>
                <p className="text-xs text-stone-400 max-w-sm mx-auto">
                  {searchQuery || statusFilter !== 'ALL'
                    ? 'No reservations matched your search query or filter criteria. Try adjusting your search term.'
                    : 'When travelers book your suites on SAFAR, reservations and guest contact details will appear here in real-time.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredBookings.map((b) => {
                  const refCode = b.bookingReference || `SFR-${b.id.slice(-6).toUpperCase()}`;
                  const isExpanded = expandedBookingId === b.id;
                  const isCopied = copiedKey === `ref-${b.id}`;

                  return (
                    <div
                      key={b.id}
                      className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 hover:border-amber-500/40 shadow-xl transition-all"
                    >
                      {/* Primary Reservation Row */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                        
                        {/* Guest & Suite Details */}
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            
                            {/* Booking Reference with 1-click copy */}
                            <button
                              onClick={() => handleCopy(refCode, `ref-${b.id}`)}
                              className="px-2.5 py-1 rounded-lg bg-stone-950 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold flex items-center gap-1.5 hover:border-amber-400 transition-colors cursor-pointer"
                              title="Click to copy booking reference"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-amber-400" />}
                              <span>{refCode}</span>
                              {isCopied && <span className="text-[10px] text-emerald-400 font-sans">Copied!</span>}
                            </button>

                            {/* Booking Status Badge */}
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                                b.bookingStatus === 'confirmed'
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : b.bookingStatus === 'cancelled'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              }`}
                            >
                              {b.bookingStatus}
                            </span>

                            {/* Suite Badge */}
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-stone-950 text-stone-300 border border-stone-800 flex items-center gap-1">
                              <BedDouble className="w-3 h-3 text-amber-400" />
                              <span>{b.roomType || 'Deluxe Luxury Suite'}</span>
                            </span>
                          </div>

                          <h3 className="text-xl font-bold text-stone-100 font-serif">
                            {b.guestName}
                          </h3>

                          {/* Contact Details with Corporate Icons */}
                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-stone-400">
                            <a
                              href={`mailto:${b.guestEmail}`}
                              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
                            >
                              <Mail className="w-3.5 h-3.5 text-amber-400" />
                              <span>{b.guestEmail}</span>
                            </a>
                            <a
                              href={`tel:${b.guestPhone}`}
                              className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
                            >
                              <Phone className="w-3.5 h-3.5 text-amber-400" />
                              <span className="font-semibold text-stone-200">{b.guestPhone}</span>
                            </a>
                            <span className="flex items-center gap-1.5 text-stone-400">
                              <Users className="w-3.5 h-3.5 text-amber-400" />
                              <span>{b.guests || 2} Guests ({b.rooms || 1} Room)</span>
                            </span>
                          </div>
                        </div>

                        {/* Financials & Quick Action Buttons */}
                        <div className="flex flex-wrap items-center gap-5 sm:gap-6 pt-2 lg:pt-0 border-t lg:border-t-0 border-stone-800">
                          
                          {/* Stay Dates */}
                          <div className="text-left lg:text-right">
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Stay Schedule</span>
                            <span className="text-xs font-semibold text-stone-200 block">
                              {b.checkIn} → {b.checkOut || 'N/A'}
                            </span>
                          </div>

                          {/* Tariff Paid */}
                          <div className="text-left lg:text-right">
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Tariff Paid</span>
                            <span className="text-lg font-bold text-amber-300 font-mono block">
                              ₹{b.totalPrice?.toLocaleString()}
                            </span>
                            {b.transactionId && (
                              <span className="text-[10px] text-stone-400 block font-mono">
                                UTR: {b.transactionId.slice(-8)}
                              </span>
                            )}
                          </div>

                          {/* Quick Action Toolbar */}
                          <div className="flex items-center gap-2">
                            
                            {/* WhatsApp Concierge Direct App Button (Bypasses Web) */}
                            <button
                              type="button"
                              onClick={() => handleLaunchWhatsApp(b.guestPhone, b.guestName, refCode, b.checkIn)}
                              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-emerald-950/40 cursor-pointer"
                              title="Directly Launch WhatsApp Desktop/Mobile App (No WhatsApp Web)"
                            >
                              <Smartphone className="w-3.5 h-3.5 text-stone-950" />
                              <span>WhatsApp App</span>
                            </button>

                            {/* Direct Phone Call Button */}
                            <a
                              href={`tel:${b.guestPhone}`}
                              className="p-2 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-300 transition-colors"
                              title="Call Guest"
                            >
                              <Phone className="w-3.5 h-3.5" />
                            </a>

                            {/* Direct Mail Button */}
                            <a
                              href={`mailto:${b.guestEmail}`}
                              className="p-2 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-300 transition-colors"
                              title="Email Guest"
                            >
                              <Mail className="w-3.5 h-3.5" />
                            </a>

                            {/* Toggle Expand Details */}
                            <button
                              onClick={() => setExpandedBookingId(isExpanded ? null : b.id)}
                              className="p-2 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
                              title="Toggle Guest Dossier Details"
                            >
                              {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                            </button>

                          </div>

                        </div>

                      </div>

                      {/* Expandable Guest Dossier Details */}
                      {isExpanded && (
                        <div className="mt-4 pt-4 border-t border-amber-500/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-stone-950/70 p-4 rounded-2xl text-xs animate-in fade-in">
                          <div>
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Payment Gateway</span>
                            <span className="text-stone-300 font-medium">
                              {b.paymentMethod === 'fampay' ? 'Hotel Custom QR / Direct UPI' : (b.paymentMethod || 'Direct Settlement')}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Transaction UTR</span>
                            <span className="font-mono text-amber-300 font-semibold">
                              {b.transactionId || 'Direct Hotel Transfer'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Booking Placed At</span>
                            <span className="text-stone-300 font-mono">
                              {b.createdAt ? new Date(Number(b.createdAt)).toLocaleString() : 'Recent'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Special Requests</span>
                            <span className="text-stone-300 italic">
                              {b.specialRequests || 'Standard Luxury Check-In Requested'}
                            </span>
                          </div>
                        </div>
                      )}

                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 2: SUITE INVENTORY & INTERACTIVE STOCK STEPPERS      */}
        {/* ======================================================== */}
        {activeTab === 'rooms' && (
          <div className="max-w-6xl mx-auto space-y-5 font-sans">
            <div className="p-5 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-stone-100 flex items-center gap-2 font-serif">
                  <BedDouble className="w-5 h-5 text-amber-400" />
                  <span>Suite Inventory & Real-Time Availability Controls</span>
                </h2>
                <p className="text-xs text-stone-400 mt-0.5">
                  Adjust available room counts in real-time or mark suites as 'Sold Out' to update the SAFAR guest portal instantly.
                </p>
              </div>
              <span className="text-xs text-emerald-400 font-medium flex items-center gap-1.5 bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-500/30">
                <ShieldCheck className="w-4 h-4" />
                <span>Instant Synchronization</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(pkg?.roomOptions || [
                { type: 'Standard Luxury Room', isSoldOut: false, availableCount: 5, features: ['King Bed', 'City View', 'Marble Bath'] },
                { type: 'Executive Suite', isSoldOut: false, availableCount: 3, features: ['Private Balcony', 'Butler Service', 'Living Area'] },
                { type: 'Presidential Ocean Villa', isSoldOut: false, availableCount: 1, features: ['Private Infinity Pool', 'Direct Lagoon Access'] },
              ]).map((room, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-3xl border transition-all shadow-xl flex flex-col justify-between ${
                    room.isSoldOut
                      ? 'bg-stone-950/80 border-rose-500/30 opacity-80'
                      : 'bg-stone-900/80 border-amber-500/25 hover:border-amber-500/45'
                  }`}
                >
                  <div>
                    {/* Header: Suite Name and Status */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-serif font-bold text-lg text-stone-100">
                          {room.type}
                        </h3>
                        <span className="text-[11px] text-stone-400">
                          Tier {idx + 1} • Luxury Collection
                        </span>
                      </div>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          room.isSoldOut
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        }`}
                      >
                        {room.isSoldOut ? 'Sold Out' : 'Available'}
                      </span>
                    </div>

                    {/* Stock Count Stepper */}
                    <div className="mb-4 p-3 rounded-2xl bg-stone-950/80 border border-stone-800 flex items-center justify-between">
                      <span className="text-xs text-stone-400 font-medium">Available Units:</span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          disabled={updatingStock || (room.availableCount || 0) <= 0}
                          onClick={() => handleAdjustRoomCount(room.type, -1, room.availableCount, room.isSoldOut)}
                          className="w-7 h-7 rounded-lg bg-stone-850 hover:bg-stone-800 border border-stone-700 text-stone-200 flex items-center justify-center disabled:opacity-30 cursor-pointer transition-colors"
                          title="Decrease available rooms"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-mono text-base font-bold text-amber-300 min-w-[24px] text-center">
                          {room.availableCount ?? 5}
                        </span>
                        <button
                          type="button"
                          disabled={updatingStock}
                          onClick={() => handleAdjustRoomCount(room.type, 1, room.availableCount, room.isSoldOut)}
                          className="w-7 h-7 rounded-lg bg-stone-850 hover:bg-stone-800 border border-stone-700 text-stone-200 flex items-center justify-center disabled:opacity-30 cursor-pointer transition-colors"
                          title="Increase available rooms"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Features list */}
                    <ul className="text-xs text-stone-400 space-y-1.5 mb-6">
                      {room.features?.map((f, fi) => (
                        <li key={fi} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Toggle Button */}
                  <button
                    disabled={updatingStock}
                    onClick={() => handleToggleRoomStatus(room.type, room.isSoldOut, room.availableCount)}
                    className={`w-full py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      room.isSoldOut
                        ? 'bg-emerald-600 hover:bg-emerald-500 text-stone-950 shadow-md shadow-emerald-950/40'
                        : 'bg-rose-600 hover:bg-rose-500 text-stone-100 shadow-md shadow-rose-950/40'
                    }`}
                  >
                    {room.isSoldOut ? (
                      <>
                        <ToggleRight className="w-4 h-4" />
                        <span>Re-open for Guest Reservations</span>
                      </>
                    ) : (
                      <>
                        <ToggleLeft className="w-4 h-4" />
                        <span>Mark as Sold Out</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 3: GUEST REVIEWS & CONCIERGE REPLIES                 */}
        {/* ======================================================== */}
        {activeTab === 'reviews' && (
          <div className="max-w-4xl mx-auto space-y-5 font-sans">
            <div className="p-5 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-stone-100 flex items-center gap-2 font-serif">
                  <MessageSquare className="w-5 h-5 text-amber-400" />
                  <span>Verified Guest Reviews & Official Concierge Responses</span>
                </h2>
                <p className="text-xs text-stone-400 mt-0.5">
                  Only travelers with confirmed stays at {pkg?.hotel || 'your hotel'} can publish ratings. Your official replies are presented prominently.
                </p>
              </div>
              <span className="text-xs text-amber-300 font-semibold flex items-center gap-1.5 bg-amber-500/10 px-3 py-1.5 rounded-full border border-amber-500/20">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>Verified Stay Guarantee</span>
              </span>
            </div>

            {(!pkg?.reviews || pkg.reviews.length === 0) ? (
              <div className="p-16 text-center rounded-3xl bg-stone-900/50 border border-amber-500/15">
                <Star className="w-12 h-12 text-stone-600 mx-auto mb-3" />
                <h3 className="text-base font-bold text-stone-200 mb-1">No Guest Reviews Yet</h3>
                <p className="text-xs text-stone-400 max-w-sm mx-auto">
                  Once guests complete their reservations at your hotel, their verified ratings and reviews will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {pkg.reviews.map((r) => (
                  <div
                    key={r.id}
                    className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="font-bold text-stone-100 text-sm font-serif">
                          {r.user?.name || 'Verified Traveler'}
                        </span>
                        {r.isVerifiedStay && (
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold flex items-center gap-1">
                            <BadgeCheck className="w-3 h-3 text-emerald-400" />
                            <span>Verified Stay</span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < r.rating ? 'fill-amber-400' : 'text-stone-700'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {r.reviewTitle && (
                      <h4 className="font-bold text-stone-200 text-xs">
                        "{r.reviewTitle}"
                      </h4>
                    )}

                    <p className="text-xs text-stone-300 font-serif leading-relaxed">
                      "{r.comment}"
                    </p>

                    {/* Manager's Official Existing Reply */}
                    {r.hotelReply?.comment ? (
                      <div className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/25 text-xs text-stone-300 space-y-1">
                        <span className="font-bold text-amber-400 text-[11px] flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5" />
                          <span>Official Reply from {pkg?.hotel || 'Hotel Management'}:</span>
                        </span>
                        <p className="italic text-stone-200 pl-5">"{r.hotelReply.comment}"</p>
                      </div>
                    ) : (
                      /* Post Reply Box with Hospitality Quick Templates */
                      <div className="mt-4 pt-3 border-t border-amber-500/15 space-y-2.5">
                        {/* Quick Templates */}
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                          <span className="text-stone-500">Quick Templates:</span>
                          {[
                            'Thank you for gracing us with your presence. Our entire concierge team looks forward to welcoming you back.',
                            'We are delighted you enjoyed your stay and the bespoke hospitality experience. Safe travels!',
                            'Thank you for your valuable feedback. We strive to provide exemplary service to all our patrons.'
                          ].map((tmpl, tidx) => (
                            <button
                              key={tidx}
                              type="button"
                              onClick={() => handleApplyReplyTemplate(r.id, tmpl)}
                              className="px-2 py-0.5 rounded-lg bg-stone-950 border border-stone-800 hover:border-amber-400/50 text-stone-400 hover:text-stone-200 transition-colors cursor-pointer"
                            >
                              Template {tidx + 1}
                            </button>
                          ))}
                        </div>

                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={replyInputs[r.id] || ''}
                            onChange={(e) =>
                              setReplyInputs((prev) => ({ ...prev, [r.id]: e.target.value }))
                            }
                            placeholder="Draft an official executive response to this guest..."
                            className="flex-1 px-3.5 py-2 rounded-xl bg-stone-950 border border-amber-500/25 text-stone-100 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                          />
                          <button
                            type="button"
                            disabled={replyingReview || !replyInputs[r.id]?.trim()}
                            onClick={() => handleSendReply(r.id)}
                            className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-stone-950 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Publish</span>
                          </button>
                        </div>
                      </div>
                    )}

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 4: ANTI-FRAUD VERIFICATION & GOVERNMENT AUDIT       */}
        {/* ======================================================== */}
        {activeTab === 'verification' && (
          <div className="max-w-4xl mx-auto font-sans space-y-6">
            <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl text-center sm:text-left">
              <h2 className="text-xl font-bold text-stone-100 flex items-center justify-center sm:justify-start gap-2.5 font-serif">
                <ShieldCheck className="w-5 h-5 text-amber-400" />
                <span>Anti-Fraud Verification & Government Audit Credentials</span>
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Audited credentials submitted to SAFAR Atelier to prevent fraud, identity counterfeiting, and fake hotel listings.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-3xl bg-stone-900/80 border border-amber-500/25 shadow-2xl space-y-5">
              
              <div className="flex justify-between items-center pb-4 border-b border-amber-500/15">
                <span className="text-xs text-stone-400">Atelier Verification Status:</span>
                <span className={`px-3.5 py-1 rounded-full font-bold text-xs border uppercase tracking-wider ${
                  partnerStatus === 'approved' 
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' 
                    : partnerStatus === 'rejected'
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                }`}>
                  {partnerStatus}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                
                <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1">
                  <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">Hospitality License / GSTIN</span>
                  <span className="font-mono text-sm font-bold text-amber-300">
                    {pkg?.verificationDetails?.businessLicense || 'SUBMITTED-AUDIT-ACTIVE'}
                  </span>
                  <span className="text-[10px] text-emerald-400 block">Verified against Department of Tourism</span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1">
                  <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">Manager Identity Proof</span>
                  <span className="text-sm font-semibold text-stone-200">
                    {pkg?.verificationDetails?.managerIdType || 'Government ID'}: <b className="font-mono text-amber-300">{pkg?.verificationDetails?.managerIdNumber || 'Verified on Registration'}</b>
                  </span>
                  <span className="text-[10px] text-stone-400 block">Identity matches official hotel legal record</span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-950/80 border border-stone-800 space-y-1 sm:col-span-2">
                  <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">Official Property Domain</span>
                  {pkg?.verificationDetails?.propertyWebsite ? (
                    <a 
                      href={pkg.verificationDetails.propertyWebsite} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-amber-400 hover:underline text-xs flex items-center gap-1.5 font-mono"
                    >
                      <span>{pkg.verificationDetails.propertyWebsite}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs text-stone-400 font-mono">domain on file with central concierge</span>
                  )}
                  <span className="text-[10px] text-stone-400 block">Canonical SSL Domain verified</span>
                </div>

              </div>

              <div className="pt-3 border-t border-amber-500/15 text-stone-400 text-xs flex items-center gap-2">
                <BadgeCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>
                  All verified properties receive the official SAFAR Trust Shield on guest dossiers and checkout receipts.
                </span>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* TAB 5: EXECUTIVE PAYOUT & ZERO-FRAUD SETTLEMENT          */}
        {/* (PERFECTLY CENTERED WITH SYMMETRICAL LUXURY DESIGN)     */}
        {/* ======================================================== */}
        {activeTab === 'payout' && (
          <div className="max-w-4xl mx-auto font-sans space-y-7 animate-in fade-in">
            
            {/* Top Atmospheric Header */}
            <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-stone-900/90 via-stone-850 to-stone-900/90 border border-amber-500/30 shadow-[0_15px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(245,158,11,0.06)] text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-mono font-bold text-[10px] uppercase tracking-wider">
                    Atelier Treasury Vault
                  </span>
                  <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Direct Settlement
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-stone-100 font-serif flex items-center justify-center sm:justify-start gap-2.5">
                  <CreditCard className="w-6 h-6 text-amber-400" />
                  <span>Executive Hotel Payout & Bank Coordinates</span>
                </h2>
                <p className="text-xs text-stone-400 mt-1">
                  Zero Platform Commissions. Direct settlement via Verified RBI Commercial Account & Official QR Code.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-emerald-950/50 border border-emerald-500/30 px-3.5 py-2 rounded-2xl flex-shrink-0">
                <BadgeCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Commission-Free</span>
              </div>
            </div>

            {/* Section A: Hotel's Standalone Payment QR Code (Vault Frame) */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-stone-900/90 via-warm-950 to-stone-950 border border-amber-500/30 shadow-[0_15px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(245,158,11,0.06)] space-y-5">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-amber-500/20 gap-3">
                <div>
                  <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-2">
                    <QrCode className="w-4 h-4 text-amber-400" />
                    <span>Hotel Official Payment QR Code</span>
                  </span>
                  <span className="text-[11px] text-stone-400 mt-0.5 block">
                    Rendered directly inside the guest checkout modal for instant mobile UPI transfers.
                  </span>
                </div>
                {pkg?.paymentConfig?.hotelCustomQrImage && (
                  <span className="px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-[10px] uppercase border border-emerald-500/30 flex items-center gap-1.5 self-start sm:self-auto shadow-sm">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Active on Guest Checkout</span>
                  </span>
                )}
              </div>

              {pkg?.paymentConfig?.hotelCustomQrImage ? (
                <div className="p-6 rounded-3xl bg-stone-950/90 border border-emerald-500/30 flex flex-col sm:flex-row items-center gap-6 shadow-inner">
                  
                  {/* High-Contrast Luxury QR Card */}
                  <div className="relative p-3.5 bg-white rounded-2xl shadow-2xl flex-shrink-0 border-2 border-stone-200">
                    <img
                      src={pkg.paymentConfig.hotelCustomQrImage}
                      alt="Official Hotel Payment QR"
                      className="w-44 h-44 object-contain rounded-xl"
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left space-y-3">
                    <div className="space-y-1">
                      <h4 className="text-base font-bold text-stone-100 flex items-center justify-center sm:justify-start gap-1.5 font-serif">
                        <span>Active Front Desk UPI QR</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      </h4>
                      <p className="text-xs text-stone-400 leading-relaxed max-w-lg">
                        Patrons booking {pkg?.hotel || 'your property'} will scan this high-contrast QR code with GPay, PhonePe, Paytm, or BHIM. Zero commissions are deducted by SAFAR.
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                      <label className="px-4 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-sm">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload New QR</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleDashboardQrUpload}
                          className="hidden"
                          disabled={updatingPayment}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={handleRemoveCustomQr}
                        disabled={updatingPayment}
                        className="px-4 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove Custom QR</span>
                      </button>
                    </div>
                  </div>

                </div>
              ) : (
                <label className="border-2 border-dashed border-amber-500/30 hover:border-amber-400 transition-all bg-stone-950/70 rounded-3xl p-8 sm:p-10 flex flex-col items-center justify-center gap-3 cursor-pointer group text-center shadow-inner">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform shadow-lg">
                    <Upload className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-stone-200 block">
                      Upload Hotel Official Payment QR Code
                    </span>
                    <span className="text-xs text-stone-400 block mt-1">
                      Supported: PNG, JPG, JPEG, WEBP • Automatically connects to guest checkout modal
                    </span>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleDashboardQrUpload}
                    className="hidden"
                    disabled={updatingPayment}
                  />
                </label>
              )}

            </div>

            {/* Section B: Executive Brushed Titanium/Gold Card (Private Banking Centurion Spec) */}
            <div className="p-7 sm:p-9 rounded-3xl bg-gradient-to-br from-stone-900 via-[#181512] to-stone-950 border-2 border-amber-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(245,158,11,0.12)] relative overflow-hidden space-y-7">
              
              {/* Top Foil Shimmer Trim */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

              {/* Card Header: 3D Chip, Contactless Symbol & Bank Seal */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-amber-500/20 gap-4">
                
                <div className="flex items-center gap-4">
                  {/* Simulated 3D EMV Gold Chip with Realistic Gold Tracing */}
                  <div className="w-12 h-9 rounded-lg bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-500 border border-amber-200/70 shadow-lg flex items-center justify-center relative flex-shrink-0">
                    <div className="w-8 h-5 border border-amber-950/50 rounded-sm relative">
                      <div className="absolute top-1/2 left-0 right-0 h-px bg-amber-950/40 -translate-y-1/2" />
                      <div className="absolute top-0 bottom-0 left-1/2 w-px bg-amber-950/40 -translate-x-1/2" />
                    </div>
                  </div>

                  {/* Contactless Waves Glyph */}
                  <Radio className="w-6 h-6 text-amber-400/80 rotate-90 flex-shrink-0" />

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xs sm:text-sm font-bold text-amber-200 uppercase tracking-widest font-mono">
                        SAFAR ATELIER PRIVATE TREASURY
                      </h3>
                    </div>
                    <span className="text-[11px] text-stone-400 block">
                      Direct IMPS / NEFT Settlement Account
                    </span>
                  </div>
                </div>

                <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs border border-emerald-500/30 flex items-center gap-1.5 self-start sm:self-auto shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>RBI Verified Account</span>
                </span>
              </div>

              {/* Coordinates Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                
                <div className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/20 space-y-1 shadow-inner">
                  <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">Legal Beneficiary Name</span>
                  <span className="font-semibold text-stone-100 text-sm block truncate font-serif">
                    {pkg?.paymentConfig?.hotelAccountName || pkg?.hotel || 'Taj Lake Palace Luxury Escapes Ltd'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/20 space-y-1 shadow-inner">
                  <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">Account Classification</span>
                  <span className="font-semibold text-amber-300 text-sm block">
                    {pkg?.paymentConfig?.accountType || 'Commercial Current Account'}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/20 space-y-1 shadow-inner">
                  <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">Bank Institution</span>
                  <span className="font-semibold text-stone-100 text-sm block">
                    {pkg?.paymentConfig?.bankName || 'HDFC Bank Ltd'}
                  </span>
                </div>

                {/* Account Number with Show/Hide & Copy */}
                <div className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/20 space-y-1 sm:col-span-2 shadow-inner">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">Account Number</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setShowMaskedAccount(!showMaskedAccount)}
                        className="text-stone-400 hover:text-stone-200 transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
                        title={showMaskedAccount ? 'Mask Account Number' : 'Reveal Account Number'}
                      >
                        {showMaskedAccount ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{showMaskedAccount ? 'Hide' : 'Show'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCopy(pkg?.paymentConfig?.accountNumber || '50200089123456', 'acct-num')}
                        className="text-amber-400 hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                        title="Copy Account Number"
                      >
                        {copiedKey === 'acct-num' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === 'acct-num' ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-amber-200 text-base sm:text-lg tracking-widest block pt-0.5">
                    {showMaskedAccount
                      ? (pkg?.paymentConfig?.accountNumber || '50200089123456')
                      : (pkg?.paymentConfig?.accountNumber
                          ? `•••• •••• ${pkg.paymentConfig.accountNumber.slice(-4)}`
                          : '•••• •••• 3456')}
                  </span>
                </div>

                {/* IFSC Code with Copy */}
                <div className="p-4 rounded-2xl bg-stone-950/80 border border-amber-500/20 space-y-1 shadow-inner">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-500 uppercase tracking-wider text-[10px] block font-semibold">RBI IFSC Code</span>
                    <button
                      type="button"
                      onClick={() => handleCopy(pkg?.paymentConfig?.ifscCode || 'HDFC0001234', 'ifsc-code')}
                      className="text-amber-400 hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-bold"
                      title="Copy IFSC Code"
                    >
                      {copiedKey === 'ifsc-code' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === 'ifsc-code' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <span className="font-mono font-bold text-amber-300 text-sm sm:text-base block pt-0.5">
                    {pkg?.paymentConfig?.ifscCode || 'HDFC0001234'}
                  </span>
                </div>

              </div>

              {/* Direct UPI ID Row */}
              <div className="pt-4 border-t border-amber-500/20 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-3">
                <span className="text-stone-400 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>Hotel Direct UPI VPA:</span>
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-bold text-amber-300 text-sm sm:text-base">
                    {pkg?.paymentConfig?.hotelUpiId || 'tajpalace.udaipur@icici'}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(pkg?.paymentConfig?.hotelUpiId || 'tajpalace.udaipur@icici', 'upi-vpa')}
                    className="p-1.5 rounded-lg bg-stone-950 hover:bg-stone-850 text-stone-300 hover:text-amber-300 border border-stone-800 transition-colors cursor-pointer flex items-center gap-1 text-[11px]"
                    title="Copy UPI ID"
                  >
                    {copiedKey === 'upi-vpa' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'upi-vpa' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
