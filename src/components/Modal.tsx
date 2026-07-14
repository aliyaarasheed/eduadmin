import React from 'react'

export default function Modal({open,onClose,title,children}:{open:boolean; onClose:()=>void; title?:string; children?:React.ReactNode}){
  if(!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{background:'rgba(22,26,43,0.45)'}} onClick={onClose}>
      <div className="card w-full max-w-lg p-6" onClick={e=>e.stopPropagation()}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold" style={{color:'var(--navy)'}}>{title}</h3>
          <button onClick={onClose} className="text-xl leading-none" style={{color:'var(--muted)'}}>&times;</button>
        </div>
        {children}
      </div>
    </div>
  )
}
