import { useState } from 'react'
import PdfModal from './PdfModal.jsx'
import { profile, projects, experience, education, skills } from './data.js'

const Section = ({ id, title, children }) => (
  <section id={id} className="section" aria-labelledby={`${id}-h`}>
    <div className="section-head">
      <h2 id={`${id}-h`}>{title}</h2>
      <span className="rule" aria-hidden="true" />
    </div>
    {children}
  </section>
)

const Tools = ({ tools }) =>
  tools && (
    <p className="tools">
      <strong>Technology &amp; Tools:</strong> {tools}
    </p>
  )

export default function App() {
  const [pdf, setPdf] = useState(null)
  return (
    <>
      <div className="topbar" aria-hidden="true" />
      <header className="hero">
        <h1>{profile.name}</h1>
        <p className="role">{profile.title}</p>
        <nav aria-label="Sections">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
        </nav>
      </header>

      <main>
        <Section id="about" title="About me">
          <div className="about">
            <p>{profile.about}</p>
            <ul className="contact">
              {/* <li>{profile.location}</li> */}
              <li><b>Contact:</b></li>
              <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            </ul>
          </div>
        </Section>

        <Section id="work" title="Selected work">
          <div className="projects">
            {projects.map((p) => (
              <article className="project" key={p.title}>
                <div className="thumb">
                  {p.image ? <img src={p.image} alt={`${p.title} preview`} loading="lazy" /> : <span>Add image</span>}
                </div>
                <div>
                  <h3>{p.title}</h3>
                  <p className="kind">{p.kind}</p>
                  <p>{p.summary}</p>
                  <Tools tools={p.tools} />
                  {p.pdfs && (
                    <div className="actions">
                      {p.pdfs.map((f) => (
                        <button key={f.file} onClick={() => setPdf(f)}>{f.label}</button>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.dates}>
                <div className="who">
                  <h3>{e.role}</h3>
                  <p className="company">{e.company}</p>
                  <p className="dates">{e.dates}</p>
                </div>
                <div>
                  <p className="meta"><strong>Project:</strong> {e.project}</p>
                  <Tools tools={e.tools} />
                  <p className="meta"><strong>Methodology:</strong> {e.methodology}</p>
                  <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="education" title="Education">
          <div className="edu">
            {education.map((e) => (
              <div key={e.title}>
                <h3>{e.title}</h3>
                <p className="company">{e.school}</p>
                <p className="dates">{e.dates}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <p>{g.items}</p>
              </div>
            ))}
          </div>
        </Section>
      </main>

      <PdfModal item={pdf} onClose={() => setPdf(null)} />
      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </>
  )
}
