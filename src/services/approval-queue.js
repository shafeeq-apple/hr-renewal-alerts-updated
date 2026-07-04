import { supabase } from '../lib/supabase'
import { sendWhatsAppTemplate, buildManagerApprovalPayload } from '../lib/whatsapp'

// Skeleton business logic. Google AI Studio will expand this during development.

export async function createApprovalRequestsForList(employeeList) {
  // Insert approvals into DB and send WhatsApp messages to manager for each employee
  for (const emp of employeeList) {
    // insert approval row (simplified)
    const { data, error } = await supabase.from('approvals').insert([{ employee_id: emp.id, status: 'pending', type: 'manager' }])
    if (error) console.error('DB error', error)

    // send WhatsApp
    const payload = buildManagerApprovalPayload(emp)
    try {
      await sendWhatsAppTemplate(process.env.MANAGER_WHATSAPP_NUMBER || '', payload)
    } catch (e) {
      console.error('WhatsApp send error', e)
    }
  }
}
