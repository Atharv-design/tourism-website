// SAFAR n8n Cloud Webhook Service
// Dispatches 24/7 cloud event webhooks to n8n automation workflows

/**
 * Dispatch an event to the configured n8n webhook endpoint
 * @param {string} eventType e.g. 'booking.created', 'booking.cancelled', 'partner.registered'
 * @param {object} payload full event data
 */
export async function dispatchN8nWebhook(eventType, payload) {
  const n8nUrl = process.env.N8N_WEBHOOK_URL;
  if (!n8nUrl) {
    // When N8N_WEBHOOK_URL is not configured, log to serverless output gracefully
    console.log(`📡 [n8n Automation Event] ${eventType} (Cloud Webhook URL pending in .env)`);
    return { dispatched: false, reason: 'N8N_WEBHOOK_URL not set' };
  }

  try {
    const response = await fetch(n8nUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-SAFAR-Event': eventType,
        'X-SAFAR-Secret': process.env.N8N_WEBHOOK_SECRET || 'safar_luxury_secret_2026',
      },
      body: JSON.stringify({
        event: eventType,
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'production',
        data: payload,
      }),
    });

    console.log(`🚀 [n8n Webhook Success] Event '${eventType}' delivered with HTTP status ${response.status}`);
    return { dispatched: true, status: response.status };
  } catch (err) {
    console.warn(`⚠️ [n8n Webhook Warning] Could not dispatch '${eventType}' to ${n8nUrl}:`, err.message);
    return { dispatched: false, error: err.message };
  }
}
