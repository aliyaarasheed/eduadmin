import React from 'react'
import Card from '../components/Card'
import { genTimetable, DAYS, SLOTS } from '../data/mockData'

export default function Timetable(){
  const grid = genTimetable()
  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Timetable</h2>
      <Card>
        <table className="w-full text-xs" style={{borderSpacing:6}}>
          <thead>
            <tr><th></th>{DAYS.map(d=> <th key={d} className="text-left" style={{color:'var(--navy)'}}>{d}</th>)}</tr>
          </thead>
          <tbody>
            {SLOTS.map(slot=> (
              <tr key={slot}><td className="font-semibold" style={{color:'var(--muted)'}}>{slot}</td>{DAYS.map(d=>{
                const cell = grid[d][slot]
                return <td key={d+slot} className="align-top">{cell ? <div className="p-2 rounded-lg" style={{background:'#EEF0FA',minWidth:120}}><div className="font-semibold" style={{color:'var(--navy)'}}>{cell.batch}</div><div style={{color:'var(--muted)'}}>{cell.faculty}</div></div> : <div className="p-2 rounded-lg text-center" style={{background:'#F7F6F1',color:'var(--muted)'}}>—</div>}</td>
              })}</tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  )
}
