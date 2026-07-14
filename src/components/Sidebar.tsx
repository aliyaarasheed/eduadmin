import React from 'react'
import { NavLink } from 'react-router-dom'

const NAV = [
  {key:'dashboard',label:'Dashboard',to:'/'},
  {key:'courses',label:'Courses',to:'/courses'},
  {key:'students',label:'Students',to:'/students'},
  {key:'batches',label:'Batches',to:'/batches'},
  {key:'attendance',label:'Attendance',to:'/attendance'},
  {key:'tests',label:'Tests',to:'/tests'},
  {key:'materials',label:'Study Materials',to:'/materials'},
  {key:'ai',label:'AI Question Generator',to:'/ai'},
  {key:'timetable',label:'Timetable',to:'/timetable'},
  {key:'notifications',label:'Notifications',to:'/notifications'},
  {key:'fees',label:'Fees',to:'/fees'},
  {key:'reports',label:'Reports',to:'/reports'},
  {key:'settings',label:'Settings',to:'/settings'},
]

export default function Sidebar(){
  return (
    <aside className="w-60 flex-shrink-0 hidden lg:block" style={{background:'#fff',borderRight:'1px solid var(--line)'}}>
      <div className="px-3 py-2 text-xs font-bold uppercase tracking-wide" style={{color:'#fff',background:'var(--navy)'}}>Main Menu</div>
      <nav className="flex-1 flex flex-col">
        {NAV.map(n=> (
          <NavLink key={n.key} to={n.to} className={({isActive})=>`flex items-center gap-2.5 px-4 py-2.5 text-sm text-left border-b ${isActive? 'bg-[var(--navy)] text-white font-semibold':''}`}>{n.label}</NavLink>
        ))}
      </nav>
      <div className="px-4 py-3 text-xs" style={{color:'var(--muted)',borderTop:'1px solid var(--line)'}}>ERP v2.3 · Academic Year 2026-27</div>
    </aside>
  )
}
