import mongoose from 'mongoose';

const wishlistSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  destinationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Destination',
    required: true,
  },
}, {
  timestamps: true,
});

wishlistSchema.index({ userId: 1, destinationId: 1 }, { unique: true });

export const Wishlist = mongoose.model('Wishlist', wishlistSchema);
