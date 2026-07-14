import React from 'react'
import Card from '../components/Card'
import MiniLineChart from '../components/charts/MiniLineChart'
import MiniDonut from '../components/charts/MiniDonut'
import type { Student, Batch, Test } from '../types'
import { STUDENTS_SEED, TESTS_SEED, batchSeed } from '../data/mockData'

export default function Dashboard(){
  const students: Student[] = STUDENTS_SEED
  const batches: Batch[] = batchSeed
  const tests: Test[] = TESTS_SEED

  const totalStudents = students.length
  const activeBatches = batches.length
  const feeDue = students.filter(s=>s.feeStatus!=='paid').length
  const avgAttendance = Math.round(students.reduce((a,s)=>a+(s.attendancePct||0),0)/students.length)

  const attendanceTrend = [
    {day:'Mon',pct:88},{day:'Tue',pct:91},{day:'Wed',pct:85},{day:'Thu',pct:93},{day:'Fri',pct:89},{day:'Sat',pct:81},
  ]
  const feeSplit = [
    {name:'Paid',value:students.filter(s=>s.feeStatus==='paid').length,color:'#2E7D6E'},
    {name:'Due',value:students.filter(s=>s.feeStatus==='due').length,color:'#E8944A'},
    {name:'Overdue',value:students.filter(s=>s.feeStatus==='overdue').length,color:'#C1503F'},
  ]

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Good morning, here's today's snapshot</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card><div className="text-sm text-muted">Total Students</div><div className="text-3xl font-semibold">{totalStudents}</div></Card>
        <Card><div className="text-sm text-muted">Active Batches</div><div className="text-3xl font-semibold">{activeBatches}</div></Card>
        <Card><div className="text-sm text-muted">Avg. Attendance</div><div className="text-3xl font-semibold">{avgAttendance}%</div></Card>
        <Card><div className="text-sm text-muted">Fees Pending</div><div className="text-3xl font-semibold">{feeDue}</div></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="card p-5 lg:col-span-2">
          <div className="text-sm font-semibold mb-3" style={{color:'var(--navy)'}}>Weekly attendance trend</div>
          <MiniLineChart data={attendanceTrend} dataKey="pct" labelKey="day" min={70} max={100} color="var(--navy)" />
        </div>
        <div className="card p-5">
          <div className="text-sm font-semibold mb-3" style={{color:'var(--navy)'}}>Fee status split</div>
          <div className="flex justify-center"><MiniDonut data={feeSplit} /></div>
        </div>
      </div>
    </div>
  )
}
