import React, { useEffect, useState } from 'react'

export default function GitHubRepoList({ username = 'your-github-username', limit = 6 }){
  const [repos, setRepos] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const cached = sessionStorage.getItem(`gh:${username}`)
    if (cached) {
      setRepos(JSON.parse(cached))
      setLoading(false)
      return
    }

    fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data)) return setRepos([])
        const filtered = data
          .filter(r => !r.fork)
          .sort((a,b) => b.stargazers_count - a.stargazers_count)
          .slice(0, limit)
          .map(r => ({ name: r.name, desc: r.description, url: r.html_url, stars: r.stargazers_count }))
        sessionStorage.setItem(`gh:${username}`, JSON.stringify(filtered))
        setRepos(filtered)
      })
      .catch(() => setRepos([]))
      .finally(() => setLoading(false))
  }, [username, limit])

  if (loading) return <div>Loading repos…</div>
  if (!repos.length) return <div>No repos found</div>

  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {repos.map(r => (
        <li key={r.url} className="p-3 bg-white/2 rounded-md">
          <a href={r.url} target="_blank" rel="noreferrer" className="font-medium">{r.name}</a>
          <p className="text-sm text-[var(--muted)]">{r.desc}</p>
          <div className="text-xs text-[var(--muted)]">⭐ {r.stars}</div>
        </li>
      ))}
    </ul>
  )
}
