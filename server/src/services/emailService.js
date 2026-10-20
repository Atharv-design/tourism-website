import nodemailer from 'nodemailer';

/**
 * SAFAR Automated Email Dispatch Service
 * Automatically dispatches official luxury vouchers and confirmations
 * to guestEmail and admin/owner on booking creation and cancellation.
 */

const OWNER_EMAIL = process.env.ADMIN_EMAIL || 'concierge@safartravel.com';
const OWNER_PHONE = process.env.ADMIN_PHONE || '+91 98000 00000';

let transporter = null;

// Initialize transporter (SMTP or graceful local fallback)
const getTransporter = async () => {
  if (transporter) return transporter;

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  } else {
    // Graceful fallback for dev / automated logging
    try {
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    } catch (e) {
      transporter = nodemailer.createTransport({
        jsonTransport: true,
      });
    }
  }

  return transporter;
};

/**
 * Generate luxury responsive HTML voucher email
 */
function generateVoucherHtml(booking, packageName, hotelName) {
  const ref = booking.bookingReference || `TRV-${booking._id.toString().slice(-8).toUpperCase()}`;
  const clientHost = process.env.CLIENT_URL || 'http://localhost:3000';
  const voucherUrl = `${clientHost}/invoice/${booking._id}`;

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>SAFAR VIP Reservation Confirmation</title>
  </head>
  <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F8F4EC; margin: 0; padding: 24px; color: #30261F;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 20px; overflow: hidden; border: 1px solid #E7B15B; box-shadow: 0 10px 25px rgba(0,0,0,0.05);">
      
      <!-- Top Amber Bar -->
      <tr>
        <td style="height: 6px; background: linear-gradient(90deg, #E7B15B, #C58A35);"></td>
      </tr>

      <!-- Header -->
      <tr>
        <td style="padding: 32px 32px 24px; text-align: center; border-bottom: 1px solid #f1ece4;">
          <h1 style="margin: 0; font-size: 26px; font-weight: 900; letter-spacing: 4px; color: #30261F;">S A F A R</h1>
          <p style="margin: 4px 0 0; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #C58A35; font-weight: bold;">Luxury Worldwide Escapes • VIP Concierge</p>
        </td>
      </tr>

      <!-- Greeting & Confirmation Banner -->
      <tr>
        <td style="padding: 24px 32px;">
          <div style="background-color: #ECFDF5; border: 1px solid #A7F3D0; border-radius: 12px; padding: 14px 18px; text-align: center; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 14px; font-weight: bold; color: #065F46;">✓ Official Reservation Confirmed & Logged</p>
            <p style="margin: 4px 0 0; font-size: 12px; color: #047857;">Booking Reference: <strong>${ref}</strong></p>
          </div>

          <p style="font-size: 14px; line-height: 1.6; margin: 0 0 16px;">Dear <strong>${booking.guestName}</strong>,</p>
          <p style="font-size: 14px; line-height: 1.6; margin: 0 0 24px; color: #4B5563;">
            Your luxury booking request has been successfully recorded into our concierge system. Our VIP travel desk has been alerted for priority handling.
          </p>

          <!-- Specifications Table -->
          <table width="100%" border="0" cellspacing="0" cellpadding="8" style="font-size: 13px; background-color: #FAFAF9; border-radius: 12px; border: 1px solid #E7E5E4; margin-bottom: 24px;">
            <tr>
              <td style="color: #78716C; font-weight: bold; width: 40%;">Package:</td>
              <td style="font-weight: bold; color: #1C1917;">${packageName || 'Luxury Package'}</td>
            </tr>
            <tr>
              <td style="color: #78716C; font-weight: bold;">Resort / Hotel:</td>
              <td style="color: #1C1917;">${hotelName || 'Curated 5-Star Sanctuary'}</td>
            </tr>
            <tr>
              <td style="color: #78716C; font-weight: bold;">Travel Dates:</td>
              <td style="color: #1C1917;">${booking.checkIn} to ${booking.checkOut || 'Open'}</td>
            </tr>
            <tr>
              <td style="color: #78716C; font-weight: bold;">Occupancy:</td>
              <td style="color: #1C1917;">${booking.guests} Guests (${booking.rooms} ${booking.rooms === 1 ? 'Room' : 'Rooms'})</td>
            </tr>
            <tr>
              <td style="color: #78716C; font-weight: bold;">Suite Tier:</td>
              <td style="color: #1C1917;">${booking.roomType || 'Standard Luxury Suite'}</td>
            </tr>
            <tr>
              <td style="color: #78716C; font-weight: bold;">Payment Method:</td>
              <td style="color: #1C1917;">${booking.paymentMethod}</td>
            </tr>
            ${booking.transactionId ? `
            <tr>
              <td style="color: #78716C; font-weight: bold;">FamPay UTR / Ref:</td>
              <td style="color: #059669; font-weight: bold; font-family: monospace;">${booking.transactionId}</td>
            </tr>` : ''}
            <tr>
              <td style="color: #78716C; font-weight: bold;">Total Amount:</td>
              <td style="font-size: 16px; font-weight: 900; color: #C58A35;">₹${Number(booking.totalPrice).toLocaleString()}</td>
            </tr>
          </table>

          <!-- Button to Digital Voucher -->
          <div style="text-align: center; margin: 28px 0;">
            <a href="${voucherUrl}" style="background-color: #E7B15B; color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 50px; font-weight: bold; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; display: inline-block;">
              View Digital Voucher & Itinerary
            </a>
          </div>

          <!-- Concierge Notice -->
          <div style="border-top: 1px solid #F3F4F6; padding-top: 16px; font-size: 11px; color: #9CA3AF; text-align: center;">
            <p style="margin: 0;">24/7 Dedicated Concierge: ${OWNER_PHONE} • ${OWNER_EMAIL}</p>
            <p style="margin: 4px 0 0;">© 2026 SAFAR Luxury Escapes. Handcrafted Worldwide Luxury.</p>
          </div>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
}

