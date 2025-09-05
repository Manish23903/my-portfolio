import React from 'react'
import ResumeButton from './ResumeButton'

export default function Hero(){
  return (
    <section className="container grid md:grid-cols-2 gap-8 items-center py-12">
      <div>
        <p className="text-sm text-[var(--muted)]">Hi, my name is</p>
        <h1 className="text-4xl sm:text-5xl font-bold mt-2">Ananya — Software Engineer (Fresher)</h1>
        <p className="mt-4 text-[var(--muted)] max-w-2xl">I build efficient and scalable applications using Java, Python, and React. Passionate about problem-solving and clean code.</p>

        <div className="mt-6 flex items-center gap-3">
          <ResumeButton />
          <a href="#projects" className="px-4 py-2 border rounded-md text-sm text-[var(--muted)] hover:text-[var(--accent)]">View Projects</a>
        </div>
      </div>

      <div className="mx-auto">
        {/* Placeholder visual - add your hero image in public/assets/hero.png */}
        <div className="w-full max-w-sm bg-white/5 rounded-2xl p-6">
          <img src="/assets/hero-placeholder.png" alt="hero" className="w-full h-56 object-cover rounded-lg shadow" />
        </div>
      </div>
    </section>
  )
}