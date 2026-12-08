import Link from "next/link";
import { profile, projects, safeLink } from "../lib/projects";
import { ProjectPreview } from "../components/project-preview";
export default function Home() {
  return (
    <>
      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="dot" /> ENGINEERING PORTFOLIO / 2027
          </p>
          <h1>
            Building systems
            <br />
            that <em>work.</em>
          </h1>
          <p className="intro">
            I'm {profile.name}, a backend-oriented full-stack software engineer
            with a Computer Science background. I build reliable APIs, complex
            business workflows and applications that put data integrity first.
          </p>
          <div className="actions">
            <Link className="button primary" href="#work">
              Explore projects <span>↘</span>
            </Link>
            <a
              className="button secondary"
              href={safeLink(profile.github)}
              target="_blank"
              rel="noreferrer"
            >
              View GitHub ↗
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="diagram-label">
            <span>ENGINEERING FOCUS</span>
            <span>01 — 04</span>
          </div>
          <div className="orbit">
            <div className="orbit-line one" />
            <div className="orbit-line two" />
            <div className="orbit-line three" />
            <div className="orbit-center">&lt;/&gt;</div>
            <div className="orbit-node node1">
              DATA
              <br />
              <small>Integrity</small>
            </div>
            <div className="orbit-node node2">
              SYSTEMS
              <br />
              <small>Reliability</small>
            </div>
            <div className="orbit-node node3">
              PRODUCT
              <br />
              <small>Usability</small>
            </div>
          </div>
          <div className="diagram-label bottom">
            <span>BACKEND · WEB · MOBILE</span>
            <span>DESIGN / BUILD / VERIFY</span>
          </div>
        </div>
      </section>
      <div className="shell stackstrip">
        <span>TECHNOLOGY FOCUS</span>
        <div>
          TypeScript <i /> Next.js <i /> NestJS <i /> React Native <i />{" "}
          PostgreSQL <i /> Redis <i /> Kafka
        </div>
      </div>
      <section id="work" className="shell section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 / SELECTED WORK</p>
            <h2>
              Engineering projects<span>.</span>
            </h2>
          </div>
          <p>
            Four systems, four distinct engineering challenges. Explore the
            architecture, trade-offs and interactive browser demos.
          </p>
        </div>
        <div className="project-list">
          {projects.map((p) => (
            <article className="project-card" key={p.slug}>
              <div className="project-info">
                <div className="project-meta">
                  <span>
                    {p.number} / {p.category}
                  </span>
                  <span className="tag">SANDBOX</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <div className="chips">
                  {p.stack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="actions">
                  <Link
                    className="button primary"
                    href={`/projects/${p.slug}#demo`}
                  >
                    Try demo →
                  </Link>
                  <Link className="textlink" href={`/projects/${p.slug}`}>
                    Case study ↗
                  </Link>
                </div>
              </div>
              <ProjectPreview project={p} />
            </article>
          ))}
        </div>
      </section>
      <section id="about" className="shell section about">
        <div>
          <p className="eyebrow">02 / ABOUT</p>
          <h2>
            Beyond the
            <br />
            framework<span>.</span>
          </h2>
          <p className="intro">
            My professional experience includes company management platforms,
            transaction processing, multi-stage reviews, subscription workflows
            and audit trails. I approach software with a focus on correctness,
            maintainability and clear architectural decisions.
          </p>
        </div>
        <div className="capabilities">
          {[
            {
              n: "01",
              t: "Backend & APIs",
              d: "Domain modelling, service design, access control, transactional workflows.",
            },
            {
              n: "02",
              t: "Data & distributed systems",
              d: "Database consistency, idempotency, event delivery and failure handling.",
            },
            {
              n: "03",
              t: "Full-stack development",
              d: "React interfaces, typed contracts and mobile-ready APIs.",
            },
            {
              n: "04",
              t: "Applied AI & delivery",
              d: "Retrieval, human review, containers, automated tests and CI/CD.",
            },
          ].map((c) => (
            <div key={c.n}>
              <span>{c.n}</span>
              <div>
                <h3>{c.t}</h3>
                <p>{c.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="contact" className="shell contact">
        <p className="eyebrow">03 / GET IN TOUCH</p>
        <h2>Let's build something reliable.</h2>
        <p>
          Interested in backend, full-stack and distributed systems engineering
          opportunities.
        </p>
        <div className="actions">
          <a
            className="button primary"
            href={safeLink(profile.github)}
            target="_blank"
            rel="noreferrer"
          >
            GitHub profile ↗
          </a>
          {profile.email && (
            <a className="button secondary" href={`mailto:${profile.email}`}>
              Email me
            </a>
          )}
          {safeLink(profile.linkedin) && (
            <a className="button secondary" href={safeLink(profile.linkedin)}>
              LinkedIn ↗
            </a>
          )}
        </div>
      </section>
    </>
  );
}
