import { verifyHookdeckSignature } from '../../lib/hookdeck'
import { supabase } from '../../lib/supabase'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const signature = req.headers['x-hookdeck-signature'] || req.headers['x-signature'] || ''
  const rawBody = JSON.stringify(req.body)
  const ok = verifyHookdeckSignature(rawBody, signature)
  if (!ok) {
    return res.status(401).json({ error: 'Invalid signature' })
  }

  const event = req.body
  // Event routing placeholder. Google AI Studio will add robust routing.

  // Example: manager pressed a reply button. Update approval record and notify payment officer.
  try {
    // Process event by matching event.payload to pending approvals
    // Placeholder: store raw webhook in audit_logs
    await supabase.from('audit_logs').insert([{ event_type: 'webhook_received', payload: event }])
  } catch (e) {
    console.error(e)
  }

  res.status(200).json({ ok: true })
}
