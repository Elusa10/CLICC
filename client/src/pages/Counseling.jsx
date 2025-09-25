import React, { useState } from 'react'


const services = [
{ id: 'marriage', title: 'Marriage Counseling', desc: 'Support for married couples seeking reconciliation, communication, and growth.' },
{ id: 'youth', title: 'Youth Counseling', desc: 'Guidance and mentoring for adolescents and young adults facing life transitions.' },
{ id: 'family', title: 'Family Counseling', desc: 'Helps families navigate conflict, parenting, and relational issues.' },
{ id: 'grief', title: 'Grief Counseling', desc: 'Support through loss and bereavement with pastoral care.' },
{ id: 'addiction', title: 'Addiction Counseling', desc: 'Care and recovery support for those battling addictions.' },
{ id: 'spiritual', title: 'Spiritual Counseling', desc: 'Pastoral guidance for spiritual struggles and growth.' }
]


export default function Counseling(){
const [selected, setSelected] = useState(services[0].id)
const svc = services.find(s=>s.id===selected)
return (
<div className="max-w-3xl">
<h1 className="font-serif text-gold text-2xl">Counseling Services</h1>
<p className="text-gray-300">We provide compassionate, confidential pastoral counseling across a range of needs.</p>


<div className="mt-4">
<label className="block text-sm text-gray-400">Choose a service</label>
<select className="mt-2 p-3 rounded bg-[#031726]" value={selected} onChange={e=>setSelected(e.target.value)}>
{services.map(s=> <option key={s.id} value={s.id}>{s.title}</option>)}
</select>


<div className="mt-4 p-4 bg-[#041426] rounded">
<h3 className="font-semibold">{svc.title}</h3>
<p className="text-gray-300 mt-2">{svc.desc}</p>
<p className="mt-2 text-sm text-gray-400">To request counseling, please contact us via the Contact page.</p>
</div>
</div>
</div>
)
}