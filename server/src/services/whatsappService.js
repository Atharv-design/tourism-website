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
 * Generate formatted WhatsApp message for guest booking confirmation
 */
export function generateWhatsAppBookingMessage(booking, packageName, hotelName) {
  const ref = booking.bookingReference || `SFR-${booking._id.toString().slice(-8).toUpperCase()}`;
  const clientHost = process.env.CLIENT_URL || 'https://safar-world.vercel.app';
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
 * Generate formatted WhatsApp message for guest cancellation
 */
export function generateWhatsAppCancellationMessage(booking, packageName) {
  const ref = booking.bookingReference || `SFR-${booking._id.toString().slice(-8).toUpperCase()}`;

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

_SAFAR Concierge Team • +91 93723 92924_`;
}

/**
 * Generate formatted WhatsApp alert for the Hotel Manager
 */
export function generateHotelManagerBookingAlert(booking, packageName, hotelName, pkg) {
  const ref = booking.bookingReference || `SFR-${booking._id.toString().slice(-8).toUpperCase()}`;
  const clientHost = process.env.CLIENT_URL || 'https://safar-world.vercel.app';
  const partnerDashboardUrl = `${clientHost}/partner/dashboard`;

  return `🔔 *NEW SAFAR VIP RESERVATION — DIRECT HOTEL ALERT* 🔔

Dear *${pkg?.managerName || hotelName || 'Hotel Reservations Team'}*,
A guest has just reserved a suite at your property via SAFAR Luxury Escapes!

📋 *GUEST RESERVATION DOSSIER:*
• *Reference:* ${ref}
• *Guest Name:* ${booking.guestName}
• *Guest Mobile:* +${formatWhatsAppPhone(booking.guestPhone)}
• *Guest Email:* ${booking.guestEmail}
• *Suite Tier:* ${booking.roomType || 'Standard Luxury Suite'}
• *Travel Dates:* ${booking.checkIn} to ${booking.checkOut}
• *Guests / Rooms:* ${booking.guests} Guests (${booking.rooms} ${booking.rooms === 1 ? 'Room' : 'Rooms'})
• *Direct Hotel Payment:* ₹${Number(booking.totalPrice).toLocaleString()} (${booking.paymentMethod})
• *Payment UTR / Ref:* ${booking.transactionId || 'Direct Bank Settlement'}

🛎️ *GUEST SPECIAL REQUESTS:*
${booking.specialRequests && booking.specialRequests.length > 0 ? (Array.isArray(booking.specialRequests) ? booking.specialRequests.join(', ') : booking.specialRequests) : 'Standard VIP Welcome Amenities'}

🏨 *OPEN PARTNER ATELIER TO CONFIRM & ASSIGN SUITE:*
${partnerDashboardUrl}

_SAFAR Hospitality Partner Network • 24/7 Concierge Central_`;
}

/**
 * Generate formatted WhatsApp alert for Hotel Manager on cancellation
 */
export function generateHotelManagerCancellationAlert(booking, packageName, hotelName, pkg) {
  const ref = booking.bookingReference || `SFR-${booking._id.toString().slice(-8).toUpperCase()}`;
  const clientHost = process.env.CLIENT_URL || 'https://safar-world.vercel.app';
  const partnerDashboardUrl = `${clientHost}/partner/dashboard`;

  return `⚠️ *SAFAR ALERT — RESERVATION RELEASED / CANCELLED* ⚠️

Dear *${pkg?.managerName || hotelName || 'Hotel Reservations Team'}*,
Reservation *${ref}* has been cancelled by guest *${booking.guestName}*.

📋 *INVENTORY RELEASE SUMMARY:*
• *Reference:* ${ref}
• *Suite Released:* ${booking.roomType || 'Standard Luxury Suite'} (${booking.rooms} ${booking.rooms === 1 ? 'Room' : 'Rooms'})
• *Released Dates:* ${booking.checkIn} to ${booking.checkOut}
• *Status:* Room released back into your hotel availability ledger.

🏨 *VIEW LIVE INVENTORY STATUS:*
${partnerDashboardUrl}

_SAFAR Hospitality Partner Network_`;
}

/**
 * Dispatch automated simultaneous WhatsApp notification to Guest, Hotel Manager, and Owner
 */
export async function sendWhatsAppNotification(booking, type = 'booking_created', pkg = null) {
  const cleanGuestPhone = formatWhatsAppPhone(booking.guestPhone);
  const packageName = pkg?.packageName || booking.package?.packageName;
  const hotelName = pkg?.hotel || booking.package?.hotel;

  // 1. Prepare Guest Message
  const guestMessage = type === 'booking_cancelled'
    ? generateWhatsAppCancellationMessage(booking, packageName)
    : generateWhatsAppBookingMessage(booking, packageName, hotelName);

  // 2. Prepare Hotel Manager Message
  const managerMessage = type === 'booking_cancelled'
    ? generateHotelManagerCancellationAlert(booking, packageName, hotelName, pkg)
    : generateHotelManagerBookingAlert(booking, packageName, hotelName, pkg);

  const cleanManagerPhone = formatWhatsAppPhone(pkg?.managerPhone || process.env.OWNER_WHATSAPP || '919372392924');
  const ownerPhone = formatWhatsAppPhone(process.env.OWNER_WHATSAPP || '919372392924');

  const guestWhatsappUrl = `whatsapp://send?phone=${cleanGuestPhone}&text=${encodeURIComponent(guestMessage)}`;
  const managerWhatsappUrl = `whatsapp://send?phone=${cleanManagerPhone}&text=${encodeURIComponent(managerMessage)}`;
  const ownerWhatsappUrl = `whatsapp://send?phone=${ownerPhone}&text=${encodeURIComponent(managerMessage)}`;

  console.log(`\n======================================================`);
  console.log(`📲 [24/7 CLOUD WHATSAPP AUTOMATION PARALLEL DISPATCH]`);
  console.log(`Event: ${type.toUpperCase()}`);
  console.log(`1. Guest Recipient: +${cleanGuestPhone} (${booking.guestName})`);
  console.log(`2. Hotel Manager Recipient: +${cleanManagerPhone} (${hotelName || 'Partner'})`);
  console.log(`3. Owner Direct Alert: +${ownerPhone} (Atharv)`);
  console.log(`Booking Reference: ${booking.bookingReference}`);
  console.log(`Timestamp: ${new Date().toISOString()}`);
  console.log(`Direct WhatsApp Dispatch URLs:`);
  console.log(`  Guest: ${guestWhatsappUrl}`);
  console.log(`  Hotel Manager: ${managerWhatsappUrl}`);
  console.log(`  Owner: ${ownerWhatsappUrl}`);
  console.log(`======================================================\n`);

  // Twilio / Meta Cloud API Parallel Dispatch
  if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN && process.env.TWILIO_WHATSAPP_FROM) {
    const auth = Buffer.from(`${process.env.TWILIO_ACCOUNT_SID}:${process.env.TWILIO_AUTH_TOKEN}`).toString('base64');
    
    const sendTwilio = async (toNumber, bodyText) => {
      try {
        const params = new URLSearchParams();
        params.append('From', `whatsapp:${process.env.TWILIO_WHATSAPP_FROM}`);
        params.append('To', `whatsapp:+${toNumber}`);
        params.append('Body', bodyText);

        await fetch(`https://api.twilio.com/2010-04-01/Accounts/${process.env.TWILIO_ACCOUNT_SID}/Messages.json`, {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${auth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        });
        console.log(`✅ WhatsApp cloud message delivered to +${toNumber}`);
      } catch (err) {
        console.warn(`WhatsApp cloud delivery warning for +${toNumber}:`, err.message);
      }
    };

    // Parallel simultaneous delivery
    await Promise.allSettled([
      sendTwilio(cleanGuestPhone, guestMessage),
      sendTwilio(cleanManagerPhone, managerMessage),
      sendTwilio(ownerPhone, managerMessage),
    ]);
  }

  return {
    success: true,
    guestPhone: cleanGuestPhone,
    managerPhone: cleanManagerPhone,
    guestWhatsappUrl,
    managerWhatsappUrl,
    ownerWhatsappUrl,
  };
}
