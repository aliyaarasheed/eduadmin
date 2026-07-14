import React from 'react'

type Props = { children: React.ReactNode; tone?: 'navy'|'amber'|'teal'|'red'|'gray' }

const map: Record<string, React.CSSProperties> = {
  navy: {background:'#EEF0FA',color:'#164B87'},
  amber: {background:'var(--amber-soft)',color:'#8A5324'},
  teal: {background:'var(--teal-soft)',color:'var(--teal)'},
  red: {background:'var(--red-soft)',color:'var(--red)'},
  gray: {background:'#EDEDE9',color:'var(--muted)'}
}

export default function Badge({children,tone='navy'}:Props){
  return <span className="badge" style={map[tone]}>{children}</span>
}
