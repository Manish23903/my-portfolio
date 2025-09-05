import React from 'react'

export default function ResumeButton(){
  return (
    <a href="/resume.pdf" download="YourName_Resume.pdf" className="px-4 py-2 bg-[var(--accent)] text-black rounded-md font-medium">Download Resume</a>
  )
}
