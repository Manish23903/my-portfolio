import React from 'react'

const skillGroups = [
  { name: 'Languages', items: ['Python', 'C(basic)', 'C++(basic)'] },
  { name: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
  { name: 'Backend', items: ['FastAPI', 'Flask', ] },
  { name: 'Database', items: ['MySQL', 'MongoDB','Oracle'] },
  { name: 'Tools', items: ['Git/Github', 'AWS (basics)'] }
]

export default function Skills(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {skillGroups.map(g => (
        <div key={g.name} className="p-4 bg-white/3 rounded-lg">
          <h4 className="font-semibold">{g.name}</h4>
          <ul className="mt-2 text-sm text-[var(--muted)] space-y-1">
            {g.items.map(i => <li key={i}>• {i}</li>)}
          </ul>
        </div>
      ))}
    </div>
  )
}