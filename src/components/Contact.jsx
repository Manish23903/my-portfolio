import React from 'react'

export default function Contact(){
  return (
    <div className="text-[var(--muted)] space-y-3">
      <p>Email: <a href="mailto:you@example.com" className="text-[var(--accent)]">you@example.com</a></p>
      <p>LinkedIn: <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="text-[var(--accent)]">yourprofile</a></p>
      <p>GitHub: <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="text-[var(--accent)]">@yourusername</a></p>

      {/* Optional: simple contact form (mail-to) */}
      <form className="mt-3">
        <input type="email" name="email" placeholder="Your email" className="p-2 rounded-md w-full bg-white/5 border border-white/6 mb-2" />
        <textarea name="message" placeholder="Message" className="p-2 rounded-md w-full bg-white/5 border border-white/6 mb-2" rows="4"></textarea>
        <button type="submit" className="px-4 py-2 bg-[var(--accent)] text-black rounded-md">Send (mailto)</button>
      </form>
    </div>
  )
}
