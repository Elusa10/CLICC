import React, { useState } from 'react'


export default function Contact(){
const [form, setForm] = useState({name:'', phone:'', message:''})
const whatsappNumber = '254700000000' // replace with church number


function handleSubmit(e){
e.preventDefault()
const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`
const url = `https://wa.me/${whatsappNumber}?text=${text}`
window.open(url, '_blank')
}
return (
<div className="max-w-3xl">
<h1 className="font-serif text-gold text-2xl">Contact Us</h1>
<p className="text-gray-300">Reach out — we'd love to hear from you.</p>
<div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-6">
<div>
<h3 className="font-semibold">Contact Information</h3>
<p className="text-gray-300 mt-2">Address: 123 Church Street, Nairobi</p>
<p className="text-gray-300 mt-1">Phone: +254 700 000 000</p>
<p className="text-gray-300 mt-1">Email: info@clicc.org</p>
<div className="mt-3 flex gap-3">
<a href="#" className="text-gray-400 hover:text-gold">Facebook</a>
<a href="#" className="text-gray-400 hover:text-gold">Instagram</a>
<a href="#" className="text-gray-400 hover:text-gold">YouTube</a>
</div>
</div>
<div>
<form onSubmit={handleSubmit} className="space-y-3">
<input className="w-full p-3 rounded bg-[#031726]" placeholder="Your name" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} />
<input className="w-full p-3 rounded bg-[#031726]" placeholder="Phone" value={form.phone} onChange={e=>setForm({...form, phone: e.target.value})} />
<textarea className="w-full p-3 rounded bg-[#031726]" placeholder="Message" value={form.message} onChange={e=>setForm({...form, message: e.target.value})} />
<button className="px-5 py-2 border border-gold rounded text-gold">Send via WhatsApp</button>
</form>
</div>
</div>
</div>
)
}