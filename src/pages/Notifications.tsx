import React from 'react'
import Card from '../components/Card'
import { ANNOUNCEMENTS_SEED } from '../data/mockData'

export default function Notifications(){
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Notifications</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <form className="card p-5">
          <div className="text-sm font-semibold mb-1" style={{color:'var(--navy)'}}>Broadcast a message</div>
          <input className="p-2 rounded border w-full mb-2" placeholder="Message title" />
          <select className="p-2 rounded border w-full mb-2"><option>Students</option><option>Parents</option></select>
          <select className="p-2 rounded border w-full mb-2"><option>App</option><option>WhatsApp</option></select>
          <button className="px-3 py-2 rounded bg-[var(--navy)] text-white">Send broadcast</button>
        </form>
        <div className="card p-5 lg:col-span-2">
          <div className="text-sm font-semibold mb-3" style={{color:'var(--navy)'}}>Recent notifications</div>
          <div className="flex flex-col gap-3">
            {ANNOUNCEMENTS_SEED.map(a=> <div key={a.id} className="p-3 rounded-lg bg-[#F7F6F1]"><div className="font-medium" style={{color:'var(--navy)'}}>{a.title}</div><div className="text-xs text-muted">To: {a.audience} · {a.date}</div></div>)}
          </div>
        </div>
      </div>
    </div>
  )
}
