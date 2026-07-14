import React from 'react'

export default function MiniLineChart({data,dataKey,labelKey,height=180,color='var(--navy)',min, max}:{data:any[]; dataKey:string; labelKey:string; height?:number; color?:string; min?:number; max?:number}){
  const w=560,h=height,pad={t:14,r:14,b:24,l:30}
  const vals = data.map(d=>d[dataKey])
  const lo = min!==undefined?min:Math.min(...vals)
  const hi = max!==undefined?max:Math.max(...vals)
  const range = (hi-lo)||1
  const stepX = (w-pad.l-pad.r)/(data.length-1||1)
  const pts = data.map((d,i)=>{
    const x = pad.l + i*stepX
    const y = pad.t + (h-pad.t-pad.b) * (1 - (d[dataKey]-lo)/range)
    return [x,y]
  })
  const path = pts.map((p,i)=>(i===0?'M':'L')+p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h} style={{overflow:'visible'}}>
      {[0,0.5,1].map(f=>{
        const y = pad.t + (h-pad.t-pad.b)*f
        return <line key={String(f)} x1={pad.l} x2={w-pad.r} y1={y} y2={y} stroke="#E4EAF0" strokeWidth="1" />
      })}
      <path d={path} fill="none" stroke={color} strokeWidth="2.5" />
      {pts.map((p,i)=><circle key={i} cx={p[0]} cy={p[1]} r="3.2" fill={color} />)}
      {data.map((d,i)=><text key={i} x={pad.l+i*stepX} y={h-6} fontSize="10" textAnchor="middle" fill="#5B6672">{d[labelKey]}</text>)}
    </svg>
  )
}
