import React, { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client';
import { 
  Building2, 
  Users, 
  BedDouble, 
  Calendar, 
  CreditCard, 
  Radio, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Search, 
  Filter, 
  Trash2, 
  Power, 
  ExternalLink, 
  Download, 
  RefreshCw, 
  ArrowUpDown, 
  Clock, 
  BadgeCheck, 
  Sparkles, 
  Smartphone, 
  Mail, 
  Phone, 
  Globe, 
  ChevronDown, 
  ChevronUp, 
  AlertTriangle,
  Award,
  ShieldAlert,
  QrCode,
  Check,
  Copy,
  MapPin
} from 'lucide-react';
import { 
  GET_PLATFORM_STATS, 
  GET_ALL_PLATFORM_HOTELS, 
  GET_ALL_PLATFORM_USERS, 
  GET_ALL_PLATFORM_BOOKINGS 
} from '../apollo/queries';
import { 
  VERIFY_HOTEL_PARTNER, 
  TOGGLE_HOTEL_LISTING, 
  DELETE_HOTEL_PARTNER,
  PING_ACTIVE_SESSION
} from '../apollo/mutations';
import { openWhatsAppDirectApp } from '../utils/whatsappHelper';

export const SuperAdminCommandCenter = () => {
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' | 'hotels' | 'users' | 'bookings'
  
  // Search & Filter States
  const [selectedDestination, setSelectedDestination] = useState('ALL'); // 'ALL' | specific destination slug
  const [hotelSearch, setHotelSearch] = useState('');
  const [hotelFilter, setHotelFilter] = useState('ALL'); // 'ALL' | 'approved' | 'pending' | 'delisted'
  const [userSearch, setUserSearch] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState('ALL'); // 'ALL' | 'user' | 'hotel_manager' | 'super_admin'
  const [bookingSearch, setBookingSearch] = useState('');
  
  // Actions & Inputs
  const [rejectionInputs, setRejectionInputs] = useState({});
  const [delistInputs, setDelistInputs] = useState({});
  const [actionSuccess, setActionSuccess] = useState('');
  const [copiedKey, setCopiedKey] = useState('');
  const [expandedHotelId, setExpandedHotelId] = useState(null);

  // Periodic heartbeat & live telemetry (polls every 5s)
  const { data: statsData, refetch: refetchStats } = useQuery(GET_PLATFORM_STATS, {
    variables: { destinationSlug: selectedDestination },
    pollInterval: 5000,
  });

  // Query all hotels (dynamically filtered by destination)
  const { 
    data: hotelsData, 
    loading: hotelsLoading, 
    refetch: refetchHotels 
  } = useQuery(GET_ALL_PLATFORM_HOTELS, {
    variables: { 
      status: hotelFilter, 
      search: hotelSearch,
      destinationSlug: selectedDestination 
    },
    pollInterval: 10000,
  });

  // Query all users
  const { 
    data: usersData, 
    loading: usersLoading, 
    refetch: refetchUsers 
  } = useQuery(GET_ALL_PLATFORM_USERS, {
    variables: { role: userRoleFilter, search: userSearch },
    pollInterval: 15000,
  });

  // Query all bookings
  const { 
    data: bookingsData, 
    loading: bookingsLoading, 
    refetch: refetchBookings 
  } = useQuery(GET_ALL_PLATFORM_BOOKINGS, {
    variables: { limit: 100 },
    pollInterval: 10000,
  });

  const [verifyPartnerMutation, { loading: verifyingPartner }] = useMutation(VERIFY_HOTEL_PARTNER);
  const [toggleListingMutation, { loading: togglingListing }] = useMutation(TOGGLE_HOTEL_LISTING);
  const [deletePartnerMutation, { loading: deletingPartner }] = useMutation(DELETE_HOTEL_PARTNER);
  const [pingSessionMutation] = useMutation(PING_ACTIVE_SESSION);

  const stats = statsData?.getPlatformStats || {
    liveActiveUsers: 0,
    totalUsers: 0,
    totalHotels: 0,
    approvedHotels: 0,
    pendingHotels: 0,
    delistedHotels: 0,
    totalRooms: 0,
    totalBookings: 0,
    totalRevenue: 0,
    destinations: [],
  };

  const destinationsList = stats.destinations || [];
  const activeDestObj = destinationsList.find(
    (d) => d.slug.toLowerCase() === selectedDestination.toLowerCase()
  );

  const allHotels = hotelsData?.getAllPlatformHotels || [];
  const pendingHotels = allHotels.filter(h => h.partnerStatus === 'pending');
  const allUsers = usersData?.getAllPlatformUsers || [];
  const allBookings = bookingsData?.getAllPlatformBookings || [];

  const handleCopy = (text, key) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2500);
  };

  // Super Admin: Approve or Reject a newly registered hotel partner
  const handleVerify = async (packageId, status, hotelName) => {
    try {
      const reason = status === 'rejected' ? (rejectionInputs[packageId]?.trim() || 'Incomplete license documentation') : undefined;
      await verifyPartnerMutation({
        variables: {
          packageId,
          status,
          reason,
        },
      });
      await refetchHotels();
      await refetchStats();
      setActionSuccess(`Successfully updated verification for ${hotelName} to ${status.toUpperCase()}. Live website updated.`);
      setTimeout(() => setActionSuccess(''), 4500);
    } catch (err) {
      alert(`Verification error: ${err.message}`);
    }
  };

  // Super Admin: Delist or Relist an existing hotel on the platform
  const handleToggleListing = async (packageId, action, hotelName) => {
    try {
      const reason = action === 'delist' ? (delistInputs[packageId]?.trim() || 'Compliance / Quality standard review') : undefined;
      await toggleListingMutation({
        variables: {
          packageId,
          action,
          reason,
        },
      });
      await refetchHotels();
      await refetchStats();
      setActionSuccess(
        action === 'delist' 
          ? `Property "${hotelName}" has been DELISTED from the public website.`
          : `Property "${hotelName}" has been RELISTED and is now live for guest bookings worldwide.`
      );
      setTimeout(() => setActionSuccess(''), 4500);
    } catch (err) {
      alert(`Listing toggle error: ${err.message}`);
    }
  };

  // Super Admin: Permanent deletion of a hotel partner
  const handleDeleteHotel = async (packageId, hotelName) => {
    if (!window.confirm(`Are you absolutely sure you want to permanently delete "${hotelName}" and all associated manager credentials? This cannot be undone.`)) {
      return;
    }
    try {
      await deletePartnerMutation({
        variables: { packageId },
      });
      await refetchHotels();
      await refetchStats();
      setActionSuccess(`Property "${hotelName}" has been permanently purged from database.`);
      setTimeout(() => setActionSuccess(''), 4500);
    } catch (err) {
      alert(`Deletion error: ${err.message}`);
    }
  };

  // Export Platform Bookings Ledger CSV
  const handleExportLedgerCSV = () => {
    if (allBookings.length === 0) return;
    const headers = ['Booking Reference', 'Hotel Sanctuary', 'Guest Name', 'Phone', 'Email', 'Suite Type', 'Check-In', 'Check-Out', 'Tariff (INR)', 'Status', 'UTR'];
    const rows = allBookings.map((b) => [
      `"${b.bookingReference || b.id}"`,
      `"${b.package?.hotel || 'SAFAR Sanctuary'}"`,
      `"${b.guestName || ''}"`,
      `"${b.guestPhone || ''}"`,
      `"${b.guestEmail || ''}"`,
      `"${b.roomType || 'Luxury Suite'}"`,
      `"${b.checkIn || ''}"`,
      `"${b.checkOut || ''}"`,
      b.totalPrice || 0,
      `"${b.bookingStatus || 'confirmed'}"`,
      `"${b.transactionId || 'Direct Settlement'}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `SAFAR_Global_Ledger_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-7 animate-in fade-in">
      
      {/* ======================================================== */}
      {/* 1. LIVE RADAR & REAL-TIME ACTIVE USERS TELEMETRY BANNER */}
      {/* ======================================================== */}
      <div className="p-6 sm:p-7 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-stone-900 to-warm-950/90 border border-emerald-500/35 shadow-[0_15px_40px_rgba(0,0,0,0.85),0_0_35px_rgba(16,185,129,0.08)] flex flex-col md:flex-row items-center justify-between gap-5 font-sans">
        
        <div className="flex items-center gap-4 text-center sm:text-left">
          {/* Animated Pulsing Radar Beacon */}
          <div className="relative flex items-center justify-center flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-10 w-10 rounded-full bg-emerald-400 opacity-30" />
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 shadow-lg">
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono font-bold text-[10px] uppercase tracking-wider border border-emerald-500/30">
                Live Telemetry Active
              </span>
              <span className="text-[11px] text-stone-400">
                Automatic Heartbeat Synchronized
              </span>
            </div>
            
            <h2 className="text-xl sm:text-2xl font-bold text-stone-100 font-serif flex items-center justify-center sm:justify-start gap-2">
              <span className="font-mono text-emerald-400 text-2xl sm:text-3xl font-extrabold">{stats.liveActiveUsers}</span>
              <span>Active {stats.liveActiveUsers === 1 ? 'Traveler' : 'Travelers'} On Website Right Now</span>
            </h2>
            <p className="text-xs text-stone-400 mt-0.5">
              Live sessions exploring destinations, inspecting suites, and completing checkout bookings.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              refetchStats();
              refetchHotels();
              refetchUsers();
              refetchBookings();
            }}
            className="p-3 rounded-2xl bg-stone-950 hover:bg-stone-850 border border-amber-500/30 text-stone-300 hover:text-amber-300 transition-all cursor-pointer shadow-sm"
            title="Refresh Central Platform Stats"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          
          <button
            onClick={handleExportLedgerCSV}
            disabled={allBookings.length === 0}
            className="px-4 py-2.5 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm disabled:opacity-40"
          >
            <Download className="w-4 h-4" />
            <span>Export Global Ledger</span>
          </button>
        </div>

      </div>

      {/* Action Notification Alert */}
      {actionSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-sans flex items-center gap-2.5 animate-in fade-in shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span className="font-medium">{actionSuccess}</span>
        </div>
      )}

      {/* ======================================================== */}
      {/* 2. DESTINATION-WISE TELEMETRY & DIRECTORY DROPDOWN FILTER */}
      {/* ======================================================== */}
      <div className="p-4 sm:p-5 rounded-3xl bg-stone-900/90 border border-amber-500/30 shadow-[0_12px_36px_rgba(0,0,0,0.7)] font-sans">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Left: Icon, Title & Scoping Badge */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-amber-400 flex-shrink-0 shadow-inner">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-stone-100 font-serif">
                  Filter by Destination
                </h3>
                {selectedDestination !== 'ALL' ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-mono text-[10px] font-bold uppercase tracking-wider">
                    Scoped: {activeDestObj?.name || selectedDestination} ({stats.totalHotels} Hotels)
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-mono text-[10px] font-bold uppercase tracking-wider">
                    All 21 Sanctuaries
                  </span>
                )}
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                Select any sanctuary from the dropdown to isolate real-time telemetry, suites, and hotel partners.
              </p>
            </div>
          </div>

          {/* Right: Luxury Dropdown Selector + Reset */}
          <div className="flex items-center gap-2.5 w-full md:w-auto">
            <div className="relative flex-1 md:w-80">
              <MapPin className="w-4 h-4 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedDestination}
                onChange={(e) => setSelectedDestination(e.target.value)}
                className="w-full pl-10 pr-10 py-3 rounded-2xl bg-stone-950 border border-amber-500/40 text-stone-100 text-xs sm:text-sm font-semibold focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400/50 cursor-pointer appearance-none shadow-inner transition-colors"
              >
                <option value="ALL" className="bg-stone-950 text-stone-100 py-2">
                  All Destinations ({destinationsList.reduce((acc, d) => acc + d.totalHotels, 0) || stats.totalHotels || 421} Hotels • 6,307 Suites)
                </option>
                {destinationsList.map((dest) => (
                  <option 
                    key={dest.slug} 
                    value={dest.slug}
                    className="bg-stone-950 text-stone-200 py-2"
                  >
                    {dest.name} ({dest.totalHotels} Hotels • {dest.totalRooms} Suites{dest.revenue > 0 ? ` • ₹${dest.revenue.toLocaleString()}` : ''})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-amber-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {selectedDestination !== 'ALL' && (
              <button
                onClick={() => setSelectedDestination('ALL')}
                className="px-3.5 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm flex-shrink-0"
                title="Reset to All Destinations"
              >
                <XCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            )}
          </div>

        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. PLATFORM-WIDE GLOBAL / DESTINATION METRICS TILES      */}
      {/* ======================================================== */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 font-sans">
        
        <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-[10px] uppercase tracking-wider font-semibold">
              {selectedDestination === 'ALL' ? 'Total Listed Hotels' : `${activeDestObj?.name || selectedDestination} Hotels`}
            </span>
            <Building2 className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-stone-100 font-serif">
            {stats.totalHotels}
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 mt-1">
            <span>{stats.approvedHotels} live</span>
            {stats.pendingHotels > 0 && <span className="text-amber-400 font-semibold">• {stats.pendingHotels} pending audit</span>}
            {stats.delistedHotels > 0 && <span className="text-rose-400 font-semibold">• {stats.delistedHotels} delisted</span>}
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-[10px] uppercase tracking-wider font-semibold">
              {selectedDestination === 'ALL' ? 'Total Global Suites' : `${activeDestObj?.name || selectedDestination} Suites`}
            </span>
            <BedDouble className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-amber-300 font-serif">
            {stats.totalRooms}
          </div>
          <div className="text-[11px] text-stone-400 mt-1">
            {selectedDestination === 'ALL' 
              ? 'Across 21 global destinations' 
              : `Available in ${activeDestObj?.name || selectedDestination} sanctuary`}
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-[10px] uppercase tracking-wider font-semibold">Registered Accounts</span>
            <Users className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-stone-100 font-serif">
            {stats.totalUsers}
          </div>
          <div className="text-[11px] text-emerald-400 mt-1">
            Patrons, hoteliers & concierge admins
          </div>
        </div>

        <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
          <div className="flex items-center justify-between text-stone-400 mb-2">
            <span className="text-[10px] uppercase tracking-wider font-semibold">
              {selectedDestination === 'ALL' ? 'Gross Platform Volume' : `${activeDestObj?.name || selectedDestination} Volume`}
            </span>
            <CreditCard className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-yellow-300 font-serif">
            ₹{stats.totalRevenue?.toLocaleString()}
          </div>
          <div className="text-[11px] text-stone-400 mt-1">
            {selectedDestination === 'ALL' 
              ? `${stats.totalBookings} total platform reservations` 
              : `${stats.totalBookings} confirmed bookings in ${activeDestObj?.name || selectedDestination}`}
          </div>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 3. SUPER ADMIN PLATFORM GOVERNANCE NAVIGATION TABS      */}
      {/* ======================================================== */}
      <div className="flex justify-center border-b border-amber-500/20 font-sans overflow-x-auto scrollbar-none gap-2">
        {[
          { id: 'pending', label: 'Pending Approvals Queue', icon: Clock, badge: stats.pendingHotels },
          { id: 'hotels', label: 'All Hotels & Delisting Governance', icon: Building2, badge: stats.totalHotels },
          { id: 'users', label: 'Registered Users Directory', icon: Users, badge: stats.totalUsers },
          { id: 'bookings', label: 'Global Platform Bookings Feed', icon: Calendar, badge: stats.totalBookings },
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
      {/* TAB 1: PENDING HOTEL PARTNER APPROVALS QUEUE             */}
      {/* ======================================================== */}
      {activeTab === 'pending' && (
        <div className="max-w-5xl mx-auto space-y-5 font-sans">
          
          <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-stone-100 flex items-center gap-2 font-serif">
                <Clock className="w-5 h-5 text-amber-400" />
                <span>Hotel Partner Waiting List & Verification Desk</span>
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Newly registered hotels remain in waiting status with public booking locked until Super Admin approves their license and manager identity.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-300 font-mono text-xs font-bold self-start sm:self-auto">
              {pendingHotels.length} Pending Audits
            </span>
          </div>

          {pendingHotels.length === 0 ? (
            <div className="p-16 text-center rounded-3xl bg-stone-900/50 border border-amber-500/15">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <h4 className="text-base font-bold text-stone-200 mb-1">All Hotel Audits Clear!</h4>
              <p className="text-xs text-stone-400 max-w-sm mx-auto">
                There are no pending hotel submissions in the verification queue. All active properties on SAFAR are fully audited.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {pendingHotels.map((hotel) => (
                <div
                  key={hotel.id}
                  className="p-6 sm:p-7 rounded-3xl bg-stone-900/80 border border-amber-500/30 shadow-2xl space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-500/15 pb-4">
                    <div>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold uppercase tracking-wider">
                        Pending Verification
                      </span>
                      <h4 className="text-xl font-bold font-serif text-stone-100 mt-1">
                        {hotel.hotel || hotel.packageName}
                      </h4>
                      <p className="text-xs text-stone-400">
                        Destination: <span className="font-semibold text-stone-200 uppercase">{hotel.destinationSlug}</span> • Tariff: <span className="font-mono text-amber-300">₹{hotel.price?.toLocaleString()}</span>/night
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-[11px] text-stone-400 block">Submitted At:</span>
                      <span className="text-xs font-mono text-stone-300">
                        {hotel.verificationDetails?.submittedAt ? new Date(Number(hotel.verificationDetails.submittedAt)).toLocaleDateString() : 'Recent'}
                      </span>
                    </div>
                  </div>

                  {/* License & Manager Dossier */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-stone-950/70 p-4 rounded-2xl border border-stone-800 text-xs">
                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Govt License / GSTIN</span>
                      <span className="font-mono font-bold text-amber-300">
                        {hotel.verificationDetails?.businessLicense || 'N/A'}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Manager ID Document</span>
                      <span className="font-semibold text-stone-200">
                        {hotel.verificationDetails?.managerIdType}: <b className="font-mono text-amber-200">{hotel.verificationDetails?.managerIdNumber}</b>
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Manager Contact & Phone</span>
                      <span className="text-stone-300">
                        {hotel.managerName} ({hotel.managerPhone})
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Official Property Website</span>
                      {hotel.verificationDetails?.propertyWebsite ? (
                        <a
                          href={hotel.verificationDetails.propertyWebsite}
                          target="_blank"
                          rel="noreferrer"
                          className="text-amber-400 hover:underline flex items-center gap-1 font-mono"
                        >
                          <span className="truncate max-w-[140px]">{hotel.verificationDetails.propertyWebsite}</span>
                          <ExternalLink className="w-3 h-3 flex-shrink-0" />
                        </a>
                      ) : (
                        <span className="text-stone-500">None provided</span>
                      )}
                    </div>
                  </div>

                  {/* Payout & Bank Coordinates */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-stone-400 px-1">
                    <span>UPI: <b className="font-mono text-amber-300">{hotel.paymentConfig?.hotelUpiId || 'None'}</b></span>
                    <span>Beneficiary: <b className="text-stone-200">{hotel.paymentConfig?.hotelAccountName || 'Same as hotel'}</b></span>
                    {hotel.paymentConfig?.accountNumber && (
                      <span>Bank A/C: <b className="font-mono text-stone-200">{hotel.paymentConfig.accountNumber} ({hotel.paymentConfig.bankName})</b></span>
                    )}
                  </div>

                  {/* Audit Actions */}
                  <div className="pt-3 border-t border-amber-500/15 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex-1 max-w-sm">
                      <input
                        type="text"
                        placeholder="Reason if rejecting property..."
                        value={rejectionInputs[hotel.id] || ''}
                        onChange={(e) => setRejectionInputs((prev) => ({ ...prev, [hotel.id]: e.target.value }))}
                        className="w-full px-3.5 py-2 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-rose-400"
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        disabled={verifyingPartner}
                        onClick={() => handleVerify(hotel.id, 'rejected', hotel.hotel)}
                        className="px-4 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                      >
                        <XCircle className="w-4 h-4 text-rose-400" />
                        <span>Reject Listing</span>
                      </button>

                      <button
                        disabled={verifyingPartner}
                        onClick={() => handleVerify(hotel.id, 'approved', hotel.hotel)}
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-emerald-950/40 transition-all cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4 text-stone-950" />
                        <span>Approve & Publish Live</span>
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 2: ALL HOTELS & DELISTING / REMOVAL GOVERNANCE       */}
      {/* ======================================================== */}
      {activeTab === 'hotels' && (
        <div className="max-w-5xl mx-auto space-y-5 font-sans">
          
          {/* Search & Filter Controls */}
          <div className="p-4 sm:p-5 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl space-y-3">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={hotelSearch}
                  onChange={(e) => setHotelSearch(e.target.value)}
                  placeholder="Search hotel name, destination, manager, or email..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-stone-950 border border-amber-500/25 text-stone-100 placeholder-stone-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
                />
                {hotelSearch && (
                  <button
                    onClick={() => setHotelSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-300"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Destination Dropdown Quick Filter */}
              <div className="relative min-w-[220px]">
                <MapPin className="w-3.5 h-3.5 text-amber-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedDestination}
                  onChange={(e) => setSelectedDestination(e.target.value)}
                  className="w-full pl-8 pr-8 py-2.5 rounded-2xl bg-stone-950 border border-amber-500/30 text-stone-200 text-xs focus:outline-none focus:border-amber-400 cursor-pointer appearance-none font-medium"
                >
                  <option value="ALL">All Destinations ({destinationsList.reduce((acc, d) => acc + d.totalHotels, 0) || stats.totalHotels || 421})</option>
                  {destinationsList.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name} ({d.totalHotels} hotels)
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-stone-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            {/* Status Pills and Active Scope Info */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                {[
                  { key: 'ALL', label: `All (${allHotels.length})` },
                  { key: 'approved', label: `Live on Site (${allHotels.filter(h => h.partnerStatus === 'approved' || !h.partnerStatus).length})` },
                  { key: 'pending', label: `Pending (${allHotels.filter(h => h.partnerStatus === 'pending').length})` },
                  { key: 'delisted', label: `Delisted (${allHotels.filter(h => h.partnerStatus === 'delisted' || h.partnerStatus === 'rejected').length})` },
                ].map((pill) => (
                  <button
                    key={pill.key}
                    onClick={() => setHotelFilter(pill.key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      hotelFilter === pill.key
                        ? 'bg-amber-500 text-stone-950 shadow-sm'
                        : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {selectedDestination !== 'ALL' && (
                <div className="flex items-center gap-2 text-xs text-stone-400">
                  <span>Filtered to: <strong className="text-amber-300 font-serif">{activeDestObj?.name || selectedDestination}</strong></span>
                  <button
                    onClick={() => setSelectedDestination('ALL')}
                    className="text-stone-500 hover:text-stone-300 underline cursor-pointer text-[11px]"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>

          </div>

          {/* Hotels List */}
          {hotelsLoading ? (
            <div className="p-16 text-center text-stone-400">
              <div className="w-7 h-7 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm">Loading all platform hotels...</p>
            </div>
          ) : allHotels.length === 0 ? (
            <div className="p-16 text-center rounded-3xl bg-stone-900/50 border border-amber-500/15">
              <Building2 className="w-12 h-12 text-stone-600 mx-auto mb-3" />
              <h4 className="text-base font-bold text-stone-200 mb-1">No Hotels Found</h4>
              <p className="text-xs text-stone-400 max-w-sm mx-auto">
                No properties matched your search term or filter criteria.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {allHotels.map((h) => {
                const isApproved = h.partnerStatus === 'approved' || !h.partnerStatus;
                const isPending = h.partnerStatus === 'pending';
                const isDelisted = h.partnerStatus === 'delisted' || h.partnerStatus === 'rejected';
                const isExpanded = expandedHotelId === h.id;

                return (
                  <div
                    key={h.id}
                    className={`p-5 sm:p-6 rounded-3xl border transition-all shadow-xl space-y-4 ${
                      isDelisted
                        ? 'bg-stone-950/90 border-rose-500/30 opacity-90'
                        : isPending
                        ? 'bg-stone-900/80 border-amber-500/30'
                        : 'bg-stone-900/80 border-amber-500/20 hover:border-amber-500/40'
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      
                      {/* Hotel Info */}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                              isApproved
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : isPending
                                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            }`}
                          >
                            {isApproved ? 'Live on Website' : isPending ? 'Pending Audit' : 'Delisted / Suspended'}
                          </span>

                          <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-stone-950 text-stone-300 border border-stone-800 uppercase font-mono">
                            {h.destinationSlug}
                          </span>
                        </div>

                        <h4 className="text-xl font-bold font-serif text-stone-100 flex items-center gap-2">
                          <span>{h.hotel || h.packageName}</span>
                          {isApproved && <BadgeCheck className="w-5 h-5 text-emerald-400" />}
                        </h4>

                        <p className="text-xs text-stone-400 flex flex-wrap items-center gap-x-4 gap-y-1">
                          <span>Manager: <b className="text-stone-200">{h.managerName || 'Assigned Manager'}</b></span>
                          <span>•</span>
                          <span>Contact: <span className="font-mono text-amber-300">{h.managerPhone || 'N/A'}</span></span>
                          <span>•</span>
                          <span>Suites: <span className="text-stone-300 font-bold">{h.roomOptions?.length || 3} categories</span></span>
                          <span>•</span>
                          <span>Base Tariff: <span className="font-mono text-amber-300">₹{h.price?.toLocaleString()}</span></span>
                        </p>
                      </div>

                      {/* Governance Action Buttons */}
                      <div className="flex flex-wrap items-center gap-2 pt-2 lg:pt-0 border-t lg:border-t-0 border-stone-800">
                        
                        {/* If Live: Delist / Remove Button */}
                        {isApproved && (
                          <button
                            type="button"
                            disabled={togglingListing}
                            onClick={() => handleToggleListing(h.id, 'delist', h.hotel)}
                            className="px-3.5 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
                            title="Remove this hotel from the public website"
                          >
                            <Power className="w-3.5 h-3.5 text-rose-400" />
                            <span>Delist / Remove from Site</span>
                          </button>
                        )}

                        {/* If Delisted or Pending: Relist Button */}
                        {(isDelisted || isPending) && (
                          <button
                            type="button"
                            disabled={togglingListing}
                            onClick={() => handleToggleListing(h.id, 'relist', h.hotel)}
                            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-md shadow-emerald-950/40"
                            title="Restore and publish this hotel to live public site"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-stone-950" />
                            <span>Publish / Relist Live</span>
                          </button>
                        )}

                        {/* WhatsApp Manager */}
                        {h.managerPhone && (
                          <button
                            type="button"
                            onClick={() => openWhatsAppDirectApp(h.managerPhone, `Hello ${h.managerName}, this is the Super Admin Desk from SAFAR. Regarding your hotel listing for ${h.hotel}...`)}
                            className="p-2 rounded-xl bg-stone-950 hover:bg-emerald-950/40 border border-stone-800 text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                            title="Message Hotel Manager on WhatsApp"
                          >
                            <Smartphone className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Toggle Expand Dossier */}
                        <button
                          type="button"
                          onClick={() => setExpandedHotelId(isExpanded ? null : h.id)}
                          className="p-2 rounded-xl bg-stone-950 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
                          title="Inspect Hotel Credentials & Suites"
                        >
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>

                        {/* Permanent Delete Button */}
                        <button
                          type="button"
                          disabled={deletingPartner}
                          onClick={() => handleDeleteHotel(h.id, h.hotel)}
                          className="p-2 rounded-xl bg-stone-950 hover:bg-rose-950/50 border border-stone-800 text-stone-400 hover:text-rose-400 transition-colors cursor-pointer"
                          title="Permanently Delete Property"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                      </div>

                    </div>

                    {/* Expandable Hotel Dossier */}
                    {isExpanded && (
                      <div className="mt-3 pt-3 border-t border-amber-500/15 space-y-3 bg-stone-950/70 p-4 rounded-2xl text-xs animate-in fade-in">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">License / GSTIN</span>
                            <span className="font-mono text-amber-300 font-bold">
                              {h.verificationDetails?.businessLicense || 'ON-FILE'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Bank Institution</span>
                            <span className="text-stone-200">
                              {h.paymentConfig?.bankName || 'HDFC Bank'} ({h.paymentConfig?.accountType || 'Current'})
                            </span>
                          </div>
                          <div>
                            <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Account Number</span>
                            <span className="font-mono text-stone-200">
                              {h.paymentConfig?.accountNumber || 'Configured'}
                            </span>
                          </div>
                        </div>

                        {/* Suites Breakdown */}
                        <div>
                          <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold mb-1.5">Suite Inventory Breakdown</span>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            {h.roomOptions?.map((r, ri) => (
                              <div key={ri} className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 flex items-center justify-between">
                                <span className="font-medium text-stone-200">{r.type}</span>
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${r.isSoldOut ? 'bg-rose-500/20 text-rose-300' : 'bg-emerald-500/20 text-emerald-300'}`}>
                                  {r.isSoldOut ? 'Sold Out' : `${r.availableCount || 5} Units`}
                                </span>
                              </div>
                            ))}
                          </div>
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
      {/* TAB 3: PLATFORM REGISTERED USERS DIRECTORY              */}
      {/* ======================================================== */}
      {activeTab === 'users' && (
        <div className="max-w-5xl mx-auto space-y-5 font-sans">
          
          <div className="p-4 sm:p-5 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search registered patrons by name, email, or phone..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-stone-950 border border-amber-500/25 text-stone-100 placeholder-stone-500 text-xs focus:outline-none focus:border-amber-400 transition-colors"
              />
              {userSearch && (
                <button
                  onClick={() => setUserSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-500 hover:text-stone-300"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: 'ALL', label: `All Users (${allUsers.length})` },
                { key: 'user', label: 'Travelers' },
                { key: 'hotel_manager', label: 'Hotel Managers' },
                { key: 'super_admin', label: 'Super Admins' },
              ].map((pill) => (
                <button
                  key={pill.key}
                  onClick={() => setUserRoleFilter(pill.key)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    userRoleFilter === pill.key
                      ? 'bg-amber-500 text-stone-950 shadow-sm'
                      : 'bg-stone-950 text-stone-400 hover:text-stone-200 border border-stone-800'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

          </div>

          {usersLoading ? (
            <div className="p-16 text-center text-stone-400">
              <div className="w-7 h-7 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm">Loading registered user accounts...</p>
            </div>
          ) : allUsers.length === 0 ? (
            <div className="p-16 text-center rounded-3xl bg-stone-900/50 border border-amber-500/15">
              <Users className="w-12 h-12 text-stone-600 mx-auto mb-3" />
              <h4 className="text-base font-bold text-stone-200 mb-1">No Users Found</h4>
              <p className="text-xs text-stone-400 max-w-sm mx-auto">
                No users matched your query.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {allUsers.map((u) => (
                <div
                  key={u.id}
                  className="p-5 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-700 text-stone-950 font-bold flex items-center justify-center font-serif text-base shadow-md">
                        {u.name?.charAt(0)?.toUpperCase() || 'U'}
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-base text-stone-100 flex items-center gap-1.5">
                          <span>{u.name}</span>
                          {u.isVerified && <BadgeCheck className="w-4 h-4 text-emerald-400" />}
                        </h4>
                        <span className="text-xs text-stone-400 block">{u.email}</span>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        u.role === 'super_admin'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : u.role === 'hotel_manager'
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}
                    >
                      {u.role?.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
                    <span>Phone: <b className="font-mono text-stone-300">{u.phone || 'None'}</b></span>
                    <span>Joined: <span className="font-mono text-stone-400">{u.createdAt ? new Date(Number(u.createdAt)).toLocaleDateString() : 'Recent'}</span></span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* TAB 4: GLOBAL PLATFORM BOOKINGS FEED                     */}
      {/* ======================================================== */}
      {activeTab === 'bookings' && (
        <div className="max-w-5xl mx-auto space-y-5 font-sans">
          
          <div className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-stone-100 flex items-center gap-2 font-serif">
                <Calendar className="w-5 h-5 text-amber-400" />
                <span>Global Platform Reservations Feed</span>
              </h3>
              <p className="text-xs text-stone-400 mt-0.5">
                Real-time audit log of all bookings across every sanctuary worldwide on SAFAR.
              </p>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-bold self-start sm:self-auto">
              {allBookings.length} Total Bookings
            </span>
          </div>

          {bookingsLoading ? (
            <div className="p-16 text-center text-stone-400">
              <div className="w-7 h-7 border-2 border-amber-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-sm">Loading platform reservations feed...</p>
            </div>
          ) : allBookings.length === 0 ? (
            <div className="p-16 text-center rounded-3xl bg-stone-900/50 border border-amber-500/15">
              <Calendar className="w-12 h-12 text-stone-600 mx-auto mb-3" />
              <h4 className="text-base font-bold text-stone-200 mb-1">No Bookings Recorded Yet</h4>
              <p className="text-xs text-stone-400 max-w-sm mx-auto">
                Once travelers book packages, they will stream here in real-time.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {allBookings.map((b) => (
                <div
                  key={b.id}
                  className="p-5 sm:p-6 rounded-3xl bg-stone-900/80 border border-amber-500/20 hover:border-amber-500/40 shadow-xl transition-all"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs font-bold text-amber-300">
                          {b.bookingReference || b.id}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            b.bookingStatus === 'confirmed'
                              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                              : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          }`}
                        >
                          {b.bookingStatus}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-stone-950 text-stone-300 border border-stone-800">
                          {b.package?.hotel || 'SAFAR Sanctuary'}
                        </span>
                      </div>

                      <h4 className="text-lg font-bold font-serif text-stone-100">
                        {b.guestName}
                      </h4>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-400 mt-1">
                        <span>Email: <b className="text-stone-300">{b.guestEmail}</b></span>
                        <span>•</span>
                        <span>Phone: <b className="text-stone-300">{b.guestPhone}</b></span>
                        <span>•</span>
                        <span>Suite: {b.roomType || 'Deluxe Luxury Suite'}</span>
                      </div>
                    </div>

                    <div className="text-left lg:text-right">
                      <span className="text-[10px] text-stone-500 uppercase tracking-wider block font-semibold">Tariff Settled</span>
                      <span className="text-xl font-bold font-mono text-amber-300 block">
                        ₹{b.totalPrice?.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono block">
                        UTR: {b.transactionId || 'Direct Settlement'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default SuperAdminCommandCenter;
