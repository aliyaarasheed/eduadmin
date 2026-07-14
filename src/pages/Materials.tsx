import React from 'react'
import Card from '../components/Card'
import { MATERIALS_SEED } from '../data/mockData'

export default function Materials(){
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Study Materials</h2>
      <div className="grid grid-cols-1 gap-4">
        {MATERIALS_SEED.map(m=> (
          <Card key={m.id}>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium" style={{color:'var(--navy)'}}>{m.title}</div>
                <div className="text-xs text-muted">{m.batch} · uploaded {m.uploaded}</div>
              </div>
              <div className="text-sm font-semibold">{m.type}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
