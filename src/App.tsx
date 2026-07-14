import React from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import StudentProfile from './pages/StudentProfile'
import Courses from './pages/Courses'
import Batches from './pages/Batches'
import Attendance from './pages/Attendance'
import Tests from './pages/Tests'
import Materials from './pages/Materials'
import AI from './pages/AI'
import Timetable from './pages/Timetable'
import Notifications from './pages/Notifications'
import Fees from './pages/Fees'
import Reports from './pages/Reports'
import Settings from './pages/Settings'
import Login from './pages/Login'
import ProtectedRoute from './auth/ProtectedRoute'

export default function App(){
  return (
    <MainLayout>
      <Routes>
        <Route path="/login" element={<Login/>} />

        <Route path="/" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
        <Route path="/students" element={<ProtectedRoute><Students/></ProtectedRoute>} />
        <Route path="/students/:id" element={<ProtectedRoute><StudentProfile/></ProtectedRoute>} />
        <Route path="/courses" element={<ProtectedRoute><Courses/></ProtectedRoute>} />
        <Route path="/batches" element={<ProtectedRoute><Batches/></ProtectedRoute>} />
        <Route path="/attendance" element={<ProtectedRoute><Attendance/></ProtectedRoute>} />
        <Route path="/tests" element={<ProtectedRoute><Tests/></ProtectedRoute>} />
        <Route path="/materials" element={<ProtectedRoute><Materials/></ProtectedRoute>} />
        <Route path="/ai" element={<ProtectedRoute><AI/></ProtectedRoute>} />
        <Route path="/timetable" element={<ProtectedRoute><Timetable/></ProtectedRoute>} />
        <Route path="/notifications" element={<ProtectedRoute><Notifications/></ProtectedRoute>} />
        <Route path="/fees" element={<ProtectedRoute><Fees/></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute><Reports/></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute allowedRoles={["admin"]}><Settings/></ProtectedRoute>} />
      </Routes>
    </MainLayout>
  )
}
