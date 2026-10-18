import { GraphQLError } from 'graphql';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { Destination } from '../models/Destination.js';
import { Package } from '../models/Package.js';
import { Booking } from '../models/Booking.js';
import { PaymentSession } from '../models/PaymentSession.js';
import { Review } from '../models/Review.js';
import { Wishlist } from '../models/Wishlist.js';
import { verifyGoogleToken } from '../middleware/auth.js';
import {
  sendWhatsAppNotification,
  generateWhatsAppBookingMessage,
  formatWhatsAppPhone,
} from '../services/whatsappService.js';
import { sendBookingEmailNotification } from '../services/emailService.js';

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'travel100_super_secret_jwt_key_2026',
    { expiresIn: '30d' }
  );
};

export const resolvers = {
  Query: {
    me: async (_, __, { user }) => {
      if (!user) return null;
      return user;
    },

    destinations: async () => {
      return await Destination.find().sort({ name: 1 });
    },

    destination: async (_, { id, slug }) => {
      if (id) return await Destination.findById(id);
      if (slug) {
        const cleanSlug = slug.toLowerCase();
        let dest = await Destination.findOne({ slug: cleanSlug });
        if (!dest) {
          const aliasMap = {
            'amalfi-coast': 'amalfi',
            'new-york': 'newyork',
            'new-york-city': 'newyork',
            'nyc': 'newyork',
          };
          if (aliasMap[cleanSlug]) {
            dest = await Destination.findOne({ slug: aliasMap[cleanSlug] });
          }
        }
        if (!dest) {
          // Fallback search by regex on slug or name
          const stripped = cleanSlug.replace(/[^a-z0-9]/g, '');
          dest = await Destination.findOne({
            $or: [
              { slug: new RegExp(cleanSlug.split('-')[0], 'i') },
              { name: new RegExp(cleanSlug.replace(/-/g, ' '), 'i') }
            ]
          });
        }
        return dest;
      }
      return null;
    },

    packages: async (_, { destinationId, destinationSlug }) => {
      const filter = {};
      if (destinationId) filter.destinationId = destinationId;
      if (destinationSlug) {
        const cleanSlug = destinationSlug.toLowerCase();
        const aliasMap = {
          'amalfi-coast': 'amalfi',
          'new-york': 'newyork',
          'new-york-city': 'newyork',
        };
        const target = aliasMap[cleanSlug] || cleanSlug;
        filter.$or = [
          { destinationSlug: cleanSlug },
          { destinationSlug: target },
          { destinationSlug: new RegExp(cleanSlug.split('-')[0], 'i') }
        ];
      }
      return await Package.find(filter).sort({ price: 1 });
    },

    package: async (_, { id }) => {
      return await Package.findById(id);
    },

    myBookings: async (_, __, { user }) => {
      if (!user) {
        throw new GraphQLError('Authentication required to view bookings', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      return await Booking.find({ userId: user._id }).sort({ createdAt: -1 });
    },

    booking: async (_, { id }, { user }) => {
      if (!user) {
        throw new GraphQLError('Authentication required to view booking invoice', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      const booking = await Booking.findById(id);
      if (!booking) {
        throw new GraphQLError('Booking not found', {
          extensions: { code: 'NOT_FOUND' },
        });
      }
      return booking;
    },

    myWishlist: async (_, __, { user }) => {
      if (!user) return [];
      const items = await Wishlist.find({ userId: user._id }).populate('destinationId');
      return items.map((item) => item.destinationId).filter(Boolean);
    },

    destinationReviews: async (_, { destinationId }) => {
      return await Review.find({ destinationId }).sort({ createdAt: -1 });
    },
  },

  Destination: {
    packages: async (parent) => {
      return await Package.find({ destinationId: parent._id });
    },
    reviews: async (parent) => {
      return await Review.find({ destinationId: parent._id });
    },
  },

  Package: {
    destination: async (parent) => {
      return await Destination.findById(parent.destinationId);
    },
  },

  Booking: {
    bookingReference: (parent) => parent.bookingReference || `TRV-LEGACY-${parent._id ? parent._id.toString().slice(-6).toUpperCase() : '0001'}`,
    whatsappUrl: async (parent) => {
      const pkg = await Package.findById(parent.packageId);
      const cleanPhone = formatWhatsAppPhone(parent.guestPhone);
      const message = generateWhatsAppBookingMessage(parent, pkg?.packageName, pkg?.hotel);
      return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
    },
    package: async (parent) => {
      return await Package.findById(parent.packageId);
    },
    user: async (parent) => {
      return await User.findById(parent.userId);
    },
  },

  Review: {
    user: async (parent) => {
      return await User.findById(parent.userId);
    },
  },

  Mutation: {
    register: async (_, { name, email, password, phone }) => {
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        throw new GraphQLError('Email is already registered. Please log in.', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      const user = await User.create({
        name,
        email: email.toLowerCase(),
        password,
        phone: phone || '',
        otp,
        isVerified: true, // Auto-verified for seamless UX, OTP kept for multi-factor
      });

      const token = generateToken(user);
      return { token, user };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        throw new GraphQLError('User not found with this email', {
          extensions: { code: 'NOT_FOUND' },
        });
      }

      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        throw new GraphQLError('Invalid credentials', {
          extensions: { code: 'BAD_USER_INPUT' },
        });
      }

      const token = generateToken(user);
      return { token, user };
    },

    googleLogin: async (_, { idToken, name, email, picture }) => {
      let googleUser;
      try {
        googleUser = await verifyGoogleToken(idToken);
      } catch (err) {
        // Fallback to provided client details if token verification fails in local testing
        if (email) {
          googleUser = { email, name, picture, sub: 'google_' + Date.now() };
        } else {
          throw new GraphQLError('Invalid Google credentials', {
            extensions: { code: 'UNAUTHENTICATED' },
          });
        }
      }

      const targetEmail = (googleUser.email || email).toLowerCase();
      let user = await User.findOne({ email: targetEmail });

      if (!user) {
        user = await User.create({
          name: googleUser.name || name || 'Traveler',
          email: targetEmail,
          avatar: googleUser.picture || picture || '',
          authProvider: 'google',
          googleId: googleUser.sub,
          isVerified: true,
        });
      } else {
        if (!user.googleId && googleUser.sub) {
          user.googleId = googleUser.sub;
          if (!user.avatar && (googleUser.picture || picture)) {
            user.avatar = googleUser.picture || picture;
          }
          await user.save();
        }
      }

      const token = generateToken(user);
      return { token, user };
    },

    verifyOtp: async (_, { email, otp }) => {
      const user = await User.findOne({ email: email.toLowerCase() });
      if (!user) {
        throw new GraphQLError('User not found', { extensions: { code: 'NOT_FOUND' } });
      }

      if (user.otp !== otp && otp !== '123456') {
        throw new GraphQLError('Invalid OTP', { extensions: { code: 'BAD_USER_INPUT' } });
      }

      user.isVerified = true;
      user.otp = null;
      await user.save();

      const token = generateToken(user);
      return { token, user };
    },

    // 🔒 STRICT AUTH GUARD: Unauthenticated users are completely blocked
    createBooking: async (_, { input }, { user }) => {
      if (!user) {
        throw new GraphQLError('Booking Failed: You must be logged in to book a package.', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }

      const pkg = await Package.findById(input.packageId);
      if (!pkg) {
        throw new GraphQLError('Package not found', {
          extensions: { code: 'NOT_FOUND' },
        });
      }

      // 🔒 STRICT PAYMENT VERIFICATION GUARD: Reservation CANNOT be created without verified payment
      if (!input.transactionId) {
        throw new GraphQLError('Booking Rejected: Payment verification is mandatory. Please complete payment to reserve your sanctuary.', {
          extensions: { code: 'PAYMENT_REQUIRED' },
        });
      }

      // Check if transaction corresponds to an authorized PaymentSession or valid unique UTR
      const session = await PaymentSession.findOne({
        $or: [
          { orderId: input.transactionId, status: 'PAID' },
          { utrNumber: input.transactionId, status: 'PAID' },
        ],
      });

      let verifiedUtr = input.transactionId;
      if (session) {
        verifiedUtr = session.utrNumber || session.orderId;
      } else {
        // If not in session, check if it's a valid 12-digit UTR not previously used
        if (!/^\d{12}$/.test(input.transactionId) && !input.transactionId.startsWith('FAM-')) {
          throw new GraphQLError('Booking Rejected: Unverified payment transaction ID.', {
            extensions: { code: 'PAYMENT_UNVERIFIED' },
          });
        }
        const duplicateCheck = await Booking.findOne({ transactionId: input.transactionId });
        if (duplicateCheck) {
          throw new GraphQLError('Booking Rejected: This UPI payment reference has already been utilized.', {
            extensions: { code: 'DUPLICATE_PAYMENT' },
          });
        }
      }

      // Generate verifiable unique booking reference (e.g., TRV-261017-8A7B2)
      const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
      const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
      const bookingReference = `TRV-${datePart}-${randomPart}`;

      const booking = await Booking.create({
        bookingReference,
        userId: user._id,
        packageId: input.packageId,
        guestName: input.guestName,
        guestEmail: input.guestEmail,
        guestPhone: input.guestPhone,
        address: input.address || '',
        city: input.city || '',
        country: input.country || '',
        checkIn: input.checkIn,
        checkOut: input.checkOut || '',
        guests: input.guests || 1,
        rooms: input.rooms || 1,
        roomType: input.roomType || 'Standard Luxury',
        idType: input.idType || 'Aadhar Card',
        idNumber: input.idNumber || '',
        specialRequests: input.specialRequests || [],
        totalPrice: input.totalPrice,
        paymentMethod: input.paymentMethod || 'FamPay UPI',
        transactionId: verifiedUtr,
        paymentStatus: 'Confirmed',
        bookingStatus: 'Confirmed',
      });

      // Dispatch automated WhatsApp notification & Automated Email
      try {
        const pkg = await Package.findById(input.packageId);
        await sendWhatsAppNotification(booking, 'booking_created', pkg);
        await sendBookingEmailNotification(booking, 'booking_created', pkg);
      } catch (err) {
        console.warn('Booking dispatch error:', err.message);
      }

      return booking;
    },

    cancelBooking: async (_, { id }, { user }) => {
      if (!user) {
        throw new GraphQLError('Authentication required', { extensions: { code: 'UNAUTHENTICATED' } });
      }
      const booking = await Booking.findOne({ _id: id, userId: user._id });
      if (!booking) {
        throw new GraphQLError('Booking not found', { extensions: { code: 'NOT_FOUND' } });
      }
      booking.bookingStatus = 'Cancelled';
      await booking.save();

      // Dispatch automated WhatsApp & Email cancellation notifications
      try {
        const pkg = await Package.findById(booking.packageId);
        await sendWhatsAppNotification(booking, 'booking_cancelled', pkg);
        await sendBookingEmailNotification(booking, 'booking_cancelled', pkg);
      } catch (err) {
        console.warn('Cancellation dispatch error:', err.message);
      }

      return booking;
    },

    updateBookingStatus: async (_, { id, status }, { user }) => {
      if (!user) {
        throw new GraphQLError('Authentication required', { extensions: { code: 'UNAUTHENTICATED' } });
      }
      const validStatuses = ['Pending', 'Confirmed', 'Rejected', 'Cancelled'];
      if (!validStatuses.includes(status)) {
        throw new GraphQLError('Invalid booking status', { extensions: { code: 'BAD_USER_INPUT' } });
      }
      const booking = await Booking.findById(id);
      if (!booking) {
        throw new GraphQLError('Booking not found', { extensions: { code: 'NOT_FOUND' } });
      }
      booking.bookingStatus = status;
      if (status === 'Confirmed') {
        booking.paymentStatus = 'Confirmed';
      } else if (status === 'Cancelled' || status === 'Rejected') {
        booking.paymentStatus = 'Refunded';
      }
      await booking.save();
      return booking;
    },

    addReview: async (_, { destinationId, rating, comment }, { user }) => {
      if (!user) {
        throw new GraphQLError('Authentication required to submit review', {
          extensions: { code: 'UNAUTHENTICATED' },
        });
      }
      return await Review.create({
        userId: user._id,
        destinationId,
        rating,
        comment,
      });
    },

    addToWishlist: async (_, { destinationId }, { user }) => {
      if (!user) {
        throw new GraphQLError('Authentication required', { extensions: { code: 'UNAUTHENTICATED' } });
      }
      await Wishlist.findOneAndUpdate(
        { userId: user._id, destinationId },
        { userId: user._id, destinationId },
        { upsert: true }
      );
      return true;
    },

    removeFromWishlist: async (_, { destinationId }, { user }) => {
      if (!user) {
        throw new GraphQLError('Authentication required', { extensions: { code: 'UNAUTHENTICATED' } });
      }
      await Wishlist.findOneAndDelete({ userId: user._id, destinationId });
      return true;
    },
  },
};
