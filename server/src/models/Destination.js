import mongoose from 'mongoose';

const roomTypeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, default: 'Suite' },
  description: { type: String, default: '' },
  size: { type: String, default: '1,200 sq.ft' },
  bed: { type: String, default: 'King Canopy Bed' },
  capacity: { type: String, default: '2-3 Guests' },
  pricePerNight: { type: String, default: '₹25,000' },
  badge: { type: String, default: 'VIP Suite' },
  amenities: [{ type: String }],
  images: [{ type: String }],
});

const destinationSchema = new mongoose.Schema({
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  title: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    default: '',
  },
  country: {
    type: String,
    default: '',
  },
  countryCode: {
    type: String,
    default: '',
  },
  latitude: {
    type: Number,
    default: 0,
  },
  longitude: {
    type: Number,
    default: 0,
  },
  about: {
    type: String,
    default: '',
  },
  heroImage: {
    type: String,
    required: true,
  },
  places: [{
    type: String,
  }],
  things: [{
    type: String,
  }],
  food: [{
    type: String,
  }],
  travelInfo: [{
    type: String,
  }],
  mapEmbedUrl: {
    type: String,
    default: '',
  },
  gallery: [{
    type: String,
  }],
  roomTypes: [roomTypeSchema],
}, {
  timestamps: true,
});

export const Destination = mongoose.model('Destination', destinationSchema);