/**
 * Dispatch automated email notification
 */
export async function sendBookingEmailNotification(booking, type = 'booking_created', pkg = null) {
  try {
    const mailer = await getTransporter();
    const packageName = pkg?.packageName || booking.package?.packageName;
    const hotelName = pkg?.hotel || booking.package?.hotel;
    const ref = booking.bookingReference || `TRV-${booking._id.toString().slice(-8).toUpperCase()}`;

    const subject = type === 'booking_cancelled'
      ? `SAFAR — Reservation Cancelled: ${ref} (${packageName || 'Luxury Package'})`
      : `SAFAR — Official VIP Booking Confirmation: ${ref} (${packageName || 'Luxury Escapes'})`;

    const html = generateVoucherHtml(booking, packageName, hotelName);

    // List of recipients: Guest email + Owner/Admin notification email
    const recipients = [booking.guestEmail, OWNER_EMAIL].filter(Boolean);

    console.log(`\n======================================================`);
    console.log(`📧 [AUTOMATED EMAIL DISPATCH]`);
    console.log(`Subject: ${subject}`);
    console.log(`Recipients: ${recipients.join(', ')}`);
    console.log(`Booking Reference: ${ref}`);
    console.log(`Guest: ${booking.guestName} (${booking.guestEmail})`);
    console.log(`Owner Alert: ${OWNER_EMAIL}`);
    console.log(`Timestamp: ${new Date().toISOString()}`);
    console.log(`======================================================\n`);

    const info = await mailer.sendMail({
      from: `"SAFAR Luxury Escapes" <${process.env.SMTP_FROM || 'concierge@travel100.vip'}>`,
      to: recipients.join(', '),
      subject,
      html,
    });

    console.log(`✅ Automated Email Successfully Dispatched! MessageId: ${info?.messageId || 'local-dispatched'}`);
    return { success: true, messageId: info?.messageId };
  } catch (error) {
    console.warn(`Automated email dispatch warning: ${error.message}`);
    return { success: false, error: error.message };
  }
}
