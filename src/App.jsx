import { content } from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <a href="#" className="brand">
          {content.brand}
        </a>
        <nav className="nav" aria-label="주요 메뉴">
          {content.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-inner">
            <span className="badge">{content.hero.badge}</span>
            <h1>{content.hero.title}</h1>
            <p>{content.hero.subtitle}</p>
            <a href="#waitlist" className="btn hero-btn">
              {content.hero.cta}
            </a>
          </div>
        </section>

        <section id="problem" className="section">
          <h2>{content.problem.title}</h2>
          <div className="grid">
            {content.problem.items.map((item) => (
              <article key={item.title} className="card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="solution" className="section alt">
          <h2>{content.solution.title}</h2>
          <div className="grid">
            {content.solution.items.map((item) => (
              <article key={item.title} className="card solution-card">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="steps" className="section">
          <h2>{content.steps.title}</h2>
          <div className="grid">
            {content.steps.items.map((item) => (
              <article key={item.step} className="card step-card">
                <span className="step-num">STEP {item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="faq" className="section alt">
          <h2>{content.faq.title}</h2>
          <div className="faq">
            {content.faq.items.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="footer">
        <p>{content.footer}</p>
      </footer>
    </div>
  )
}