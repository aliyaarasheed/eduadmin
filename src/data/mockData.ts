import type { Course, Batch, Student, Test, Material, Announcement } from '../types'

export const COURSES: Course[] = [
  {id:'c1',name:'NEET Foundation',duration:'12 months',fee:45000,batches:2},
  {id:'c2',name:'JEE Advanced Crash',duration:'6 months',fee:38000,batches:1},
  {id:'c3',name:'Spoken English Pro',duration:'3 months',fee:9000,batches:2},
  {id:'c4',name:'Full Stack Dev Bootcamp',duration:'5 months',fee:52000,batches:1},
]

export const FACULTY = ['Dr. Meera Nair','Arun Kurup','Sandra Thomas','Vishnu P.S','Divya Menon']
export const ROOMS = ['Room A1','Room A2','Lab B1','Room C3','Seminar Hall']

export const batchSeed: Batch[] = [
  {id:'b1',course:'c1',name:'NEET-A Morning',faculty:'Dr. Meera Nair',capacity:40,enrolled:36,schedule:'Mon-Sat, 7:00–9:00 AM'},
  {id:'b1x',course:'c1',name:'NEET-B Evening',faculty:'Sandra Thomas',capacity:40,enrolled:29,schedule:'Mon-Sat, 5:00–7:00 PM'},
  {id:'b2',course:'c2',name:'JEE Crash 26',faculty:'Arun Kurup',capacity:30,enrolled:28,schedule:'Mon-Fri, 9:00–12:00 PM'},
  {id:'b3',course:'c3',name:'SEP Batch 4',faculty:'Divya Menon',capacity:20,enrolled:14,schedule:'Tue/Thu/Sat, 6:00–7:30 PM'},
  {id:'b3x',course:'c3',name:'SEP Batch 5',faculty:'Divya Menon',capacity:20,enrolled:9,schedule:'Mon/Wed/Fri, 4:00–5:30 PM'},
  {id:'b4',course:'c4',name:'FSD Cohort 3',faculty:'Vishnu P.S',capacity:25,enrolled:22,schedule:'Mon-Fri, 2:00–6:00 PM'},
]

const firstNames = ['Aiswarya','Rahul','Fathima','Nikhil','Sreelakshmi','Akhil','Devika','Midhun','Anjali','Rohan','Kavya','Sachin','Meera','Vishal','Neha','Adithya','Pooja','Gokul','Amritha','Sujith']
const lastNames = ['Menon','Nair','Pillai','Varma','Kurup','Thomas','Raj','Das','Krishnan','Mathew']

function genStudents(n:number): Student[]{
  const arr: Student[] = []
  for(let i=0;i<n;i++){
    const b = batchSeed[i % batchSeed.length]
    const fn = firstNames[i % firstNames.length]
    const ln = lastNames[(i*3+1) % lastNames.length]
    arr.push({
      id:'s'+(i+1),
      name:`${fn} ${ln}`,
      batchId:b.id,
      course:b.course,
      phone:`9${(700000000+i*137).toString().slice(0,9)}`,
      email:`${fn.toLowerCase()}.${ln.toLowerCase()}${i}@mail.com`,
      status: i%17===0?'pending':'active',
      feeStatus: i%5===0?'due':(i%9===0?'overdue':'paid'),
      attendancePct: 65 + ((i*7)%35),
      avgScore: 50 + ((i*11)%48),
      joined:'2026-0'+(1+(i%6))+'-'+(10+(i%18)),
    })
  }
  return arr
}

export const STUDENTS_SEED = genStudents(58)

export const TESTS_SEED: Test[] = [
  {id:'t1',title:'NEET Mock Test 7',batch:'NEET-A Morning',date:'2026-07-10',avg:64,max:720,submissions:34},
  {id:'t2',title:'JEE Physics Unit Test',batch:'JEE Crash 26',date:'2026-07-08',avg:58,max:100,submissions:27},
  {id:'t3',title:'Spoken English Assessment 2',batch:'SEP Batch 4',date:'2026-07-05',avg:72,max:100,submissions:13},
]

export const MATERIALS_SEED: Material[] = [
  {id:'m1',title:'Organic Chemistry Notes - Ch.12',type:'PDF',batch:'NEET-A Morning',uploaded:'2026-07-11'},
  {id:'m2',title:'Rotational Dynamics Lecture',type:'Video',batch:'JEE Crash 26',uploaded:'2026-07-09'},
  {id:'m3',title:'React Hooks Assignment',type:'Assignment',batch:'FSD Cohort 3',uploaded:'2026-07-12'},
]

export const ANNOUNCEMENTS_SEED: Announcement[] = [
  {id:'a1',title:'Fee due reminder — July batch',audience:'Parents',channel:'WhatsApp',date:'2026-07-13'},
  {id:'a2',title:'NEET Mock Test 7 results published',audience:'Students',channel:'App + WhatsApp',date:'2026-07-11'},
  {id:'a3',title:'Faculty meeting rescheduled to Friday',audience:'Faculty',channel:'App',date:'2026-07-10'},
]

export const DAYS = ['Mon','Tue','Wed','Thu','Fri','Sat']
export const SLOTS = ['7:00–9:00','9:00–11:00','11:00–1:00','2:00–4:00','4:00–6:00','6:00–8:00']

export function genTimetable(){
  const grid: Record<string,Record<string,any>> = {}
  DAYS.forEach(d=>{ grid[d]={}; SLOTS.forEach((s,i)=>{
    if((d.charCodeAt(0)+i)%3!==0){
      const b = batchSeed[(d.charCodeAt(0)+i)%batchSeed.length];
      grid[d][s] = {batch:b.name, faculty:b.faculty, room:ROOMS[(d.charCodeAt(0)+i)%ROOMS.length]};
    } else grid[d][s]=null;
  })});
  return grid
}
