import React from 'react'

export default function ProjectCard({ project }){
  return (
    <article className="bg-white/3 rounded-xl overflow-hidden shadow-md">
      <img src={project.img} alt={`${project.title} screenshot`} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="text-lg font-semibold">{project.title}</h3>
        <p className="text-sm text-[var(--muted)] mt-2">{project.desc}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-[var(--muted)]">{project.tech.join(' · ')}</div>
          <div className="flex items-center gap-3">
            {project.live && <a href={project.live} target="_blank" rel="noreferrer" className="text-sm hover:underline">Live</a>}
            {project.repo && <a href={project.repo} target="_blank" rel="noreferrer" className="text-sm hover:underline">Code</a>}
          </div>
        </div>
      </div>
    </article>
  )
}
