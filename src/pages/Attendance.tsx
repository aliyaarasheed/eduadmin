import React from 'react'
import Card from '../components/Card'
import { STUDENTS_SEED, batchSeed } from '../data/mockData'

export default function Attendance(){
  const batches = batchSeed
  const students = STUDENTS_SEED
  const roster = students.filter(s=>s.batchId===batches[0].id)
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Attendance</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card p-4 lg:col-span-2 overflow-x-auto">
          <table className="w-full text-sm" style={{borderCollapse:'collapse'}}>
            <thead><tr className="bg-[#F7F6F1]"><th className="px-3 py-2">Student</th><th className="px-3 py-2">Mark</th></tr></thead>
            <tbody>
              {roster.map(s=> (
                <tr key={s.id} className="border-t" style={{borderColor:'var(--line)'}}>
                  <td className="px-3 py-2 font-medium" style={{color:'var(--navy)'}}>{s.name}</td>
                  <td className="px-3 py-2">Present</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col gap-4">
          <Card><div className="text-sm font-semibold">Weekly trend — {batches[0].name}</div></Card>
          <Card><div className="text-sm font-semibold">Auto absentee alert</div></Card>
        </div>
      </div>
    </div>
  )
}
