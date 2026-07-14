export type Course = {
  id: string
  name: string
  duration?: string
  fee?: number
  batches?: number
}

export type Batch = {
  id: string
  course: string
  name: string
  faculty: string
  capacity: number
  enrolled: number
  schedule?: string
}

export type Student = {
  id: string
  name: string
  batchId: string
  course: string
  phone?: string
  email?: string
  status?: string
  feeStatus?: string
  attendancePct?: number
  avgScore?: number
  joined?: string
}

export type Test = {
  id: string
  title: string
  batch: string
  date: string
  avg: number
  max: number
  submissions: number
  questions?: string[]
}

export type Material = {
  id: string
  title: string
  type: string
  batch: string
  uploaded: string
}

export type Announcement = {
  id: string
  title: string
  audience: string
  channel: string
  date: string
}
