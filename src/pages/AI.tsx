import React from 'react'
import Card from '../components/Card'

export default function AI(){
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">AI Question Generator</h2>
      <Card>
        <div className="text-sm">Upload a document and generate a draft question set from its content.</div>
      </Card>
    </div>
  )
}
