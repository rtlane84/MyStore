const requestForm = document.getElementById('request-form')
requestForm.addEventListener('input', () => {
 document.getElementById('request-ready').hidden = true
})
requestForm.addEventListener('submit', event => {
 event.preventDefault()
 const data = new FormData(requestForm)
 const value = key => String(data.get(key) || '').trim()
 const idea = document.getElementById('request-idea')
 idea.setCustomValidity(value('idea') ? '' : 'Please describe your idea.')
 const name = document.getElementById('request-name')
 name.setCustomValidity(value('name') ? '' : 'Please enter your name.')
 if (!requestForm.reportValidity()) return
 const body = [
  'Hello Layerform,', '', 'I’d like to discuss a custom print.', '',
  `Name: ${value('name')}`, `Email: ${value('email')}`, '',
  `Idea: ${value('idea')}`, '', `Dimensions / model: ${value('fit') || 'Not sure yet'}`,
  `Quantity: ${value('quantity')}`, `Preferred color: ${value('color') || 'Open to suggestions'}`,
  `Reference: ${value('reference') || 'None supplied'}`
 ].join('\n')
 document.getElementById('request-draft').value = body
 document.getElementById('request-mail').href = `mailto:ronnie@lanetechwv.com?subject=${encodeURIComponent('Custom print request')}&body=${encodeURIComponent(body)}`
 document.getElementById('request-status').textContent = 'Not sent yet. Send the email to complete your request.'
 document.getElementById('request-ready').hidden = false
 document.getElementById('request-ready-title').focus()
})
for (const id of ['request-name', 'request-idea']) {
 document.getElementById(id).addEventListener('input', event => event.target.setCustomValidity(''))
}
document.getElementById('copy-request').addEventListener('click', async () => {
 const draft = document.getElementById('request-draft')
 const status = document.getElementById('request-status')
 try {
  await navigator.clipboard.writeText(draft.value)
  status.textContent = 'Copied. Paste into an email to ronnie@lanetechwv.com and send when ready.'
 } catch {
  draft.focus()
  draft.select()
  status.textContent = 'Select and copy the draft, then paste it into your email app.'
 }
})
