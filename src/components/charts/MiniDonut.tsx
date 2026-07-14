import React from 'react'

export default function MiniDonut({data,size=170,thickness=26}:{data:{value:number,color:string,name?:string}[]; size?:number; thickness?:number}){
  const total = data.reduce((a,d)=>a+d.value,0)||1
  const r = size/2 - thickness/2
  const cx=size/2, cy=size/2
  let angle = -90
  const slices = data.map(d=>{
    const frac = d.value/total
    const startAngle = angle
    const sweep = frac*360
    angle += sweep
    const endAngle = angle
    const large = sweep>180?1:0
    const toXY = (a:number)=>[cx + r*Math.cos(a*Math.PI/180), cy + r*Math.sin(a*Math.PI/180)]
    const [x1,y1] = toXY(startAngle)
    const [x2,y2] = toXY(endAngle)
    return {d:`M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`, color:d.color, key:d.name||Math.random().toString(36).slice(2)}
  })
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      {slices.map(s=><path key={s.key} d={s.d} fill="none" stroke={s.color} strokeWidth={thickness} />)}
      <text x={cx} y={cy} textAnchor="middle" dominantBaseline="middle" fontSize="20" fontWeight={700} fill="var(--navy-dark)">{total}</text>
    </svg>
  )
}
