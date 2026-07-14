import React, { useState, useMemo, useEffect } from 'react'
import Card from '../components/Card'
import Badge from '../components/Badge'
import { api } from '../data/api'
import { batchSeed } from '../data/mockData'
import type { Student } from '../types'
import { Link } from 'react-router-dom'

export default function Students(){
  const [query,setQuery] = useState('')
  const [filter,setFilter] = useState('all')
  const [students,setStudents] = useState<Student[]>([])

  useEffect(()=>{ api.getStudents().then(setStudents) },[])

  const filtered = useMemo(()=> students.filter(s=> s.name.toLowerCase().includes(query.toLowerCase()) && (filter==='all' || (filter==='pending'? s.status==='pending' : s.feeStatus===filter) )),[students,query,filter])

  async function approve(id:string){
    await api.updateStudent(id,{ status: 'active' })
    setStudents(await api.getStudents())
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Student Management</h2>
      <div className="flex gap-3 mb-4">
        <input value={query} onChange={e=>setQuery(e.target.value)} className="p-2 rounded border" placeholder="Search students..." />
        <select value={filter} onChange={e=>setFilter(e.target.value)} className="p-2 rounded border">
          <option value="all">All students</option>
          <option value="pending">Pending admission</option>
          <option value="due">Fee due</option>
          <option value="overdue">Fee overdue</option>
        </select>
      </div>

      <Card>
        <table className="w-full text-sm" style={{borderCollapse:'collapse'}}>
          <thead>
            <tr className="bg-[#F7F6F1]"><th className="px-4 py-2 text-left">Name</th><th>Batch</th><th>Status</th><th>Attendance</th><th>Avg</th><th>Fee</th><th></th></tr>
          </thead>
          <tbody>
            {filtered.slice(0,50).map(s=> (
              <tr key={s.id} className="border-t" style={{borderColor:'var(--line)'}}>
                <td className="px-4 py-3 font-medium" style={{color:'var(--navy)'}}><Link to={`/students/${s.id}`}>{s.name}</Link></td>
                <td className="px-4 py-3">{batchSeed.find(b=>b.id===s.batchId)?.name}</td>
                <td className="px-4 py-3">{s.status==='pending'? <Badge tone="amber">Pending</Badge> : <Badge tone="teal">Active</Badge>}</td>
                <td className="px-4 py-3">{s.attendancePct}%</td>
                <td className="px-4 py-3">{s.avgScore}%</td>
                <td className="px-4 py-3">{s.feeStatus}</td>
                <td className="px-4 py-3 text-right">{s.status==='pending' && <button onClick={()=>approve(s.id)} className="px-2 py-1 rounded border">Approve</button>}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
