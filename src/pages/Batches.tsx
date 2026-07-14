import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import Modal from '../components/Modal'
import { api } from '../data/api'
import type { Batch, Course } from '../types'
import { COURSES as COURSES_SEED } from '../data/mockData'

export default function Batches(){
  const [batches,setBatches] = useState<Batch[]>([])
  const [courses,setCourses] = useState<Course[]>([])
  const [open,setOpen] = useState(false)
  const [form,setForm] = useState({name:'',course:courses[0]?.id||'',faculty:'',capacity:30,schedule:''})

  useEffect(()=>{ api.getBatches().then(setBatches); api.getCourses().then(setCourses) },[])

  useEffect(()=>{ if(courses.length && !form.course) setForm({...form,course:courses[0].id}) },[courses])

  async function submit(e:React.FormEvent){
    e.preventDefault()
    await api.addBatch({ name: form.name, course: form.course, faculty: form.faculty, capacity: Number(form.capacity), schedule: form.schedule })
    setBatches(await api.getBatches())
    setOpen(false)
    setForm({name:'',course:courses[0]?.id||'',faculty:'',capacity:30,schedule:''})
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Batches</h2>
        <button className="px-3 py-1.5 rounded bg-[var(--amber)] text-white" onClick={()=>setOpen(true)}>+ New Batch</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {batches.map(b=> (
          <Card key={b.id}>
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-lg font-semibold" style={{color:'var(--navy)'}}>{b.name}</div>
                <div className="text-xs text-muted">{b.faculty} · {b.schedule}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold">{b.enrolled}/{b.capacity}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={()=>setOpen(false)} title="Create new batch">
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Batch name
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full mt-1 p-2 rounded border" />
          </label>
          <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Course
            <select value={form.course} onChange={e=>setForm({...form,course:e.target.value})} className="w-full mt-1 p-2 rounded border">
              {courses.map(c=> <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </label>
          <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Faculty
            <input value={form.faculty} onChange={e=>setForm({...form,faculty:e.target.value})} className="w-full mt-1 p-2 rounded border" />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Capacity
              <input type="number" value={form.capacity} onChange={e=>setForm({...form,capacity:Number(e.target.value)})} className="w-full mt-1 p-2 rounded border" />
            </label>
            <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Schedule
              <input value={form.schedule} onChange={e=>setForm({...form,schedule:e.target.value})} className="w-full mt-1 p-2 rounded border" />
            </label>
          </div>
          <div className="flex justify-end gap-2"><button type="button" onClick={()=>setOpen(false)} className="px-3 py-1.5 rounded border">Cancel</button><button className="px-3 py-1.5 rounded bg-[var(--navy)] text-white">Create batch</button></div>
        </form>
      </Modal>
    </div>
  )
}
