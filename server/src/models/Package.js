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
  }],
  rating: {
    type: Number,
    default: 4.8,
  },
}, {
  timestamps: true,
});

export const Package = mongoose.model('Package', packageSchema);
