import { v4 as uid } from 'uuid'
import { COURSES as COURSES_SEED, batchSeed as BATCHES_SEED, STUDENTS_SEED, TESTS_SEED } from './mockData'
import type { Course, Batch } from '../types'
import type { Student, Test } from '../types'

// Persistent storage keys
const LS_PREFIX = 'eduadmin:'
const LS_KEYS = { courses: LS_PREFIX + 'courses', batches: LS_PREFIX + 'batches', students: LS_PREFIX + 'students', tests: LS_PREFIX + 'tests' }

function canUseLocalStorage(){ try{ return typeof window !== 'undefined' && !!window.localStorage }catch(e){return false} }

function loadFromStorage<T>(key:string, fallback:T): T {
  if(!canUseLocalStorage()) return structuredClone(fallback)
  try{
    const v = localStorage.getItem(key)
    if(!v) return structuredClone(fallback)
    return JSON.parse(v) as T
  }catch(e){ console.warn('ls load failed',e); return structuredClone(fallback) }
}

function saveToStorage<T>(key:string, value:T){ if(!canUseLocalStorage()) return; try{ localStorage.setItem(key, JSON.stringify(value)) }catch(e){ console.warn('ls save failed',e) } }

let COURSES: Course[] = loadFromStorage(LS_KEYS.courses, COURSES_SEED.map(c=>({ ...c })))
let BATCHES: Batch[] = loadFromStorage(LS_KEYS.batches, BATCHES_SEED.map(b=>({ ...b })))
let STUDENTS: Student[] = loadFromStorage(LS_KEYS.students, STUDENTS_SEED.map(s=>({ ...s })))
let TESTS: Test[] = loadFromStorage(LS_KEYS.tests, TESTS_SEED.map(t=>({ ...t })))

export const api = {
  // Courses
  getCourses: async (): Promise<Course[]> => {
    return structuredClone(COURSES)
  },
  addCourse: async (c: Omit<Course,'id'>): Promise<Course> => {
    const course: Course = { id: 'c'+Date.now(), ...c }
    COURSES.push(course)
    saveToStorage(LS_KEYS.courses, COURSES)
    return structuredClone(course)
  },
  updateCourse: async (id:string, patch: Partial<Course>) => {
    const idx = COURSES.findIndex(x=>x.id===id)
    if(idx===-1) throw new Error('Course not found')
    COURSES[idx] = { ...COURSES[idx], ...patch }
    saveToStorage(LS_KEYS.courses, COURSES)
    return structuredClone(COURSES[idx])
  },
  deleteCourse: async (id:string) => {
    COURSES = COURSES.filter(c=>c.id!==id)
    // Also remove batches of this course
    BATCHES = BATCHES.filter(b=>b.course!==id)
    saveToStorage(LS_KEYS.courses, COURSES)
    saveToStorage(LS_KEYS.batches, BATCHES)
    return true
  },

  // Batches
  getBatches: async (): Promise<Batch[]> => {
    return structuredClone(BATCHES)
  },
  addBatch: async (b: Omit<Batch,'id' | 'enrolled'>): Promise<Batch> => {
    const batch: Batch = { id: 'b'+Date.now(), enrolled:0, ...b }
    BATCHES.push(batch)
    saveToStorage(LS_KEYS.batches, BATCHES)
    return structuredClone(batch)
  },
  updateBatch: async (id:string, patch: Partial<Batch>) => {
    const idx = BATCHES.findIndex(x=>x.id===id)
    if(idx===-1) throw new Error('Batch not found')
    BATCHES[idx] = { ...BATCHES[idx], ...patch }
    saveToStorage(LS_KEYS.batches, BATCHES)
    return structuredClone(BATCHES[idx])
  },
  deleteBatch: async (id:string) => {
    BATCHES = BATCHES.filter(b=>b.id!==id)
    saveToStorage(LS_KEYS.batches, BATCHES)
    return true
  }
  ,

  // Students
  getStudents: async (): Promise<Student[]> => {
    return structuredClone(STUDENTS)
  },
  getStudent: async (id: string): Promise<Student | undefined> => {
    return structuredClone(STUDENTS.find(s=>s.id===id))
  },
  addStudent: async (s: Omit<Student,'id'>): Promise<Student> => {
    const student: Student = { id: 's'+Date.now(), ...s }
    STUDENTS.push(student)
    saveToStorage(LS_KEYS.students, STUDENTS)
    return structuredClone(student)
  },
  updateStudent: async (id:string, patch: Partial<Student>) => {
    const idx = STUDENTS.findIndex(x=>x.id===id)
    if(idx===-1) throw new Error('Student not found')
    STUDENTS[idx] = { ...STUDENTS[idx], ...patch }
    saveToStorage(LS_KEYS.students, STUDENTS)
    return structuredClone(STUDENTS[idx])
  },

  // Tests
  getTests: async (): Promise<Test[]> => {
    return structuredClone(TESTS)
  }
  ,
  addTest: async (t: Omit<Test,'id'|'avg'|'submissions'> & {avg?:number,submissions?:number, questions?:string[]}): Promise<Test> => {
    const test: Test = { id: 't'+Date.now(), avg: t.avg||0, submissions: t.submissions||0, questions: t.questions || [], ...t }
    TESTS.unshift(test)
    saveToStorage(LS_KEYS.tests, TESTS)
    return structuredClone(test)
  }

  ,

  // Student-specific utilities
  getStudentTests: async (studentId: string) => {
    // return tests with a mock score for the student
    return TESTS.map(t=>({ ...t, score: Math.round(((studentId.charCodeAt(1)||1) * (t.avg||50)) % (t.max||100)) }))
  },
  getStudentAttendance: async (studentId: string) => {
    // mock last 7 days attendance percentages
    const days = 7
    const base = (studentId.charCodeAt(1)||5) % 12
    const arr = Array.from({length:days}).map((_,i)=>({ day: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i%7], pct: 70 + ((base + i*3) % 30) }))
    return arr
  },
  sendMessage: async (studentId:string, message:string) => {
    console.log('Queued message to', studentId, message)
    return { ok:true }
  }
  ,
  // AI question generator (stub)
  aiGenerateQuestions: async (text:string, count=4) => {
    // naive stub: split sentences and form questions
    const sentences = (text || '').split(/[\.\n]+/).map(s=>s.trim()).filter(Boolean)
    const out = [] as {id:string; q:string}[]
    for(let i=0;i<count;i++){
      const src = sentences[i % sentences.length] || 'Explain the concept briefly.'
      out.push({ id: 'q'+(Date.now()+i), q: (i+1)+'. ' + src + ' — (draft question)'} )
    }
    return out
  }
  ,

  // LLM-backed question generation (uses Vite env variable VITE_OPENAI_API_KEY)
  aiGenerateQuestionsLLM: async (text:string, count=6) => {
    const key = (import.meta as any).env.VITE_OPENAI_API_KEY
    if(!key) return api.aiGenerateQuestions(text, count)
    try{
      const prompt = `Generate ${count} short exam-style questions (one per line) from the following content:\n\n${text}`
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type':'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ model: 'gpt-3.5-turbo', messages:[{role:'user',content:prompt}], max_tokens: 800 })
      })
      const data = await res.json()
      const content = data?.choices?.[0]?.message?.content || ''
      const lines = content.split(/\n+/).map((l:string)=>l.trim()).filter(Boolean).slice(0,count)
      return lines.map((q:string,i:number)=>({ id:'q'+(Date.now()+i), q }))
    }catch(err){
      console.error('LLM generate failed',err)
      return api.aiGenerateQuestions(text,count)
    }
  }
}
