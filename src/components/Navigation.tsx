export default function Navigation() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="nav">
      <span className="nav-logo">RM</span>
      <ul className="nav-links">
        {(['about', 'projects', 'skills', 'contact'] as const).map(id => (
          <li key={id}>
            <button className="nav-link" onClick={() => scrollTo(id)}>
              {id}
            </button>
          </li>
        ))}
      </ul>
      <button className="nav-cta" onClick={() => scrollTo('contact')}>
        Open Channel
      </button>
    </nav>
  )
}
