/**
 * SAFAR Direct WhatsApp Application Dispatcher
 * Directly launches the native WhatsApp Desktop (Windows/Mac) or Mobile (Android/iOS) Application
 * instead of opening WhatsApp Web in the browser.
 */

export const formatCleanPhone = (phone) => {
  if (!phone) return '';
  let cleaned = String(phone).replace(/[^0-9]/g, '');
  if (cleaned.length === 10) {
    cleaned = '91' + cleaned;
  }
  return cleaned;
};

/**
 * Generates direct protocol URL for native WhatsApp app
 */
export const getDirectWhatsAppUrl = (phone, text = '') => {
  const cleanPhone = formatCleanPhone(phone);
  const encodedText = encodeURIComponent(text);
  return `whatsapp://send?phone=${cleanPhone}&text=${encodedText}`;
};

/**
 * Universal click trigger: Launches native WhatsApp application directly.
 */
export const openWhatsAppDirectApp = (phone, text = '') => {
  const directAppUrl = getDirectWhatsAppUrl(phone, text);
  
  // Directly trigger protocol handler in window
  window.location.href = directAppUrl;
};
