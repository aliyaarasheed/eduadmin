import React, { useEffect, useState } from 'react'
import Card from '../components/Card'
import Modal from '../components/Modal'
import { api } from '../data/api'
import type { Test } from '../types'

type PreviewRow = { id:string; title:string; batch:string; date:string; max:number; submissions:number; questions:string[] }

export default function Tests(){
  const [tests,setTests] = useState<Test[]>([])
  const [showNew,setShowNew] = useState(false)
  const [showAI,setShowAI] = useState(false)
  const [showImportPreview,setShowImportPreview] = useState(false)
  const [importPreview,setImportPreview] = useState<PreviewRow[]>([])
  const [form,setForm] = useState({title:'',batch:'',max:100})
  const [aiInput,setAiInput] = useState('')
  const [aiResults,setAiResults] = useState<{id:string;q:string}[]>([])
  const [fileLoading,setFileLoading] = useState(false)

  useEffect(()=>{ api.getTests().then(setTests) },[])

  async function createTest(e?:React.FormEvent){
    if(e) e.preventDefault()
    await api.addTest({ title: form.title || 'Untitled Test', batch: form.batch || 'General', date: new Date().toISOString().slice(0,10), max: Number(form.max) })
    setTests(await api.getTests())
    setShowNew(false)
    setForm({title:'',batch:'',max:100})
  }

  async function generate(){
    const promptText = aiInput || 'Summarize the uploaded document and generate practice questions.'
    const res = await api.aiGenerateQuestions(promptText, 6)
    setAiResults(res)
  }

  async function generateWithLLM(){
    const promptText = aiInput || 'Summarize the uploaded document and generate practice questions.'
    const res = await api.aiGenerateQuestionsLLM(promptText, 6)
    setAiResults(res)
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>){
    const file = e.target.files?.[0]
    if(!file) return
    setFileLoading(true)
    try{
      if(file.type==='application/pdf' || file.name.endsWith('.pdf')){
        const data = await file.arrayBuffer()
        const pdfjsLib = await import('https://unpkg.com/pdfjs-dist@3.10.111/legacy/build/pdf.js')
        ;(pdfjsLib as any).GlobalWorkerOptions.workerSrc = 'https://unpkg.com/pdfjs-dist@3.10.111/build/pdf.worker.min.js'
        const doc = await (pdfjsLib as any).getDocument({ data }).promise
        let text = ''
        for(let i=1;i<=doc.numPages;i++){
          const page = await doc.getPage(i)
          const content = await page.getTextContent()
          const strs = content.items.map((it:any)=>it.str||'').join(' ')
          text += strs + '\n'
        }
        setAiInput(text)
      } else {
        const txt = await file.text()
        setAiInput(txt)
      }
    }catch(err){
      console.error('File parse error',err)
      alert('Failed to parse file')
    }finally{ setFileLoading(false) }
    if(e.target) e.target.value = ''
  }

  function updateQuestion(id:string, text:string){ setAiResults(prev=> prev.map(p=> p.id===id ? { ...p, q:text } : p)) }

  async function addQuestionsToBank(){
    const title = 'AI Generated - ' + (new Date().toISOString().slice(0,10))
    const questions = aiResults.map(r=> r.q)
    await api.addTest({ title, batch: 'AI', date: new Date().toISOString().slice(0,10), max: 100, questions })
    setTests(await api.getTests())
    setShowAI(false)
    setAiResults([])
    setAiInput('')
  }

  function exportJSON(data: Test[]){
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `eduadmin-tests-${new Date().toISOString().slice(0,10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  function escapeCsv(s:string){ if(!s) return ''; return '"'+s.replace(/"/g,'""')+'"' }

  function exportCSV(data: Test[]){
    const headers = ['id','title','batch','date','max','submissions','questions']
    const rows = data.map(d=> [d.id, escapeCsv(d.title), d.batch, d.date, String(d.max), String(d.submissions), '"'+(d.questions? d.questions.map(q=>q.replace(/"/g,'""')).join('||') : '')+'"'].join(','))
    const csv = headers.join(',') + '\n' + rows.join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `eduadmin-tests-${new Date().toISOString().slice(0,10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function handleImportFile(e: React.ChangeEvent<HTMLInputElement>){
    const file = e.target.files?.[0]
    if(!file) return
    try{
      const text = await file.text()
      const rows: PreviewRow[] = []
      if(file.name.endsWith('.json')){
        const objs = JSON.parse(text) as Test[]
        for(const o of objs){ rows.push({ id: 'imp'+Math.random().toString(36).slice(2,9), title: o.title||'Imported', batch: o.batch||'Imported', date: o.date||new Date().toISOString().slice(0,10), max: o.max||100, submissions: o.submissions||0, questions: o.questions || [] }) }
      } else if(file.name.endsWith('.csv')){
        const lines = text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean)
        lines.shift()
        for(const line of lines){
          const parts = line.split(',')
          const title = parts[1] ? parts[1].replace(/^"|"$/g,'').replace(/""/g,'"') : 'Imported'
          const batch = parts[2] || 'Imported'
          const date = parts[3] || new Date().toISOString().slice(0,10)
          const max = Number(parts[4]||100)
          const submissions = Number(parts[5]||0)
          let questions: string[] = []
          const qcol = parts.slice(6).join(',')
          if(qcol){ const qstr = qcol.replace(/^"|"$/g, ''); questions = qstr.split('||') }
          rows.push({ id: 'imp'+Math.random().toString(36).slice(2,9), title, batch, date, max, submissions, questions })
        }
      }
      setImportPreview(rows)
      setShowImportPreview(true)
    }catch(err){ console.error('Import failed',err); alert('Import failed') }
    finally{ if(e.target) e.target.value = '' }
  }

  function updatePreviewField(id:string, field:keyof PreviewRow, value:any){ setImportPreview(prev=> prev.map(r=> r.id===id ? ({ ...r, [field]: value }) : r)) }
  function removePreviewRow(id:string){ setImportPreview(prev=> prev.filter(r=> r.id!==id)) }

  async function confirmImport(){ if(!importPreview || importPreview.length===0) return; for(const r of importPreview){ await api.addTest({ title: r.title, batch: r.batch, date: r.date, max: r.max, submissions: r.submissions, questions: r.questions }) } setTests(await api.getTests()); setImportPreview([]); setShowImportPreview(false); alert('Imported ' + String(importPreview.length) + ' tests') }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Tests & Study Materials</h2>
        <div className="flex gap-2">
          <button onClick={()=>setShowAI(true)} className="px-3 py-1.5 rounded border">AI Question Generator</button>
          <button onClick={()=>setShowNew(true)} className="px-3 py-1.5 rounded bg-[var(--amber)] text-white">+ New Test</button>
          <button onClick={async ()=>{ const data = await api.getTests(); exportJSON(data) }} className="px-3 py-1.5 rounded border">Export JSON</button>
          <button onClick={async ()=>{ const data = await api.getTests(); exportCSV(data) }} className="px-3 py-1.5 rounded border">Export CSV</button>
          <input id="import-file" type="file" accept=".json,.csv" onChange={handleImportFile} style={{display:'none'}} />
          <button onClick={()=>document.getElementById('import-file')?.click()} className="px-3 py-1.5 rounded border">Import</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="card p-5">
          <div className="text-sm font-semibold mb-3">Recent tests</div>
          <div className="flex flex-col gap-3">
            {tests.map(t=> (
              <div key={t.id} className="p-3 rounded-lg bg-[#F7F6F1]"><div className="font-medium" style={{color:'var(--navy)'}}>{t.title}</div><div className="text-xs text-muted">{t.batch} · {t.date} · {t.submissions} submissions</div></div>
            ))}
          </div>
        </div>
        <div className="card p-5">
          <div className="text-sm font-semibold mb-3">Study materials</div>
        </div>
      </div>

      <Modal open={showNew} onClose={()=>setShowNew(false)} title="Create new test">
        <form onSubmit={createTest} className="flex flex-col gap-3">
          <label className="text-sm font-medium">Test title
            <input className="w-full mt-1 p-2 rounded border" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} />
          </label>
          <label className="text-sm font-medium">Batch
            <input className="w-full mt-1 p-2 rounded border" value={form.batch} onChange={e=>setForm({...form,batch:e.target.value})} />
          </label>
          <label className="text-sm font-medium">Max marks
            <input type="number" className="w-full mt-1 p-2 rounded border" value={form.max} onChange={e=>setForm({...form,max:Number(e.target.value)})} />
          </label>
          <div className="flex justify-end gap-2"><button type="button" onClick={()=>setShowNew(false)} className="px-3 py-1.5 rounded border">Cancel</button><button className="px-3 py-1.5 rounded bg-[var(--navy)] text-white">Create test</button></div>
        </form>
      </Modal>

      <Modal open={showImportPreview} onClose={()=>{ setShowImportPreview(false); setImportPreview([]) }} title="Import preview">
        <div className="flex flex-col gap-3 max-h-[60vh] overflow-auto">
          {importPreview.length===0 && <div className="text-sm text-muted">No rows to import.</div>}
          {importPreview.map((r,idx)=> (
            <div key={r.id} className="p-3 rounded bg-[#F7F6F1]">
              <div className="flex items-center justify-between">
                <div className="font-medium">Row {idx+1}</div>
                <button className="text-xs text-red-600" onClick={()=>removePreviewRow(r.id)}>Remove</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                <input className="p-2 rounded border" value={r.title} onChange={e=>updatePreviewField(r.id,'title', e.target.value)} />
                <input className="p-2 rounded border" value={r.batch} onChange={e=>updatePreviewField(r.id,'batch', e.target.value)} />
                <input className="p-2 rounded border" value={r.date} onChange={e=>updatePreviewField(r.id,'date', e.target.value)} />
                <input type="number" className="p-2 rounded border" value={r.max} onChange={e=>updatePreviewField(r.id,'max', Number(e.target.value))} />
              </div>
              <div className="mt-2">
                <div className="text-xs text-muted mb-1">Questions (one per line)</div>
                <textarea className="w-full p-2 rounded border" rows={4} value={r.questions.join('\n')} onChange={e=>updatePreviewField(r.id,'questions', e.target.value.split(/\n+/).map(s=>s.trim()).filter(Boolean))} />
              </div>
            </div>
          ))}
          <div className="flex justify-end gap-2">
            <button className="px-3 py-1.5 rounded border" onClick={()=>{ setShowImportPreview(false); setImportPreview([]) }}>Cancel</button>
            <button className="px-3 py-1.5 rounded bg-[var(--navy)] text-white" onClick={confirmImport}>Import selected</button>
          </div>
        </div>
      </Modal>

      <Modal open={showAI} onClose={()=>setShowAI(false)} title="AI-powered question generation">
        <div className="flex flex-col gap-3">
          <p className="text-sm text-muted">Paste document text or a summary and generate a draft question set.</p>
          <textarea className="w-full p-2 rounded border" rows={6} value={aiInput} onChange={e=>setAiInput(e.target.value)} />
          <div className="flex gap-2">
            <input type="file" accept=".pdf,.txt" onChange={handleFile} />
            <button onClick={generate} className="px-3 py-1.5 rounded bg-[var(--navy)] text-white">Generate (stub)</button>
            <button onClick={generateWithLLM} className="px-3 py-1.5 rounded bg-[var(--teal)] text-white">Generate with LLM</button>
            <button onClick={()=>{ setAiInput(''); setAiResults([]) }} className="px-3 py-1.5 rounded border">Clear</button>
          </div>
          {fileLoading && <div className="text-xs text-muted">Parsing file…</div>}
          {aiResults.length>0 && (
            <div>
              <div className="text-sm font-semibold mb-2">Generated questions</div>
              <div className="flex flex-col gap-2">
                {aiResults.map((q,idx)=> (
                  <div key={q.id} className="p-2 rounded bg-[#F7F6F1]">
                    <div className="text-xs text-muted mb-1">Question {idx+1}</div>
                    <textarea className="w-full p-2 rounded border" rows={2} value={q.q} onChange={e=>updateQuestion(q.id, e.target.value)} />
                  </div>
                ))}
              </div>
              <div className="flex justify-end mt-3"><button onClick={addQuestionsToBank} className="px-3 py-1.5 rounded bg-[var(--amber)]">Add to test bank</button></div>
            </div>
          )}
        </div>
      </Modal>
    </div>
  )
}
