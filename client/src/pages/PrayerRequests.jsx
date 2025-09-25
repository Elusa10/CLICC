import React, { useState } from 'react'


export default function PrayerRequests(){
const [form, setForm] = useState({ name: '', prayer: '' })
const [sent, setSent] = useState(false)


function handleSubmit(e){
e.preventDefault()
// TODO: hook to backend endpoint to save prayer requests
console.log('prayer submitted', form)
setSent(true)
}


return (
<div className="max-w-2xl">
<h1 className="font-serif text-gold text-2xl">Prayer Requests</h1>
{sent ? (
<div className="mt-4 p-4 bg-green-800 rounded">Thank you — your prayer request has been received.</div>
) : (
<form onSubmit={handleSubmit} className="mt-4 space-y-4">
<input value={form.name} onChange={e=>setForm({...form, name: e.target.value})} placeholder="Your name" className="w-full p-3 rounded bg-[#031726]" />
<textarea value={form.prayer} onChange={e=>setForm({...form, prayer: e.target.value})} placeholder="Share your prayer request" className="w-full p-3 rounded bg-[#031726] h-36" />
<button className="px-5 py-2 border border-gold rounded text-gold">Send Prayer Request</button>
</form>
)}
</div>
)
}