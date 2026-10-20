import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation, useQuery } from '@apollo/client';
import { 
  Building2, 
  Sparkles, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Lock, 
  Smartphone, 
  CreditCard, 
  QrCode, 
  MapPin, 
  Mail, 
  UserCheck, 
  AlertCircle,
  FileCheck,
  Globe,
  Upload,
  Trash2,
  Check,
  X,
  FileText,
  Eye,
  CheckCircle,
  HelpCircle,
  Shield,
  Maximize2
} from 'lucide-react';
import { REGISTER_HOTEL_PARTNER } from '../apollo/mutations';
import { GET_DESTINATIONS } from '../apollo/queries';
import { useAuth } from '../context/AuthContext';
import { verifyGSTIN, verifyManagerId } from '../utils/taxVerification';
import { verifyIFSC, verifyBankAccount, validateCustomQrImage } from '../utils/bankVerification';

export const PartnerRegister = () => {
  const navigate = useNavigate();
  const { setAuthSession } = useAuth();
  const { data: destData } = useQuery(GET_DESTINATIONS);

  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState({
    // Step 1: Property
    hotelName: '',
    destinationSlug: 'maldives',
    basePrice: 18000,
    description: '',
    hotelImage: '',
    roomImage: '',

    // Step 2: Verification
    businessLicense: '',
    managerIdType: 'Aadhaar Card / National ID',
    managerIdNumber: '',
    propertyWebsite: '',

    // Step 3: Verified Payout & Custom QR
    hotelUpiId: '',
    hotelAccountName: '',
    bankName: '',
    bankBranch: '',
    accountType: 'Current Account',
    accountNumber: '',
    confirmAccountNumber: '',
    ifscCode: '',
    hotelCustomQrImage: '',

    // Step 4: Manager Account
    managerName: '',
    managerEmail: '',
    managerPhone: '+91 ',
    password: '',
    confirmPassword: '',
  });

  const [gstDocPreview, setGstDocPreview] = useState('');
  const [managerIdDocPreview, setManagerIdDocPreview] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [registerPartner, { loading }] = useMutation(REGISTER_HOTEL_PARTNER);

  const gstVerification = verifyGSTIN(form.businessLicense, form.hotelName);
  const managerIdVerification = verifyManagerId(form.managerIdType, form.managerIdNumber);
  const ifscVerification = verifyIFSC(form.ifscCode);
  const bankVerification = verifyBankAccount({
    accountNumber: form.accountNumber,
    confirmAccountNumber: form.confirmAccountNumber,
    accountHolderName: form.hotelAccountName,
    hotelName: form.hotelName,
    ifscCode: form.ifscCode,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => {
      const next = {
        ...prev,
        [name]: name === 'basePrice' ? Number(value) : value,
      };
      if (name === 'ifscCode') {
        const lookup = verifyIFSC(value);
        if (lookup?.isValid) {
          next.bankName = lookup.bankName;
          next.bankBranch = lookup.branch;
        }
      }
      return next;
    });
  };

  const handleFileUpload = (e, type) => {
    const file = e.target.files?.[0];
    if (file) {
      if (type === 'customQr') {
        const validation = validateCustomQrImage(file);
        if (!validation.isValid) {
          setErrorMsg(validation.error);
          return;
        }
      } else if (file.size > 5 * 1024 * 1024) {
        setErrorMsg('Document file size must be under 5MB.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (type === 'gst') setGstDocPreview(reader.result);
        if (type === 'managerId') setManagerIdDocPreview(reader.result);
        if (type === 'customQr') {
          setForm(prev => ({ ...prev, hotelCustomQrImage: reader.result }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const validateStep = (step) => {
    setErrorMsg('');
    if (step === 1) {
      if (!form.hotelName.trim()) {
        setErrorMsg('Please enter your hotel or property name.');
        return false;
      }
      if (!form.destinationSlug) {
        setErrorMsg('Please select a destination.');
        return false;
      }
      if (!form.basePrice || form.basePrice < 1000) {
        setErrorMsg('Base price per night must be at least ₹1,000.');
        return false;
      }
    } else if (step === 2) {
      if (!form.businessLicense.trim()) {
        setErrorMsg('Please provide your GSTIN or Commercial Tourism Tax ID.');
        return false;
      }
      if (gstVerification?.status === 'invalid') {
        setErrorMsg('Invalid GSTIN structure. Must be a 15-character registered tax ID.');
        return false;
      }
      if (!form.managerIdNumber.trim()) {
        setErrorMsg('Please enter the Property Manager Government ID number.');
        return false;
      }
      if (!form.propertyWebsite.trim() || !form.propertyWebsite.includes('.')) {
        setErrorMsg('Please enter your official hotel website or Google Maps profile URL.');
        return false;
      }
    } else if (step === 3) {
      if (!form.hotelAccountName.trim()) {
        setErrorMsg('Zero Fraud Tolerance: Please provide the official legal beneficiary name on the bank account.');
        return false;
      }
      if (form.ifscCode) {
        const ifscCheck = verifyIFSC(form.ifscCode);
        if (!ifscCheck?.isValid) {
          setErrorMsg(ifscCheck?.message || 'Invalid IFSC Code. Enter 11-digit RBI registered IFSC (e.g. HDFC0001234).');
          return false;
        }
      }
      if (form.accountNumber) {
        if (!/^\d{9,18}$/.test(form.accountNumber.trim())) {
          setErrorMsg('Bank account number must be between 9 and 18 digits with no spaces or symbols.');
          return false;
        }
        if (form.confirmAccountNumber && form.confirmAccountNumber.trim() !== form.accountNumber.trim()) {
          setErrorMsg('Bank account numbers do not match. Please verify both entries.');
          return false;
        }
      }
      if (!form.hotelUpiId && !form.accountNumber && !form.hotelCustomQrImage) {
        setErrorMsg('Zero Fraud Tolerance: Please provide your verified bank account, UPI ID, or upload your hotel payment QR code.');
        return false;
      }
    } else if (step === 4) {
      if (!form.managerName.trim()) {
        setErrorMsg('Please enter the Property Manager full name.');
        return false;
      }
      if (!form.managerEmail.trim() || !form.managerEmail.includes('@')) {
        setErrorMsg('Please enter a valid manager email address.');
        return false;
      }
      if (!form.managerPhone.trim() || form.managerPhone.length < 10) {
        setErrorMsg('Please provide a valid WhatsApp number with country code (e.g. +91 98765 43210).');
        return false;
      }
      if (!form.password || form.password.length < 6) {
        setErrorMsg('Password must be at least 6 characters long.');
        return false;
      }
      if (form.password !== form.confirmPassword) {
        setErrorMsg('Passwords do not match.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handlePrev = () => {
    setErrorMsg('');
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    try {
      setErrorMsg('');
      const { data } = await registerPartner({
        variables: {
          input: {
            hotelName: form.hotelName.trim(),
            destinationSlug: form.destinationSlug,
            managerName: form.managerName.trim(),
            managerEmail: form.managerEmail.trim().toLowerCase(),
            managerPhone: form.managerPhone.trim(),
            password: form.password,
            businessLicense: form.businessLicense.trim().toUpperCase(),
            managerIdType: form.managerIdType,
            managerIdNumber: form.managerIdNumber.trim().toUpperCase(),
            propertyWebsite: form.propertyWebsite.trim(),
            hotelUpiId: form.hotelUpiId.trim() || undefined,
            hotelAccountName: form.hotelAccountName.trim() || form.hotelName.trim(),
            bankName: form.bankName.trim() || undefined,
            bankBranch: form.bankBranch.trim() || undefined,
            accountNumber: form.accountNumber.trim() || undefined,
            accountType: form.accountType || 'Current Account',
            ifscCode: form.ifscCode.trim().toUpperCase() || undefined,
            hotelCustomQrImage: form.hotelCustomQrImage || undefined,
            isBankVerified: Boolean(form.accountNumber && form.ifscCode),
            basePrice: Number(form.basePrice),
            description: form.description.trim() || undefined,
            hotelImage: form.hotelImage.trim() || undefined,
            roomImages: form.roomImage.trim() ? [form.roomImage.trim()] : undefined,
          },
        },
      });

      if (data?.registerHotelPartner?.token) {
        setAuthSession(data.registerHotelPartner.token, data.registerHotelPartner.user);
        navigate('/partner/dashboard', { replace: true });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to register property. Please verify your details.');
    }
  };

  const destinations = destData?.destinations || [
    { slug: 'maldives', name: 'Maldives' },
    { slug: 'switzerland', name: 'Switzerland' },
    { slug: 'sydney', name: 'Sydney, Australia' },
    { slug: 'bali', name: 'Bali, Indonesia' },
    { slug: 'dubai', name: 'Dubai, UAE' },
    { slug: 'paris', name: 'Paris, France' },
    { slug: 'tokyo', name: 'Tokyo, Japan' },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 font-sans pt-28 pb-20 px-4 sm:px-6 lg:px-8 selection:bg-amber-500 selection:text-stone-950">
      
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-amber-500/8 blur-[160px] rounded-full" />
      </div>

      <div className="relative max-w-3xl mx-auto">
        
        {/* Minimal Luxury Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight text-stone-100">
            List Your Hotel
          </h1>
          <p className="mt-2 text-stone-400 text-sm font-light">
            Direct guest reservations • Zero commissions • Decentralized instant payouts
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/partner/login"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-900 hover:bg-stone-850 border border-amber-500/30 text-amber-300 text-xs font-medium transition-all"
            >
              <span>Already a verified partner? Sign In Here</span>
              <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
            </Link>
          </div>
        </div>

        {/* Minimal Step Tracker */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-10 overflow-x-auto no-scrollbar py-1">
          {[
            { num: 1, label: 'Property' },
            { num: 2, label: 'Verification' },
            { num: 3, label: 'Settlement' },
            { num: 4, label: 'Access' },
          ].map((s, idx) => {
            const isActive = currentStep === s.num;
            const isDone = currentStep > s.num;
            return (
              <React.Fragment key={s.num}>
                <div
                  onClick={() => isDone && setCurrentStep(s.num)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 whitespace-nowrap ${
                    isActive
                      ? 'bg-amber-400 text-stone-950 font-bold shadow-md shadow-amber-400/20'
                      : isDone
                      ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-pointer hover:bg-emerald-500/25'
                      : 'bg-warm-900/40 text-stone-500 border border-stone-800'
                  }`}
                >
                  {isDone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <span>0{s.num}</span>}
                  <span>{s.label}</span>
                </div>
                {idx < 3 && (
                  <div className={`w-4 sm:w-8 h-px shrink-0 ${currentStep > s.num ? 'bg-emerald-500/40' : 'bg-stone-800'}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Error notification banner */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs sm:text-sm flex items-start gap-3 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Spacious Wizard Form Card */}
        <form onSubmit={handleSubmit} className="bg-warm-950/70 backdrop-blur-2xl border border-amber-500/20 rounded-3xl p-6 sm:p-12 shadow-2xl">
          
          {/* =========================================================================
              STEP 1: PROPERTY IDENTITY & IMAGERY
              ========================================================================= */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-2">
                  Hotel / Resort Name
                </label>
                <input
                  type="text"
                  name="hotelName"
                  value={form.hotelName}
                  onChange={handleChange}
                  placeholder="e.g. Grand Heritage Palace & Spa"
                  className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2">
                    Destination
                  </label>
                  <select
                    name="destinationSlug"
                    value={form.destinationSlug}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                  >
                    {destinations.map((d) => (
                      <option key={d.slug} value={d.slug} className="bg-warm-950 text-stone-100">
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2">
                    Nightly Baseline Tariff (₹)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-500 font-mono text-sm">₹</span>
                    <input
                      type="number"
                      name="basePrice"
                      min="1000"
                      value={form.basePrice}
                      onChange={handleChange}
                      className="w-full pl-9 pr-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 font-mono text-sm focus:outline-none focus:border-amber-400/80 transition-colors"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 mb-2">
                  Property Overview & Amenities
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Describe your villas, private pools, butler service, Michelin dining..."
                  className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-sm resize-none"
                />
              </div>

              {/* Verified Photography Inputs */}
              <div className="pt-4 border-t border-stone-800/80 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-2">
                      Hotel Facade / Exterior Photo URL
                    </label>
                    <input
                      type="url"
                      name="hotelImage"
                      value={form.hotelImage}
                      onChange={handleChange}
                      placeholder="https://... (Hotel cover image URL)"
                      className="w-full px-4 py-3 rounded-xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-xs"
                    />
                    {form.hotelImage && (
                      <div className="mt-2 h-24 rounded-xl overflow-hidden border border-amber-500/20 bg-warm-950">
                        <img
                          src={form.hotelImage}
                          alt="Hotel Preview"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-2">
                      Signature Suite Interior Photo URL
                    </label>
                    <input
                      type="url"
                      name="roomImage"
                      value={form.roomImage}
                      onChange={handleChange}
                      placeholder="https://... (Room interior image URL)"
                      className="w-full px-4 py-3 rounded-xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-xs"
                    />
                    {form.roomImage && (
                      <div className="mt-2 h-24 rounded-xl overflow-hidden border border-amber-500/20 bg-warm-950">
                        <img
                          src={form.roomImage}
                          alt="Room Preview"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              STEP 2: GOVERNMENT AUDIT & VERIFICATION (CLEAN & SPACIOUS)
              ========================================================================= */}
          {currentStep === 2 && (
            <div className="space-y-7 animate-in fade-in duration-300">
              
              {/* GSTIN / Tax ID */}
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center justify-between">
                  <span>Hospitality Tax ID / GSTIN</span>
                  {gstVerification?.status === 'verified' && (
                    <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Government Verified Active Taxpayer
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="businessLicense"
                    value={form.businessLicense}
                    onChange={handleChange}
                    placeholder="e.g. 27AACCR1234F1Z8"
                    className={`w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border text-stone-100 placeholder-stone-600 focus:outline-none transition-colors font-mono text-sm uppercase ${
                      gstVerification?.status === 'verified'
                        ? 'border-emerald-500/50 focus:border-emerald-400'
                        : gstVerification?.status === 'invalid'
                        ? 'border-rose-500/50 focus:border-rose-400'
                        : 'border-stone-800 focus:border-amber-400/80'
                    }`}
                    required
                  />
                  {gstVerification?.status === 'verified' && (
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                </div>

                {/* Instant Verification Feedback Card */}
                {gstVerification && gstVerification.status === 'verified' && (
                  <div className="mt-2.5 p-3.5 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs text-stone-300 flex items-center justify-between">
                    <div>
                      <span className="text-emerald-400 font-bold block">{gstVerification.legalTradeName}</span>
                      <span className="text-stone-400 text-[11px]">
                        State: {gstVerification.state} • PAN: {gstVerification.pan} • {gstVerification.entityType}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                      Active
                    </span>
                  </div>
                )}
                {gstVerification && gstVerification.status === 'invalid' && (
                  <p className="mt-1.5 text-xs text-rose-400 font-light">
                    {gstVerification.message}
                  </p>
                )}
              </div>

              {/* Manager Government ID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2">
                    Manager ID Proof Type
                  </label>
                  <select
                    name="managerIdType"
                    value={form.managerIdType}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                  >
                    <option value="Aadhaar Card / National ID">Aadhaar Card (12-Digit)</option>
                    <option value="Income Tax PAN">Permanent Account Number (PAN)</option>
                    <option value="Passport">International Passport</option>
                    <option value="Commercial Trade License">Commercial Trade License</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center justify-between">
                    <span>Manager Document Number</span>
                    {managerIdVerification?.status === 'valid' && (
                      <span className="text-[11px] text-emerald-400 font-medium">Valid Format</span>
                    )}
                  </label>
                  <input
                    type="text"
                    name="managerIdNumber"
                    value={form.managerIdNumber}
                    onChange={handleChange}
                    placeholder="e.g. 4829 1928 3920 or P1829482"
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors font-mono text-sm uppercase"
                    required
                  />
                  {managerIdVerification && managerIdVerification.status === 'valid' && (
                    <p className="mt-1 text-[11px] text-emerald-400 font-light flex items-center gap-1">
                      <Check className="w-3 h-3" /> {managerIdVerification.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Physical Document Proof Attachments (Clean Dropzones) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2">
                    Attach GST / Tax Certificate (Scan or Photo)
                  </label>
                  {gstDocPreview ? (
                    <div className="relative h-28 rounded-2xl overflow-hidden border border-emerald-500/40 bg-warm-950 p-2 flex items-center justify-between">
                      <img src={gstDocPreview} alt="GST Proof" className="h-full w-24 object-cover rounded-xl" />
                      <div className="flex-1 px-3">
                        <span className="text-xs text-emerald-400 font-bold block">Document Attached</span>
                        <span className="text-[10px] text-stone-400">Ready for concierge audit</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setGstDocPreview('')}
                        className="p-2 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="h-28 rounded-2xl border border-dashed border-stone-700 hover:border-amber-400/60 transition-colors bg-warm-900/40 flex flex-col items-center justify-center gap-1.5 cursor-pointer text-stone-400 hover:text-amber-300">
                      <Upload className="w-5 h-5" />
                      <span className="text-xs">Upload Certificate (JPG, PNG, PDF)</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => handleFileUpload(e, 'gst')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2">
                    Attach Manager ID Card (Photo Proof)
                  </label>
                  {managerIdDocPreview ? (
                    <div className="relative h-28 rounded-2xl overflow-hidden border border-emerald-500/40 bg-warm-950 p-2 flex items-center justify-between">
                      <img src={managerIdDocPreview} alt="Manager ID" className="h-full w-24 object-cover rounded-xl" />
                      <div className="flex-1 px-3">
                        <span className="text-xs text-emerald-400 font-bold block">ID Proof Attached</span>
                        <span className="text-[10px] text-stone-400">Ready for concierge audit</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setManagerIdDocPreview('')}
                        className="p-2 rounded-xl bg-rose-500/20 text-rose-300 hover:bg-rose-500/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <label className="h-28 rounded-2xl border border-dashed border-stone-700 hover:border-amber-400/60 transition-colors bg-warm-900/40 flex flex-col items-center justify-center gap-1.5 cursor-pointer text-stone-400 hover:text-amber-300">
                      <Upload className="w-5 h-5" />
                      <span className="text-xs">Upload ID Card Photo</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        onChange={(e) => handleFileUpload(e, 'managerId')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Official Hotel Website */}
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-2">
                  Official Hotel Website or Google Maps Profile
                </label>
                <input
                  type="url"
                  name="propertyWebsite"
                  value={form.propertyWebsite}
                  onChange={handleChange}
                  placeholder="https://www.yourluxuryresort.com or https://maps.google.com/..."
                  className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors font-mono text-sm"
                  required
                />
              </div>
            </div>
          )}

          {/* =========================================================================
              STEP 3: DIRECT PAYOUTS & ZERO-FRAUD SETTLEMENT
              ========================================================================= */}
          {currentStep === 3 && (
            <div className="space-y-7 animate-in fade-in duration-300">
              
              {/* Card 1: Official Hotel Payment QR Code Upload */}
              <div className="p-6 rounded-3xl bg-warm-900/60 border border-amber-500/25 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block flex items-center gap-2">
                      <QrCode className="w-4 h-4 text-amber-400" />
                      Hotel's Standalone Payment QR Code
                    </span>
                    <span className="text-[11px] text-stone-400 mt-0.5 block">
                      Upload your official GPay / PhonePe / Paytm / Bank QR code. Guests can scan it directly.
                    </span>
                  </div>
                  {form.hotelCustomQrImage && (
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-emerald-400" />
                      Crisp QR Verified
                    </span>
                  )}
                </div>

                {form.hotelCustomQrImage ? (
                  <div className="p-4 rounded-2xl bg-warm-950/80 border border-emerald-500/30 flex flex-col sm:flex-row items-center gap-5">
                    {/* High-contrast container for 100% scanning clarity */}
                    <div className="relative p-2.5 bg-white rounded-2xl shadow-xl flex-shrink-0 border border-stone-200">
                      <img
                        src={form.hotelCustomQrImage}
                        alt="Uploaded Hotel Payment QR"
                        className="w-36 h-36 object-contain rounded-xl"
                      />
                    </div>
                    <div className="flex-1 text-center sm:text-left space-y-2">
                      <div>
                        <h4 className="text-sm font-bold text-stone-100 flex items-center justify-center sm:justify-start gap-1.5">
                          <span>Official Hotel Settlement QR</span>
                          <Check className="w-4 h-4 text-emerald-400" />
                        </h4>
                        <p className="text-xs text-stone-400 mt-1">
                          This exact QR code will be presented to guests in the payment modal upon reservation. Zero commissions deducted.
                        </p>
                      </div>
                      <div className="flex items-center justify-center sm:justify-start gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => setForm(prev => ({ ...prev, hotelCustomQrImage: '' }))}
                          className="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove & Upload Another</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-stone-700 hover:border-amber-400/60 transition-colors bg-warm-950/50 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer group text-center">
                    <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-105 transition-transform">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-stone-200 block">
                        Upload Hotel Payment QR Code Photo
                      </span>
                      <span className="text-xs text-stone-400 block mt-0.5">
                        Supported: PNG, JPG, JPEG, WEBP, SVG (Max 5MB) • Crisp & Clear
                      </span>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, 'customQr')}
                      className="hidden"
                    />
                  </label>
                )}
              </div>

              {/* Card 2: Verified Commercial Bank Account (Zero Fraud Tolerance) */}
              <div className="p-6 rounded-3xl bg-warm-900/60 border border-amber-500/25 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                  <div>
                    <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-amber-400" />
                      Verified Commercial Bank Account
                    </span>
                    <span className="text-[11px] text-stone-400 mt-0.5 block">
                      Direct NEFT / RTGS / IMPS wire settlement to your hotel's registered entity.
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-mono uppercase">
                    Zero Fraud Policy
                  </span>
                </div>

                {/* Account Holder Name */}
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center justify-between">
                    <span>Legal Beneficiary Account Holder Name</span>
                    {bankVerification?.nameMatchConfidence === 'high' && (
                      <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Matched to Property Entity
                      </span>
                    )}
                  </label>
                  <input
                    type="text"
                    name="hotelAccountName"
                    value={form.hotelAccountName}
                    onChange={handleChange}
                    placeholder="e.g. Taj Lake Palace Escapes Ltd"
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                    required
                  />
                  {bankVerification?.warnings?.length > 0 && form.hotelAccountName && (
                    <p className="mt-1 text-[11px] text-amber-400/90 font-light flex items-center gap-1">
                      <AlertCircle className="w-3 h-3 flex-shrink-0" />
                      <span>{bankVerification.warnings[0]}</span>
                    </p>
                  )}
                </div>

                {/* Account Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-2">
                      Account Classification
                    </label>
                    <select
                      name="accountType"
                      value={form.accountType}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                    >
                      <option value="Current Account">Commercial Current Account</option>
                      <option value="Escrow Account">Escrow / Trust Settlement Account</option>
                      <option value="Corporate Account">Corporate Treasury Account</option>
                    </select>
                  </div>

                  {/* IFSC Code with Auto RBI Lookup */}
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center justify-between">
                      <span>RBI IFSC Code</span>
                      {ifscVerification?.isValid && (
                        <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> RBI Verified
                        </span>
                      )}
                    </label>
                    <input
                      type="text"
                      name="ifscCode"
                      value={form.ifscCode}
                      onChange={handleChange}
                      placeholder="e.g. HDFC0001234 or SBIN0000300"
                      className={`w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border text-stone-100 placeholder-stone-600 focus:outline-none transition-colors font-mono text-sm uppercase ${
                        ifscVerification?.isValid
                          ? 'border-emerald-500/50 focus:border-emerald-400'
                          : ifscVerification?.status === 'invalid'
                          ? 'border-rose-500/50 focus:border-rose-400'
                          : 'border-stone-800 focus:border-amber-400/80'
                      }`}
                      required
                    />
                  </div>
                </div>

                {/* Live IFSC Result Card */}
                {ifscVerification?.isValid && (
                  <div className="p-3.5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-xs flex items-center justify-between">
                    <div>
                      <span className="text-emerald-400 font-bold block">{ifscVerification.bankName}</span>
                      <span className="text-stone-400 text-[11px]">
                        Branch: {ifscVerification.branch} • {ifscVerification.category}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                      Active RTGS/NEFT
                    </span>
                  </div>
                )}
                {ifscVerification?.status === 'invalid' && (
                  <p className="text-xs text-rose-400 font-light flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {ifscVerification.message}
                  </p>
                )}

                {/* Account Number & Confirm Account Number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-2">
                      Account Number (9-18 Digits)
                    </label>
                    <input
                      type="text"
                      name="accountNumber"
                      value={form.accountNumber}
                      onChange={handleChange}
                      placeholder="e.g. 50200089123456"
                      className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors font-mono text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center justify-between">
                      <span>Confirm Account Number</span>
                      {form.confirmAccountNumber && form.accountNumber === form.confirmAccountNumber && (
                        <span className="text-[11px] text-emerald-400 font-medium">Matched</span>
                      )}
                    </label>
                    <input
                      type="text"
                      name="confirmAccountNumber"
                      value={form.confirmAccountNumber}
                      onChange={handleChange}
                      placeholder="Re-enter to confirm"
                      className={`w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border text-stone-100 placeholder-stone-600 focus:outline-none transition-colors font-mono text-sm ${
                        form.confirmAccountNumber && form.accountNumber !== form.confirmAccountNumber
                          ? 'border-rose-500/50 focus:border-rose-400'
                          : 'border-stone-800 focus:border-amber-400/80'
                      }`}
                      required
                    />
                  </div>
                </div>

                {/* UPI VPA (Optional / Additional) */}
                <div className="pt-2 border-t border-stone-800">
                  <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center justify-between">
                    <span>Hotel UPI ID (Virtual Payment Address)</span>
                    <span className="text-[10px] text-stone-400">For direct UPI intent links</span>
                  </label>
                  <input
                    type="text"
                    name="hotelUpiId"
                    value={form.hotelUpiId}
                    onChange={handleChange}
                    placeholder="e.g. tajpalace.udaipur@icici or 9820012345@upi"
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors font-mono text-sm"
                  />
                </div>
              </div>

            </div>
          )}

          {/* =========================================================================
              STEP 4: MANAGER ACCESS & NOTIFICATIONS
              ========================================================================= */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <div>
                <label className="block text-xs font-medium text-stone-300 mb-2">
                  Property Manager Full Name
                </label>
                <input
                  type="text"
                  name="managerName"
                  value={form.managerName}
                  onChange={handleChange}
                  placeholder="e.g. Rajesh Khurana"
                  className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                    WhatsApp Number (Reservation Alerts)
                  </label>
                  <input
                    type="text"
                    name="managerPhone"
                    value={form.managerPhone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors font-mono text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    Manager Login Email
                  </label>
                  <input
                    type="email"
                    name="managerEmail"
                    value={form.managerEmail}
                    onChange={handleChange}
                    placeholder="manager@hotel.com"
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="At least 6 characters"
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-2 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Re-type password"
                    className="w-full px-4 py-3.5 rounded-2xl bg-warm-900/80 border border-stone-800 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400/80 transition-colors text-sm"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {/* Action Navigation Buttons */}
          <div className="mt-10 pt-6 border-t border-stone-800/80 flex items-center justify-between">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="px-6 py-3 rounded-xl text-stone-400 hover:text-stone-100 hover:bg-warm-900 border border-stone-800 text-xs font-medium transition-all cursor-pointer"
              >
                Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="px-7 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={loading}
                className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-stone-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/25 transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Registering Property...</span>
                ) : (
                  <>
                    <span>Submit & Open Manager Portal</span>
                    <Sparkles className="w-4 h-4" />
                  </>
                )}
              </button>
            )}
          </div>
        </form>

        {/* Existing Partner Portal Access Link */}
        <div className="mt-8 text-center text-xs text-stone-400 font-light">
          Already a verified partner?{' '}
          <Link to="/partner/login" className="text-amber-400 hover:underline font-semibold">
            Log in to Manager Portal →
          </Link>
        </div>
      </div>
    </div>
  );
};
