import mongoose from 'mongoose';

const paymentSessionSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  upiId: {
    type: String,
    default: '9372392924@fam',
  },
  packageName: {
    type: String,
    default: '',
  },
  guestName: {
    type: String,
    default: '',
  },
  guestEmail: {
    type: String,
    default: '',
  },
  guestPhone: {
    type: String,
    default: '',
  },
  status: {
    type: String,
    enum: ['PENDING', 'PAID', 'EXPIRED', 'FAILED'],
    default: 'PENDING',
    index: true,
  },
  utrNumber: {
    type: String,
    default: '',
    trim: true,
  },
  verifiedAt: {
    type: Date,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    expires: 86400, // Document expires automatically after 24 hours
  },
});

export const PaymentSession = mongoose.model('PaymentSession', paymentSessionSchema);
