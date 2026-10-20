import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: false,
  },
  packageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Package',
    required: false,
  },
  bookingId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: false,
  },
  reviewTitle: {
    type: String,
    default: 'Exceptional Luxury Stay',
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: true,
  },
  isVerifiedStay: {
    type: Boolean,
    default: true,
  },
  hotelReply: {
    comment: { type: String, default: '' },
    repliedAt: { type: Date, default: null },
  },
}, {
  timestamps: true,
});

export const Review = mongoose.model('Review', reviewSchema);
