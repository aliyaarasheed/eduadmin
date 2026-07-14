import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../data/api'
import Card from '../components/Card'
import type { Student } from '../types'
import MiniLineChart from '../components/charts/MiniLineChart'
import Badge from '../components/Badge'
import Modal from '../components/Modal'

export default function StudentProfile(){
  const { id } = useParams()
  const [student,setStudent] = useState<Student | null>(null)
  const [tests,setTests] = useState<any[]>([])
  const [attendance,setAttendance] = useState<{day:string;pct:number}[]>([])
  const [msgOpen,setMsgOpen] = useState(false)
  const [message,setMessage] = useState('')

  useEffect(()=>{
    if(!id) return
    api.getStudent(id).then(s=> setStudent(s || null))
    api.getStudentTests(id).then(setTests)
    api.getStudentAttendance(id).then(setAttendance)
  },[id])

  if(!student) return <div>Loading...</div>

  async function sendMessage(){
    await api.sendMessage(student.id, message)
    setMsgOpen(false)
    setMessage('')
    alert('Message queued')
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">{student.name}</h2>
        <div className="text-sm text-muted">Joined: {student.joined}</div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <Card>
          <div className="mb-2"><strong>Batch:</strong> {student.batchId}</div>
          <div className="mb-2"><strong>Phone:</strong> {student.phone}</div>
          <div className="mb-2"><strong>Email:</strong> {student.email}</div>
          <div className="mb-2"><strong>Attendance:</strong> {student.attendancePct}%</div>
          <div className="mb-2"><strong>Average score:</strong> {student.avgScore}%</div>
          <div className="mt-3">
            <button className="px-3 py-1.5 rounded bg-[var(--navy)] text-white mr-2" onClick={()=>setMsgOpen(true)}>Send Message</button>
            <button className="px-3 py-1.5 rounded border">Queue SMS</button>
          </div>
        </Card>

        <div className="lg:col-span-2">
          <Card className="mb-4">
            <div className="text-sm font-semibold mb-2">Attendance — last 7 days</div>
            <MiniLineChart data={attendance} dataKey="pct" labelKey="day" height={130} min={50} max={100} />
          </Card>

          <Card>
            <div className="text-sm font-semibold mb-2">Recent tests</div>
            <div className="flex flex-col gap-2">
              {tests.map((t,i)=> (
                <div key={i} className="p-2 rounded-lg" style={{background:'#F7F6F1'}}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium" style={{color:'var(--navy)'}}>{t.title}</div>
                      <div className="text-xs text-muted">{t.batch} · {t.date}</div>
                    </div>
                    <Badge tone="teal">{t.score}/{t.max}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Modal open={msgOpen} onClose={()=>setMsgOpen(false)} title={`Message ${student.name}`}>
        <div className="flex flex-col gap-2">
          <textarea value={message} onChange={e=>setMessage(e.target.value)} className="w-full p-2 rounded border" rows={6} />
          <div className="flex justify-end gap-2"><button onClick={()=>setMsgOpen(false)} className="px-3 py-1.5 rounded border">Cancel</button><button onClick={sendMessage} className="px-3 py-1.5 rounded bg-[var(--navy)] text-white">Send</button></div>
        </div>
      </Modal>
    </div>
  )
}
