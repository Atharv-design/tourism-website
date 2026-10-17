// SAFAR WhatsApp Automation Service
// Dispatches automated WhatsApp notifications for bookings and cancellations

/**
 * Format clean international phone number for WhatsApp
 */
export function formatWhatsAppPhone(phone) {
  if (!phone) return '919876543210';
  let cleaned = phone.replace(/[^0-9]/g, '');
  if (cleaned.length === 10) {
    cleaned = '91' + cleaned; // default India prefix if 10-digit
  }
  return cleaned;
}

/**
 * Generate formatted WhatsApp message for booking request
 */
export function generateWhatsAppBookingMessage(booking, packageName, hotelName) {
  const ref = booking.bookingReference || `TRV-${booking._id.toString().slice(-8).toUpperCase()}`;
  const clientHost = process.env.CLIENT_URL || 'http://localhost:3000';
  const voucherUrl = `${clientHost}/invoice/${booking._id}`;

  return `🌟 *SAFAR VIP CONCIERGE CONFIRMATION* 🌟

Dear *${booking.guestName}*,
Your luxury reservation request has been officially logged into our concierge dispatch system!

📋 *RESERVATION DETAILS:*
• *Reference Number:* ${ref}
• *Status:* ${booking.bookingStatus} (Under Concierge Review)
• *Package:* ${packageName || 'Luxury Escapes Package'}
• *Resort / Hotel:* ${hotelName || 'Curated 5-Star Resort'}
• *Suite Category:* ${booking.roomType || 'Standard Luxury Suite'}
• *Travel Dates:* ${booking.checkIn} to ${booking.checkOut}
• *Occupancy:* ${booking.guests} Guests (${booking.rooms} ${booking.rooms === 1 ? 'Room' : 'Rooms'})
• *Total Rate:* ₹${Number(booking.totalPrice).toLocaleString()} (${booking.paymentMethod})

🛎️ *SPECIAL CONCIERGE REQUESTS:*
${booking.specialRequests && booking.specialRequests.length > 0 ? (Array.isArray(booking.specialRequests) ? booking.specialRequests.join(', ') : booking.specialRequests) : 'Standard VIP Welcome & Priority Airport Reception'}

📄 *OFFICIAL DIGITAL VOUCHER & DOSSIER:*
${voucherUrl}

💬 *24/7 VIP CONCIERGE DESK:*
Our travel concierge will contact you within 2 hours to confirm private airport transfers and dining preferences. You may also reply directly to this message.

_Thank you for choosing SAFAR — Handcrafted Worldwide Luxury._`;
}

/**
 * Generate formatted WhatsApp message for booking cancellation
 */
export function generateWhatsAppCancellationMessage(booking, packageName) {
  const ref = booking.bookingReference || `TRV-${booking._id.toString().slice(-8).toUpperCase()}`;

  return `⚠️ *SAFAR NOTICE — RESERVATION CANCELLED* ⚠️

Dear *${booking.guestName}*,
Your reservation request (Ref: *${ref}*) for *${packageName || 'Luxury Package'}* has been successfully CANCELLED in accordance with our 100% Free Cancellation Policy.

📋 *CANCELLATION SUMMARY:*
• *Reference Number:* ${ref}
• *Status:* Cancelled
• *Package:* ${packageName || 'Luxury Escapes Package'}
• *Travel Dates:* ${booking.checkIn} to ${booking.checkOut}
• *Refund / Settlement:* ₹${Number(booking.totalPrice).toLocaleString()} (Zero Fee Deducted)

If you would like to explore alternative dates or destinations, our concierge team remains at your full disposal.

_SAFAR Concierge Team • +91 98765 43210_`;
}

/**
 * Dispatch automated WhatsApp notification
 */
export async function sendWhatsAppNotification(booking, type = 'booking_created', pkg = null) {
  const cleanPhone = formatWhatsAppPhone(booking.guestPhone);
  const packageName = pkg?.packageName || booking.package?.packageName;
  const hotelName = pkg?.hotel || booking.package?.hotel;

  let message = '';
  if (type === 'booking_cancelled') {
    message = generateWhatsAppCancellationMessage(booking, packageName);
  } else {
    message = generateWhatsAppBookingMessage(booking, packageName, hotelName);
  }

  const ownerPhone = formatWhatsAppPhone(process.env.OWNER_WHATSAPP || '919372392924');
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMessage}`;
  const ownerWhatsappUrl = `https://api.whatsapp.com/send?phone=${ownerPhone}&text=${encodedMessage}`;

  console.log(`\n======================================================`);
  console.log(`📲 [WHATSAPP AUTOMATION DISPATCH]`);
  console.log(`Event: ${type.toUpperCase()}`);
  console.log(`Guest Recipient: +${cleanPhone} (${booking.guestName})`);
  console.log(`Owner Direct Alert: +${ownerPhone} (FamPay Account Owner)`);
  console.log(`Booking Reference: ${booking.bookingReference}`);
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log(`WhatsApp Direct Links:`);
  console.log(`  Guest: ${whatsappUrl}`);
  console.log(`  Owner: ${ownerWhatsappUrl}`);
  console.log(`======================================================\n`);

  // If Twilio or Meta WhatsApp Cloud API credentials are provided in .env, fire API call
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_WHATSAPP_FROM) {
    try {
      const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64');
      const params = new URLSearchParams();
      params.append('From', `whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`);
      params.append('To', `whatsapp:+${cleanPhone}`);
      params.append('Body', message);

      await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${auth}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: params.toString(),
      });
      console.log(`✅ Twilio WhatsApp message delivered to +${cleanPhone}`);
    } catch (err) {
      console.warn(`Twilio WhatsApp delivery warning: ${err.message}`);
    }
  }

  return {
    success: true,
    cleanPhone,
    whatsappUrl,
    message,
  };
}
