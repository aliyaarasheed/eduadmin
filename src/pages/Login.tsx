import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth, Role } from '../auth/AuthContext'

export default function Login(){
  const { login } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [role, setRole] = useState<Role>('admin')

  function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    if (!name.trim()) return alert('Enter a display name')
    login(name.trim(), role)
    navigate('/')
  }

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">Sign in</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="block text-sm">Display name</label>
          <input value={name} onChange={e => setName(e.target.value)} className="w-full border px-2 py-1 rounded" />
        </div>
        <div>
          <label className="block text-sm">Role</label>
          <select value={role} onChange={e => setRole(e.target.value as Role)} className="w-full border px-2 py-1 rounded">
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
            <option value="student">Student</option>
          </select>
        </div>
        <div className="flex items-center justify-end">
          <button className="bg-blue-600 text-white px-4 py-1 rounded">Sign in</button>
        </div>
      </form>
    </div>
  )
}
