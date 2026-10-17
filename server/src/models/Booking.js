import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  bookingReference: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    required: true,
  },
  guestName: {
    type: String,
    required: true,
  },
  guestEmail: {
    type: String,
    required: true,
  },
  guestPhone: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    default: '',
  },
  city: {
    type: String,
    default: '',
  },
  country: {
    type: String,
    default: '',
  },
  checkIn: {
    type: String,
    required: true,
  },
  checkOut: {
    type: String,
  },
  guests: {
    type: Number,
    required: true,
    default: 1,
  },
  rooms: {
    type: Number,
    required: true,
    default: 1,
  },
  roomType: {
    type: String,
    default: 'Standard Luxury',
  },
  idType: {
    type: String,
    default: 'Aadhar Card',
  },
  idNumber: {
    type: String,
    default: '',
  },
  specialRequests: [{
    type: String,
  }],
  totalPrice: {
    type: Number,
    required: true,
  },
  paymentMethod: {
    type: String,
    enum: ['Card', 'UPI', 'Net Banking', 'Cash on Arrival', 'FamPay UPI'],
    default: 'FamPay UPI',
  },
  transactionId: {
    type: String,
    default: '',
    trim: true,
  },
  paymentStatus: {
    type: String,
    enum: ['Pending Verification', 'Confirmed', 'Waived', 'Refunded', 'Completed', 'Pending'],
    default: 'Pending Verification',
  },
  bookingStatus: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Rejected', 'Cancelled'],
    default: 'Pending',
  },
}, {
  timestamps: true,
});

export const Booking = mongoose.model('Booking', bookingSchema);
