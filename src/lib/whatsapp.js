import fetch from 'node-fetch'

const API_TOKEN = process.env.WHATSAPP_API_TOKEN
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID

export async function sendWhatsAppTemplate(toNumber, templatePayload) {
  if (!API_TOKEN || !PHONE_NUMBER_ID) throw new Error('WhatsApp API tokens not configured')

  const url = `https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_TOKEN}`
    },
    body: JSON.stringify(templatePayload)
  })

  const json = await res.json()
  if (!res.ok) throw new Error(JSON.stringify(json))
  return json
}

export function buildManagerApprovalPayload(employee) {
  // Example payload structure for WhatsApp template with quick-reply buttons
  return {
    messaging_product: 'whatsapp',
    to: employee.whatsapp_number,
    type: 'interactive',
    interactive: {
      type: 'button',
      header: { type: 'text', text: `Approval: ${employee.full_name}` },
      body: { text: `Employee: ${employee.full_name}\nIqama: ${employee.iqama_number}\nExpiry: ${employee.iqama_expiry_date}` },
      action: {
        buttons: [
          { type: 'reply', reply: { id: 'renew_3', title: '3 മാസം' } },
          { type: 'reply', reply: { id: 'renew_6', title: '6 മാസം' } },
          { type: 'reply', reply: { id: 'renew_9', title: '9 മാസം' } },
          { type: 'reply', reply: { id: 'renew_12', title: '12 മാസം' } },
          { type: 'reply', reply: { id: 'decline', title: 'അനുമതി ഇല്ല' } }
        ]
      }
    }
  }
}
