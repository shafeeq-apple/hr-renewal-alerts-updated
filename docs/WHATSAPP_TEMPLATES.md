WHATSAPP MESSAGE TEMPLATES (Malayalam — simple conversational)

Manager approval message (card per employee):

Header: "നിങ്ങളുടെ അംഗീകാരം ആവശ്യമാണ്"
Body:
"എമ്മാൻ ബേക്കറിയുടെ സ്റ്റാഫ്\n
പേര്: {full_name}\n
Iqama: {iqama_number}\n
കാലഹരണ തീയതി: {iqama_expiry_date}\n
ദയവ് ചെയ്തു തിരഞ്ഞെടുക്കുക:"

Buttons (reply quick-buttons):
- "3 മാസം" (reply id: renew_3)
- "6 മാസം" (reply id: renew_6)
- "9 മാസം" (reply id: renew_9)
- "12 മാസം" (reply id: renew_12)
- "അനുമതി ഇല്ല" (reply id: decline)

Acknowledgement to manager after selection:
- "നന്ദി — നിങ്ങളുടെ തീരുമാനം രേഖപ്പെടുത്തിയിരിക്കുന്നു" (simple thank you message)

Payment officer message (after manager approves):
Body:
"പേയ്മെന്റ് ആവശ്യമാണ് — {full_name} (Iqama {iqama_number}) - മാനേജർ {approved_duration} അനുവദിച്ചു. ദയവായി താഴെ ചെന്ന് 'പേയ്‌മെന്റ് പൂർത്തിയായി' എന്നൊരു ബട്ടൺ അമർത്തുക."
Button:
- "പേയ്‌മെന്റ് പൂർത്തിയായി" (reply id: payment_completed)

Acknowledgement to payment officer after confirmation:
- "നന്ദി — പേയ്മെന്റ് സ്ഥിരീകരിച്ചു."

Notes for Google AI Studio implementer:
- Use WhatsApp interactive messages with reply buttons (no free-text allowed).
- All payloads must include metadata linking the message to the approval record (approval id, employee id).
- Only accept replies from the expected phone numbers (manager/payment officer) — ignore other senders.
