import React from 'react'
import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'
import GitHubRepoList from './components/GitHubRepoList'
import Skills from './components/Skills'
import About from './components/About'
import Education from './components/Education'
import Contact from './components/Contact'

// Sample project data (replace with your projects)
const projects = [
  {
    id: 'proj-1',
    title: ' Mentoring System',
    desc:
      ' Developed a mentoring system ,a centralized platform for mentors, mentees to effectively communicate, track progress, and generate insightful reports',
    tech: [ 'Python', 'Django' , 'HTML', 'CSS', 'Javascript'],
    img: '/assets/project1.png',
    repo: 'https://github.com/yourusername/movie-recommender',
    live: 'https://your-demo-url.herokuapp.com'
  },
  {
    id: 'proj-2',
    title: ' XAI-Based Pneumonia Detection',
    desc: 'Situation: University project. Task: Build CRUD app. Action: Used React + Node. Result: Improved task tracking for 100+ users.',
    tech: ['React', 'Node.js', 'MongoDB'],
    img: '/assets/project2.png',
    repo: 'https://github.com/yourusername/task-manager',
    live: 'https://your-demo-url.herokuapp.com'
  },
  {
    id: 'proj-3',
    title: 'Portfolio Website',
    desc: 'Built this portfolio with Vite, React and Tailwind to showcase projects and resume.',
    tech: ['React', 'Vite', 'Tailwind'],
    img: '/assets/project3.png',
    repo: 'https://github.com/yourusername/portfolio',
    live: 'https://your-demo-url.herokuapp.com'
  }
]

export default function App(){
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 bg-black/30 backdrop-blur z-50">
        <div className="container flex items-center justify-between">
          <h1 className="text-xl font-semibold">Manish Kumar N K</h1>
          <nav className="space-x-4 text-sm text-[var(--muted)]">
            <a href="#projects" className="hover:text-[var(--accent)]">Projects</a>
            <a href="#skills" className="hover:text-[var(--accent)]">Skills</a>
            <a href="#about" className="hover:text-[var(--accent)]">About</a>
            <a href="#contact" className="hover:text-[var(--accent)]">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <Hero />

        <section id="projects" className="container mt-8">
          <h2 className="text-2xl font-semibold mb-4">Selected Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map(p => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>

        <section id="skills" className="container mt-12">
          <h2 className="text-2xl font-semibold mb-4">Skills</h2>
          <Skills />
        </section>

        <section id="about" className="container mt-12">
          <h2 className="text-2xl font-semibold mb-4">About</h2>
          <About />
        </section>

        <section id="education" className="container mt-12">
          <h2 className="text-2xl font-semibold mb-4">Education</h2>
          <Education />
        </section>

        <section id="contact" className="container mt-12 mb-16">
          <h2 className="text-2xl font-semibold mb-4">Contact</h2>
          <Contact />
        </section>
      </main>

      <footer className="border-t border-white/6 py-6">
        <div className="container text-sm text-[var(--muted)] flex items-center justify-between">
          <div>© {new Date().getFullYear()} Manish Kumar N K</div>
          <div>Built with React + Tailwind</div>
        </div>
      </footer>
    </div>
  )
}
