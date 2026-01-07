import { projects } from "../data/projects";

function Card({ p }) {
  return (
    <div className="card">
      <div className="cardTop">
        <h3>{p.title}</h3>
        <p className="muted">{p.desc}</p>

        <div className="stack">
          {p.stack.map((t) => (
            <span className="pill" key={t}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="cardBtns">
        <a className="btnSmall" href={p.demo}>
          ▶ Demo
        </a>
        <a className="btnSmall btnSmallOutline" href={p.code}>
          ⌁ Code
        </a>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <Card key={p.title} p={p} />
        ))}
      </div>
    </section>
  );
}
