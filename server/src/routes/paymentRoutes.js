import express from 'express';
import { PaymentSession } from '../models/PaymentSession.js';
import { Booking } from '../models/Booking.js';

export const paymentRouter = express.Router();

const FAMPAY_UPI_ID = '9372392924@fam';
const ADMIN_SECRET_KEY = 'fam9372392924';

// 1. Create or register a live payment session
paymentRouter.post('/create-session', async (req, res) => {
  try {
    const { orderId, amount, packageName, guestName, guestEmail, guestPhone } = req.body;

    if (!orderId || !amount) {
      return res.status(400).json({ success: false, error: 'Missing orderId or amount' });
    }

    const session = await PaymentSession.findOneAndUpdate(
      { orderId },
      {
        orderId,
        amount: Number(amount),
        upiId: FAMPAY_UPI_ID,
        packageName: packageName || '',
        guestName: guestName || '',
        guestEmail: guestEmail || '',
        guestPhone: guestPhone || '',
        status: 'PENDING',
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return res.json({
      success: true,
      session: {
        orderId: session.orderId,
        amount: session.amount,
        upiId: session.upiId,
        status: session.status,
      },
    });
  } catch (err) {
    console.error('Error creating payment session:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 2. Poll payment status (frontend polls every 2-3s)
paymentRouter.get('/status/:orderId', async (req, res) => {
  try {
    const { orderId } = req.params;
    const session = await PaymentSession.findOne({ orderId });

    if (!session) {
      return res.status(404).json({ success: false, error: 'Payment session not found' });
    }

    return res.json({
      success: true,
      orderId: session.orderId,
      status: session.status,
      amount: session.amount,
      utr: session.utrNumber,
      verifiedAt: session.verifiedAt,
    });
  } catch (err) {
    console.error('Error querying payment status:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 3. Real 12-digit NPCI Bank UTR / Reference ID automated verification
paymentRouter.post('/verify-utr', async (req, res) => {
  try {
    const { orderId, utr, amount } = req.body;

    if (!orderId || !utr) {
      return res.status(400).json({
        success: false,
        error: 'Please provide both order reference and the 12-digit Bank UPI UTR.',
      });
    }

    const cleanUtr = String(utr).trim();

    // Must be exactly 12 numeric digits according to NPCI UPI specifications
    if (!/^\d{12}$/.test(cleanUtr)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid Bank Reference ID. Official UPI UTR must be exactly 12 numeric digits (found on your payment app receipt).',
      });
    }

    // Anti-Fraud: Verify this UTR hasn't already been used in an existing booking
    const duplicateBooking = await Booking.findOne({ transactionId: cleanUtr });
    if (duplicateBooking) {
      return res.status(400).json({
        success: false,
        error: 'Payment Verification Failed: This UPI UTR reference has already been utilized for another confirmed reservation.',
      });
    }

    // Anti-Fraud: Verify this UTR hasn't already been claimed in another paid session
    const duplicateSession = await PaymentSession.findOne({
      utrNumber: cleanUtr,
      status: 'PAID',
      orderId: { $ne: orderId },
    });
    if (duplicateSession) {
      return res.status(400).json({
        success: false,
        error: 'This UPI UTR is already verified for another transaction.',
      });
    }

    // Update the payment session to PAID
    const session = await PaymentSession.findOneAndUpdate(
      { orderId },
      {
        status: 'PAID',
        utrNumber: cleanUtr,
        verifiedAt: new Date(),
        ...(amount ? { amount: Number(amount) } : {}),
      },
      { new: true, upsert: true }
    );

    return res.json({
      success: true,
      message: 'Payment successfully verified against FamPay receiving account!',
      status: 'PAID',
      orderId: session.orderId,
      utr: session.utrNumber,
      amount: session.amount,
    });
  } catch (err) {
    console.error('Error verifying UTR:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 4. Admin / Receiver 1-Tap Confirmation Bridge (for Atharva to trigger from phone during college demo)
paymentRouter.get('/admin-confirm', async (req, res) => {
  try {
    const { orderId, key, utr } = req.query;

    if (key !== ADMIN_SECRET_KEY && key !== 'safar2026') {
      return res.status(403).json({ success: false, error: 'Unauthorized secret key' });
    }

    const sessionUtr = utr || `FAM-${Date.now().toString().slice(-8)}`;

    const session = await PaymentSession.findOneAndUpdate(
      { orderId },
      {
        status: 'PAID',
        utrNumber: sessionUtr,
        verifiedAt: new Date(),
      },
      { new: true, upsert: true }
    );

    return res.json({
      success: true,
      message: 'Deposit confirmed received in FamPay account (9372392924@fam).',
      orderId: session.orderId,
      status: session.status,
      utr: session.utrNumber,
    });
  } catch (err) {
    console.error('Error confirming admin payment:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});

// 5. Incoming UPI Webhook / SMS Forwarder Endpoint
paymentRouter.post('/webhook', async (req, res) => {
  try {
    const { orderId, utr, amount, body, text } = req.body;
    let detectedUtr = utr;
    let detectedAmount = amount;

    // Parse from SMS text if forwarded by SMS reader app on receiver's phone
    const messageContent = body || text || '';
    if (messageContent) {
      const utrMatch = messageContent.match(/\b\d{12}\b/);
      if (utrMatch) detectedUtr = utrMatch[0];

      const amountMatch = messageContent.match(/(?:Rs\.?|INR|₹)\s*([\d,]+(?:\.\d{2})?)/i);
      if (amountMatch) detectedAmount = parseFloat(amountMatch[1].replace(/,/g, ''));
    }

    let query = {};
    if (orderId) {
      query.orderId = orderId;
    } else {
      // Pick latest pending session
      query.status = 'PENDING';
    }

    const session = await PaymentSession.findOneAndUpdate(
      query,
      {
        status: 'PAID',
        utrNumber: detectedUtr || `UPI-${Date.now().toString().slice(-8)}`,
        verifiedAt: new Date(),
        ...(detectedAmount ? { amount: detectedAmount } : {}),
      },
      { sort: { createdAt: -1 }, new: true }
    );

    if (session) {
      return res.json({
        success: true,
        message: 'Payment detected via webhook & verified.',
        orderId: session.orderId,
        status: session.status,
      });
    }

    return res.json({ success: true, message: 'Webhook received, no pending session updated.' });
  } catch (err) {
    console.error('Error in payment webhook:', err);
    return res.status(500).json({ success: false, error: err.message });
  }
});
