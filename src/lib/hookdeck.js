import crypto from 'crypto'

const HOOKDECK_SECRET = process.env.HOOKDECK_SIGNING_SECRET || ''

export function verifyHookdeckSignature(rawBody, signature) {
  if (!HOOKDECK_SECRET) return false
  const hmac = crypto.createHmac('sha256', HOOKDECK_SECRET)
  hmac.update(rawBody)
  const digest = hmac.digest('hex')
  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(signature || ''))
}
