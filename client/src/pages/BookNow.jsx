import React, { useState } from 'react';
import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@apollo/client';
import { GET_PACKAGE } from '../apollo/queries';
import { CREATE_BOOKING_MUTATION } from '../apollo/mutations';
import { useAuth } from '../context/AuthContext';
import {
  Calendar, Users, Building, ShieldCheck, CreditCard,
  CheckCircle, ArrowRight, ArrowLeft, AlertCircle, Tag,
  Coffee, Sparkles, Check, Info, HeartHandshake, Luggage, QrCode
} from 'lucide-react';
import { FamPayModal } from '../components/FamPayModal';

export const BookNow = () => {
  const { packageId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const roomTypeParam = searchParams.get('roomType') || 'Standard Luxury Suite';
  const priceParam = Number(searchParams.get('price')) || 0;

  const { data, loading: pkgLoading } = useQuery(GET_PACKAGE, {
    variables: { id: packageId },
  });

  const [createBooking, { loading: bookingLoading }] = useMutation(CREATE_BOOKING_MUTATION);
  const [showFamPayModal, setShowFamPayModal] = useState(false);

  // Meal Plan State
  const [mealPlan, setMealPlan] = useState('breakfast'); // 'room_only', 'breakfast', 'all_inclusive'
  const mealPlanAddons = {
    room_only: { name: 'Room Only', price: 0, desc: 'Base stay rate with complimentary morning espresso' },
    breakfast: { name: 'Breakfast Included (CP)', price: 1500, desc: 'Daily gourmet international breakfast buffet' },
    all_inclusive: { name: 'SAFAR Luxe All-Inclusive', price: 4500, desc: 'All meals + high tea + sunset cocktails + airport sedan pickup' },
  };

  // Travel Protection Addon
  const [insuranceSelected, setInsuranceSelected] = useState(true);

  // Promo Code State
  const [promoCodeInput, setPromoCodeInput] = useState('SAFAR100');
  const [appliedPromo, setAppliedPromo] = useState('SAFAR100');
  const [promoDiscountAmount, setPromoDiscountAmount] = useState(3500);
  const [promoMessage, setPromoMessage] = useState('SAFAR100 Applied: ₹3,500 instant discount deducted!');
  const [promoError, setPromoError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    title: 'Mr',
    guestName: user?.name || '',
    guestEmail: user?.email || '',
    guestPhone: user?.phone || '+91 98765 43210',
    address: 'Connaught Place',
    city: 'New Delhi',
    country: 'India',
    checkIn: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    checkOut: new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0],
    guests: 2,
    rooms: 1,
    idType: 'Aadhar Card',
    idNumber: '4567 8901 2345',
    paymentMethod: 'FamPay UPI',
    payOption: 'pay_now', // 'pay_now' or 'pay_later'
    specialRequests: ['King Bed / High Floor', 'Airport Sedan Transfer'],
  });

  const [formError, setFormError] = useState('');

  const pkg = data?.package;
  const basePrice = priceParam || pkg?.price || 25000;
  const mealFee = (mealPlanAddons[mealPlan]?.price || 0) * formData.rooms;
  const insuranceFee = insuranceSelected ? 499 * formData.guests : 0;
  const rawSubtotal = (basePrice * formData.rooms) + mealFee + insuranceFee;
  const discount = Math.min(rawSubtotal - 1000, promoDiscountAmount);
  const taxesGst = Math.round((rawSubtotal - discount) * 0.18);
  const totalPrice = Math.max(1000, rawSubtotal - discount + taxesGst);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' || name === 'rooms' ? Number(value) : value,
    }));
  };

  const handleApplyPromo = (e) => {
    e?.preventDefault();
    setPromoError('');
    setPromoMessage('');
    const code = promoCodeInput.trim().toUpperCase();

    if (code === 'SAFAR100' || code === 'TRAVEL100' || code === 'LUXE100') {
      setAppliedPromo('SAFAR100');
      setPromoDiscountAmount(3500);
      setPromoMessage('SAFAR100 applied! ₹3,500 instant luxury discount!');
    } else if (code === 'HDFCLUXURY') {
      setAppliedPromo('HDFCLUXURY');
      setPromoDiscountAmount(5000);
      setPromoMessage('HDFCLUXURY applied! ₹5,000 instant bank discount!');
    } else if (code === 'WELCOMEVIP') {
      setAppliedPromo('WELCOMEVIP');
      setPromoDiscountAmount(2000);
      setPromoMessage('WELCOMEVIP applied! ₹2,000 welcome discount!');
    } else {
      setPromoError('Invalid coupon code. Try SAFAR100 or HDFCLUXURY.');
    }
  };

  const toggleSpecialRequest = (req) => {
    setFormData((prev) => {
      const exists = prev.specialRequests.includes(req);
      return {
        ...prev,
        specialRequests: exists
          ? prev.specialRequests.filter((r) => r !== req)
          : [...prev.specialRequests, req],
      };
    });
  };

  const handleBookingSubmit = async (paymentDetails = null) => {
    try {
      const res = await createBooking({
        variables: {
          input: {
            packageId,
            guestName: `${formData.title} ${formData.guestName}`,
            guestEmail: formData.guestEmail,
            guestPhone: formData.guestPhone,
            address: formData.address,
            city: formData.city,
            country: formData.country,
            checkIn: formData.checkIn,
            checkOut: formData.checkOut,
            guests: formData.guests,
            rooms: formData.rooms,
            roomType: `${roomTypeParam} (${mealPlanAddons[mealPlan].name})`,
            idType: formData.idType,
            idNumber: formData.idNumber,
            paymentMethod: paymentDetails?.paymentMethod || (formData.payOption === 'pay_later' ? 'Cash on Arrival' : formData.paymentMethod),
            transactionId: paymentDetails?.transactionId || '',
            totalPrice,
            specialRequests: Array.isArray(formData.specialRequests) ? formData.specialRequests.join(', ') : (formData.specialRequests || ''),
          },
        },
      });

      if (res?.data?.createBooking?.id) {
        navigate(`/invoice/${res.data.createBooking.id}`);
      }
    } catch (err) {
      console.error('Booking submission error:', err);
      setFormError(err.message || 'Booking submission failed. Please try again.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.guestName || !formData.guestEmail || !formData.guestPhone) {
      setFormError('Please fill in all mandatory guest details.');
      return;
    }

    // Open FamPay UPI QR & Animated Tickmark modal for instant payment
    if (formData.payOption === 'pay_now' || formData.paymentMethod === 'FamPay UPI' || formData.paymentMethod === 'UPI') {
      setShowFamPayModal(true);
      return;
    }

    // Direct submission for Pay on Arrival / Pay Later
    handleBookingSubmit();
  };

  if (pkgLoading) {
    return (
      <div className="min-h-screen bg-warm-950 flex items-center justify-center text-amber-400">
        <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-offwhite-50 text-stone-900 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Breadcrumb & Trust Badge */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            to={`/packages/${packageId}`}
            className="inline-flex items-center gap-1.5 text-sm text-amber-700 hover:text-amber-800 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Package Details
          </Link>
          <div className="flex items-center gap-2 text-xs bg-[#E7B15B]/15 text-[#C58A35] border border-[#E7B15B]/35 px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#C58A35]" /> SAFAR Luxe Certified • 100% Verified Stay
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT 8 COLUMNS: Booking Steps */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Property & Stay Header Banner */}
            <div className="p-6 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                <div>
                  <span className="text-[11px] font-bold text-amber-700 uppercase tracking-widest">
                    Selected Luxury Experience
                  </span>
                  <h1 className="text-xl sm:text-2xl font-black text-stone-900 mt-1">
                    {pkg?.packageName || '5-Star Luxury Escape'}
                  </h1>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {roomTypeParam} • {formData.rooms} Room • {formData.guests} Guests
                  </p>
                </div>
                <div className="text-right sm:border-l sm:border-stone-100 sm:pl-6">
                  <div className="text-xs text-stone-500">Rating & Reviews</div>
                  <div className="text-lg font-black text-amber-600 font-mono">4.9 / 5.0</div>
                  <span className="text-[10px] text-emerald-700 font-bold uppercase">Superb (1,240+ reviews)</span>
                </div>
              </div>

              {/* Free Cancellation Banner */}
              <div className="mt-4 flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                <CheckCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>FREE CANCELLATION until 24 hours before check-in. Instant 100% refund guaranteed.</span>
              </div>
            </div>

            {/* Step 1: Select Meal Plan */}
            <div className="p-6 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
              <h2 className="text-lg font-extrabold text-stone-900 mb-3 flex items-center gap-2">
                <Coffee className="w-5 h-5 text-amber-600" />
                Step 1: Choose Your Dining & Meal Plan
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {Object.entries(mealPlanAddons).map(([key, item]) => (
                  <div
                    key={key}
                    onClick={() => setMealPlan(key)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative ${
                      mealPlan === key
                        ? 'bg-amber-50/80 border-amber-500 text-stone-900 shadow-sm ring-1 ring-amber-500'
                        : 'bg-offwhite-100 border-stone-200 text-stone-700 hover:border-amber-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider">{item.name}</span>
                      {mealPlan === key && (
                        <div className="w-4 h-4 rounded-full bg-amber-500 text-white flex items-center justify-center text-[10px] font-black">
                          ✓
                        </div>
                      )}
                    </div>
                    <div className="text-sm font-black text-amber-700 font-mono mb-1">
                      {item.price === 0 ? 'Included' : `+ ₹${item.price.toLocaleString()} / room`}
                    </div>
                    <p className="text-[11px] text-stone-600 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Traveler Information Form */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-stone-100">
                <h2 className="text-lg font-extrabold text-stone-900 flex items-center gap-2">
                  <Users className="w-5 h-5 text-amber-600" />
                  Step 2: Primary Guest & Traveler Details
                </h2>
                <span className="text-xs text-stone-500 font-mono">Fields with * are mandatory</span>
              </div>

              {formError && (
                <div className="p-4 mb-6 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-600 flex-shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <form id="booking-form" onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name & Contact Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  {/* Title */}
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Title
                    </label>
                    <select
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      className="w-full px-3 py-3 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500"
                    >
                      <option value="Mr">Mr.</option>
                      <option value="Mrs">Mrs.</option>
                      <option value="Ms">Ms.</option>
                      <option value="Dr">Dr.</option>
                    </select>
                  </div>

                  {/* Full Name */}
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="guestName"
                      required
                      placeholder="e.g. Atharva Sharma"
                      value={formData.guestName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500 placeholder-stone-400"
                    />
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-5">
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="guestEmail"
                      required
                      placeholder="e.g. atharva@example.com"
                      value={formData.guestEmail}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500 placeholder-stone-400"
                    />
                  </div>

                  {/* Phone */}
                  <div className="sm:col-span-6">
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Mobile Phone (for Instant Booking SMS & WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      name="guestPhone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.guestPhone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500 font-mono placeholder-stone-400"
                    />
                  </div>

                  {/* City */}
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>

                  {/* Country */}
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                      Country
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Travel Schedule & Rooms Grid */}
                <div className="pt-4 border-t border-stone-100">
                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Check-In Date *
                      </label>
                      <input
                        type="date"
                        name="checkIn"
                        required
                        value={formData.checkIn}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500 [color-scheme:light]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Check-Out Date *
                      </label>
                      <input
                        type="date"
                        name="checkOut"
                        required
                        value={formData.checkOut}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500 [color-scheme:light]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Guests
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500"
                      >
                        {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Rooms / Suites
                      </label>
                      <select
                        name="rooms"
                        value={formData.rooms}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-sm focus:outline-none focus:border-amber-500"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Room' : 'Rooms'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Special Requests Checkboxes */}
                <div className="pt-4 border-t border-stone-100">
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Special Requests (Complimentary on TRAVEL100 Luxe)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      'King Bed / High Floor',
                      'Airport Sedan Transfer',
                      'Late Checkout up to 2:00 PM',
                      'Honeymoon / Anniversary Flower Bouquet',
                      'Smoking / Non-Smoking Preference',
                      'Silent Room away from Elevator',
                    ].map((req) => {
                      const checked = formData.specialRequests.includes(req);
                      return (
                        <button
                          key={req}
                          type="button"
                          onClick={() => toggleSpecialRequest(req)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-left transition-all ${
                            checked
                              ? 'bg-amber-50 text-amber-900 border border-amber-400'
                              : 'bg-offwhite-100 text-stone-600 border border-stone-200 hover:border-amber-300'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded flex items-center justify-center text-[10px] font-bold ${
                            checked ? 'bg-amber-500 text-white' : 'border border-stone-400'
                          }`}>
                            {checked ? '✓' : ''}
                          </div>
                          <span>{req}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Travel Protection Addon */}
                <div className="pt-4 border-t border-stone-100">
                  <div
                    onClick={() => setInsuranceSelected(!insuranceSelected)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      insuranceSelected
                        ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                        : 'bg-offwhite-100 border-stone-200 text-stone-600'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded flex items-center justify-center font-bold text-xs ${
                        insuranceSelected ? 'bg-emerald-600 text-white' : 'border border-stone-400'
                      }`}>
                        {insuranceSelected ? '✓' : ''}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-stone-900 flex items-center gap-2">
                          <Luggage className="w-4 h-4 text-emerald-600" />
                          <span>SAFAR Comprehensive Trip Protection & Medical Coverage</span>
                          <span className="text-[10px] bg-emerald-100 px-2 py-0.5 rounded-full text-emerald-800 border border-emerald-200 font-semibold">
                            Recommended
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 mt-0.5">
                          Covers flight delays, medical emergencies up to ₹5,00,000, and lost luggage.
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-bold text-amber-700 font-mono">+ ₹{499 * formData.guests}</div>
                      <span className="text-[10px] text-stone-500">₹499 / traveler</span>
                    </div>
                  </div>
                </div>

                {/* Payment Options */}
                <div className="pt-4 border-t border-stone-100">
                  <h3 className="text-xs font-bold text-stone-700 uppercase tracking-wider mb-3">
                    Payment Flexibility & Method
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                    <div
                      onClick={() => setFormData((p) => ({ ...p, payOption: 'pay_now' }))}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        formData.payOption === 'pay_now'
                          ? 'bg-amber-50 border-amber-500 text-stone-900 ring-1 ring-amber-500'
                          : 'bg-offwhite-100 border-stone-200 text-stone-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold">Pay Full Amount Now</span>
                        {formData.payOption === 'pay_now' && <span className="text-amber-600 font-bold">●</span>}
                      </div>
                      <p className="text-xs text-stone-600">
                        Instant confirmed digital voucher + bonus 5% hotel dining voucher.
                      </p>
                    </div>

                    <div
                      onClick={() => setFormData((p) => ({ ...p, payOption: 'pay_later' }))}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                        formData.payOption === 'pay_later'
                          ? 'bg-amber-50 border-amber-500 text-stone-900 ring-1 ring-amber-500'
                          : 'bg-offwhite-100 border-stone-200 text-stone-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-bold">Book with ₹0 Deposit</span>
                        {formData.payOption === 'pay_later' && <span className="text-amber-600 font-bold">●</span>}
                      </div>
                      <p className="text-xs text-stone-600">
                        Lock in price today. Pay at the hotel check-in desk upon arrival.
                      </p>
                    </div>
                  </div>

                  {/* Payment Instrument Dropdown */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Govt ID Verification
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <select
                          name="idType"
                          value={formData.idType}
                          onChange={handleChange}
                          className="px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-amber-500"
                        >
                          <option value="Aadhar Card">Aadhar Card</option>
                          <option value="Passport">Passport</option>
                          <option value="Voter ID">Voter ID</option>
                        </select>
                        <input
                          type="text"
                          name="idNumber"
                          value={formData.idNumber}
                          onChange={handleChange}
                          placeholder="ID Number"
                          className="px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                        Selected Payment Channel
                      </label>
                      <select
                        name="paymentMethod"
                        value={formData.paymentMethod}
                        onChange={handleChange}
                        className="w-full px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-xs focus:outline-none focus:border-amber-500 font-medium"
                      >
                        <option value="FamPay UPI">⭐ Instant FamPay UPI (9372392924@fam - QR & Apps)</option>
                        <option value="UPI">Google Pay / PhonePe / Paytm / BHIM</option>
                        <option value="Card">Credit / Debit Card (Visa, MasterCard, Amex)</option>
                        <option value="Net Banking">Net Banking (HDFC, ICICI, SBI, Axis)</option>
                        <option value="Cash on Arrival">Pay at Luxury Desk Upon Arrival</option>
                      </select>
                      {formData.payOption === 'pay_now' && (
                        <div className="mt-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between text-xs text-stone-800">
                          <span className="flex items-center gap-1.5 font-bold text-amber-800">
                            <QrCode className="w-3.5 h-3.5 text-amber-600" />
                            Live FamPay QR Ready
                          </span>
                          <span className="font-mono text-[11px] font-black text-amber-900 bg-amber-100/80 px-2 py-0.5 rounded-md border border-amber-300">
                            9372392924@fam
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

              </form>
            </div>
          </div>

          {/* RIGHT 4 COLUMNS: Sticky Fare Summary & Coupon Bar */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Promo Codes Box */}
            <div className="p-6 rounded-3xl bg-white border border-amber-500/25 shadow-md shadow-amber-900/5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-amber-700 mb-3 flex items-center gap-2">
                <Tag className="w-4 h-4 text-amber-600" /> Apply Promo Code / Bank Offer
              </h3>
              
              <form onSubmit={handleApplyPromo} className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={promoCodeInput}
                  onChange={(e) => setPromoCodeInput(e.target.value)}
                  placeholder="Enter Coupon Code"
                  className="w-full px-3 py-2.5 rounded-xl bg-offwhite-100 border border-stone-200 text-stone-900 text-xs font-mono font-bold uppercase focus:outline-none focus:border-amber-500 placeholder-stone-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  Apply
                </button>
              </form>

              {promoMessage && (
                <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center gap-2 font-medium">
                  <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>{promoMessage}</span>
                </div>
              )}

              {promoError && (
                <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-300 text-rose-700 text-xs font-medium">
                  {promoError}
                </div>
              )}

              <div className="mt-3 pt-3 border-t border-stone-100 space-y-1.5 text-[11px] text-stone-600">
                <div className="flex justify-between items-center cursor-pointer hover:text-amber-700"
                     onClick={() => { setPromoCodeInput('SAFAR100'); handleApplyPromo(); }}>
                  <span>Code: <b className="text-amber-700 font-mono">SAFAR100</b> (₹3,500 Off)</span>
                  <span className="text-amber-600 font-bold underline">Tap to Apply</span>
                </div>
                <div className="flex justify-between items-center cursor-pointer hover:text-amber-700"
                     onClick={() => { setPromoCodeInput('HDFCLUXURY'); handleApplyPromo(); }}>
                  <span>Code: <b className="text-amber-700 font-mono">HDFCLUXURY</b> (₹5,000 Off)</span>
                  <span className="text-amber-600 font-bold underline">Tap to Apply</span>
                </div>
              </div>
            </div>

            {/* Sticky Fare Breakdown Card */}
            <div className="p-6 rounded-3xl bg-white border border-amber-500/30 shadow-xl shadow-amber-900/10 sticky top-28">
              <h3 className="text-base font-extrabold text-stone-900 mb-4 pb-3 border-b border-stone-100 flex items-center justify-between">
                <span>Fare Breakdown</span>
                <span className="text-xs text-stone-500 font-normal">{formData.rooms} Room • {formData.guests} Guests</span>
              </h3>

              <div className="space-y-3 pb-4 mb-4 border-b border-stone-100 text-xs">
                <div className="flex justify-between text-stone-600">
                  <span>Base Package Rate ({formData.rooms} {formData.rooms === 1 ? 'room' : 'rooms'})</span>
                  <span className="font-semibold text-stone-900">₹{(basePrice * formData.rooms).toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-stone-600">
                  <span>Room Type</span>
                  <span className="font-semibold text-amber-800 truncate max-w-[170px] text-right">{roomTypeParam}</span>
                </div>

                <div className="flex justify-between text-stone-600">
                  <span>Dining Plan</span>
                  <span className="font-semibold text-stone-900">
                    {mealFee === 0 ? 'Included' : `+ ₹${mealFee.toLocaleString()}`}
                  </span>
                </div>

                {insuranceSelected && (
                  <div className="flex justify-between text-stone-600">
                    <span>Trip Medical Protection</span>
                    <span className="font-semibold text-stone-900">+ ₹{insuranceFee.toLocaleString()}</span>
                  </div>
                )}

                {discount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Promo Coupon Discount ({appliedPromo})</span>
                    <span>- ₹{discount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between text-stone-500">
                  <span>Taxes & GST (18%)</span>
                  <span className="font-semibold text-stone-700">₹{taxesGst.toLocaleString()}</span>
                </div>
              </div>

              {/* Total Payable */}
              <div className="flex justify-between items-baseline mb-6">
                <div>
                  <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block">Total Payable</span>
                  <span className="text-[10px] text-stone-500">All inclusive of taxes & fees</span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-amber-600 font-mono">
                    ₹{totalPrice.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                form="booking-form"
                disabled={bookingLoading}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer"
              >
                {bookingLoading ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>
                      {formData.payOption === 'pay_later'
                        ? 'Submit VIP Request (₹0 Deposit)'
                        : `Submit Booking Request (₹${totalPrice.toLocaleString()})`}
                    </span>
                    <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                  </>
                )}
              </button>

              {/* Trust badges */}
              <div className="mt-4 pt-4 border-t border-stone-100 space-y-2 text-[11px] text-stone-500">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" />
                  <span>Verified Booking Reference Issued Instantly</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                  <span>Zero upfront credit card risk • Pay at Luxury Desk upon arrival</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* FamPay Live UPI QR & Animated Tickmark Confirmation Modal */}
      <FamPayModal
        isOpen={showFamPayModal}
        onClose={() => setShowFamPayModal(false)}
        totalPrice={totalPrice}
        packageName={pkg?.packageName || 'VIP Luxury Escapes Package'}
        guestName={`${formData.title} ${formData.guestName}`}
        onPaymentSuccess={(paymentDetails) => {
          setShowFamPayModal(false);
          handleBookingSubmit(paymentDetails);
        }}
      />
    </div>
  );
};
