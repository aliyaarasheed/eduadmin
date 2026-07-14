import React from 'react'
import Sidebar from '../components/Sidebar'
import Navbar from '../components/Navbar'

export default function MainLayout({children}:{children:React.ReactNode}){
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex flex-1 min-h-0">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <div className="px-5 lg:px-8 pt-3"><div className="text-sm text-muted">Home ›</div></div>
          <main className="flex-1 p-5 lg:p-8 pt-3 overflow-y-auto">{children}</main>
        </div>
      </div>
    </div>
  )
}
