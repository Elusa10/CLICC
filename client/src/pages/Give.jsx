import React from 'react'


export default function Give(){
return (
<div className="max-w-3xl">
<h1 className="font-serif text-gold text-2xl">Give</h1>
<p className="text-gray-300">Support the work of the ministry through one of the following methods.</p>
<div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="p-4 bg-[#041426] rounded">
<h3 className="font-semibold">Mpesa</h3>
<p className="text-gray-300 mt-2">Paybill: 123456 | Account: CLICC-GIVE</p>
</div>
<div className="p-4 bg-[#041426] rounded">
<h3 className="font-semibold">Bank Transfer</h3>
<p className="text-gray-300 mt-2">Bank: Example Bank | Account Name: Christ is Life Cornerstone Chapel | Account No: 0001234567</p>
</div>
</div>
<p className="mt-4 text-sm text-gray-400">Reach out if you need a receipt or confirmation.</p>
</div>
)
}