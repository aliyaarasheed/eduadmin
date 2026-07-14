import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import Modal from '../components/Modal'
import { api } from '../data/api'
import type { Course } from '../types'

export default function Courses(){
  const [courses,setCourses] = useState<Course[]>([])
  const [open,setOpen] = useState(false)
  const [form,setForm] = useState({name:'',duration:'',fee:0})

  useEffect(()=>{ api.getCourses().then(setCourses) },[])

  async function submit(e:React.FormEvent){
    e.preventDefault()
    await api.addCourse({ name: form.name, duration: form.duration, fee: Number(form.fee) })
    const list = await api.getCourses()
    setCourses(list)
    setOpen(false)
    setForm({name:'',duration:'',fee:0})
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Courses</h2>
        <button className="px-3 py-1.5 rounded bg-[var(--amber)] text-white" onClick={()=>setOpen(true)}>+ New Course</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {courses.map(c=> (
          <Card key={c.id} className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div>
                <div className="text-lg font-semibold" style={{color:'var(--navy)'}}>{c.name}</div>
                <div className="text-xs text-muted">Duration: {c.duration}</div>
              </div>
              <div className="text-sm font-bold">₹{c.fee?.toLocaleString('en-IN')}</div>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={open} onClose={()=>setOpen(false)} title="Create course">
        <form onSubmit={submit} className="flex flex-col gap-3">
          <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Course name
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full mt-1 p-2 rounded border" />
          </label>
          <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Duration
            <input value={form.duration} onChange={e=>setForm({...form,duration:e.target.value})} className="w-full mt-1 p-2 rounded border" />
          </label>
          <label className="text-sm font-medium" style={{color:'var(--navy)'}}>Fee
            <input type="number" value={form.fee} onChange={e=>setForm({...form,fee:Number(e.target.value)})} className="w-full mt-1 p-2 rounded border" />
          </label>
          <div className="flex justify-end gap-2"><button type="button" onClick={()=>setOpen(false)} className="px-3 py-1.5 rounded border">Cancel</button><button className="px-3 py-1.5 rounded bg-[var(--navy)] text-white">Create</button></div>
        </form>
      </Modal>
    </div>
  )
}
