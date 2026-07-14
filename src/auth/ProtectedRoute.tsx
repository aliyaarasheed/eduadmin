import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'

type Props = {
  children: React.ReactElement
  allowedRoles?: Array<string>
}

export default function ProtectedRoute({ children, allowedRoles }: Props){
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (allowedRoles && !allowedRoles.includes(user.role)) return (
    <div className="p-6">
      <h2 className="text-lg font-bold">Not authorized</h2>
      <p className="text-sm mt-2">You do not have permission to view this page.</p>
    </div>
  )
  return children
}
