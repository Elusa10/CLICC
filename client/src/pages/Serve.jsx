import React, { useState } from 'react'


export default function Serve(){
const [form, setForm] = useState({name:'', email:'', phone:'', area:'', bio:''})
const [sent, setSent] = useState(false)
function submit(e){
e.preventDefault()
console.log(form)
setSent(true)
}
return (
<div className="max-w-2xl">
<h1 className="font-serif text-gold text-2xl">Serve With Us</h1>
<p className="text-gray-300">Tell us about yourself and where you'd love to serve.</p>
{sent ? (<div className="mt-4 p-4 bg-green-800 rounded">Thank you — we will be in touch.</div>) : (
<form onSubmit={submit} className="mt-4 grid grid-cols-1 gap-4">
<input className="p-3 rounded bg-[#031726]" placeholder="Full name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
<input className="p-3 rounded bg-[#031726]" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} />
<input className="p-3 rounded bg-[#031726]" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} />
<select className="p-3 rounded bg-[#031726]" value={form.area} onChange={e=>setForm({...form, area: e.target.value})}>
<option value="">Select area to serve</option>
<option>Worship Team</option>
<option>Hospitality</option>
<option>Children's Ministry</option>
<option>Youth Ministry</option>
<option>Outreach</option>
<option>Administration</option>
</select>
<textarea className="p-3 rounded bg-[#031726]" placeholder="Tell us about any experience or gifts" value={form.bio} onChange={e=>setForm({...form, bio: e.target.value})} />
<button className="px-5 py-2 border border-gold rounded text-gold">Submit</button>
</form>
)}
</div>
)
}