import mongoose from 'mongoose';

const packageSchema = new mongoose.Schema({
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: true,
  },
  destinationSlug: {
    type: String,
    required: true,
  },
  packageName: {
    type: String,
    required: true,
    trim: true,
  },
  title: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  price: {
    type: Number,
    required: true,
  },
  days: {
    type: Number,
    required: true,
  },
  nights: {
    type: Number,
    required: true,
  },
  hotel: {
    type: String,
    required: true,
  },
  managerName: {
    type: String,
    default: '',
  },
  managerEmail: {
    type: String,
    default: '',
  },
  managerPhone: {
    type: String,
    default: '', // WhatsApp phone number for instant booking alerts
  },
  partnerStatus: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'delisted'],
    default: 'approved',
  },
  verificationDetails: {
    businessLicense: { type: String, default: '' },
    managerIdType: { type: String, default: 'Govt ID / Passport' },
    managerIdNumber: { type: String, default: '' },
    propertyWebsite: { type: String, default: '' },
    submittedAt: { type: Date, default: Date.now },
    verifiedAt: { type: Date },
    verifiedBy: { type: String },
    rejectionReason: { type: String },
  },
  paymentConfig: {
    paymentType: {
      type: String,
      enum: ['upi', 'bank_transfer', 'both'],
      default: 'both',
    },
    hotelUpiId: {
      type: String,
      default: '9372392924@fam',
    },
    hotelAccountName: {
      type: String,
      default: 'SAFAR Luxury Escapes',
    },
    bankName: {
      type: String,
      default: 'HDFC Bank',
    },
    accountNumber: {
      type: String,
      default: '',
    },
    ifscCode: {
      type: String,
      default: '',
    },
    bankBranch: {
      type: String,
      default: '',
    },
    accountType: {
      type: String,
      enum: ['Current Account', 'Savings Account', 'Escrow Account'],
      default: 'Current Account',
    },
    qrImageUrl: {
      type: String,
      default: '',
    },
    hotelCustomQrImage: {
      type: String,
      default: '',
    },
    isBankVerified: {
      type: Boolean,
      default: true,
    },
  },
  images: [{
    type: String,
  }],
  inclusions: [{
    type: String,
  }],
  roomOptions: [{
    type: { type: String },
    priceMultiplier: { type: Number, default: 1 },
    features: [{ type: String }],
    availableCount: { type: Number, default: 5 },
    isSoldOut: { type: Boolean, default: false },
  }],
  rating: {
    type: Number,
    default: 0,
  },
}, {
  timestamps: true,
});

export const Package = mongoose.model('Package', packageSchema);
