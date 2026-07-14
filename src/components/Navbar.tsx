import React from 'react'
import { useAuth } from '../auth/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Navbar(){
  const { user, logout } = useAuth()
  const nav = useNavigate()

  function handleAuthClick(){
    if (user) {
      logout()
      nav('/login')
    } else {
      nav('/login')
    }
  }

  return (
    <header className="flex items-center justify-between px-4 py-2 z-50" style={{background:'var(--navy-dark)',borderBottom:'3px solid var(--amber)'}}>
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-sm flex items-center justify-center font-bold text-sm" style={{background:'#fff',color:'var(--navy-dark)'}}>AV</div>
        <div>
          <div className="text-white text-sm font-bold leading-tight">APNI VIDHYA</div>
          <div className="text-xs leading-tight" style={{color:'#AFC6E0'}}>Learning & Skill Development — ERP Portal</div>
        </div>
      </div>
      <div className="flex items-center gap-4 text-xs" style={{color:'#D7E4F1'}}>
        <span className="hidden sm:inline">Tue, 14 Jul 2026</span>
        <span className="hidden sm:inline">|</span>
        {user ? (
          <>
            <span className="hidden sm:inline">{user.role === 'admin' ? 'Admin' : user.role === 'staff' ? 'Staff' : 'Student'}: {user.name}</span>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{background:'var(--amber)',color:'#fff'}}>{user.name.charAt(0).toUpperCase()}</div>
            <button onClick={handleAuthClick} className="ml-2 text-sm text-white underline">Sign out</button>
          </>
        ) : (
          <>
            <span className="hidden sm:inline">Guest</span>
            <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" style={{background:'var(--amber)',color:'#fff'}}>G</div>
            <button onClick={handleAuthClick} className="ml-2 text-sm text-white underline">Sign in</button>
          </>
        )}
      </div>
    </header>
  )
}
