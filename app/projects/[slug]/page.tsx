import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, safeLink } from "../../../lib/projects";
import { Demo } from "../../../components/demo";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.name || "Project", description: project?.summary };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <div className="shell detail">
      <Link className="textlink" href="/#work">
        ← All projects
      </Link>
      <section className="detail-hero">
        <p className="eyebrow">
          CASE STUDY {p.number} / {p.category}
        </p>
        <h1>
          {p.name}
          <em>.</em>
        </h1>
        <p className="intro">{p.summary}</p>
        <div className="chips">
          {p.stack.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="actions">
          <a className="button primary" href="#demo">
            Try interactive demo ↓
          </a>
          {safeLink(p.live) && (
            <a
              className="button secondary"
              href={safeLink(p.live)}
              target="_blank"
              rel="noreferrer"
            >
              Live application ↗
            </a>
          )}
          {safeLink(p.repo) && (
            <a
              className="button secondary"
              href={safeLink(p.repo)}
              target="_blank"
              rel="noreferrer"
            >
              Source code ↗
            </a>
          )}
        </div>
      </section>
      <section id="demo" className="demo-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">INTERACTIVE SANDBOX</p>
            <h2>
              Try it yourself<span>.</span>
            </h2>
          </div>
          <p>
            Runs entirely in your browser with synthetic data. No backend
            connection, real transactions or AI service calls.
          </p>
        </div>
        <Demo slug={slug} />
      </section>
      <section className="section case-grid">
        <div>
          <p className="eyebrow">THE CHALLENGE</p>
          <h2>
            Problem<span>.</span>
          </h2>
          <p>{p.problem}</p>
        </div>
        <div>
          <p className="eyebrow">THE APPROACH</p>
          <h2>
            Solution<span>.</span>
          </h2>
          <p>{p.solution}</p>
        </div>
      </section>
      <section className="section">
        <p className="eyebrow">SYSTEM DESIGN</p>
        <h2>
          Architecture<span>.</span>
        </h2>
        <div className="architecture">
          {p.flow.map((f, i) => (
            <div key={f}>
              <span>0{i + 1}</span>
              <strong>{f}</strong>
            </div>
          ))}
        </div>
        <p className="muted">
          Logical components of the separate source application; this portfolio
          does not run those services.
        </p>
        <div className="decision-grid">
          {p.decisions.map((d) => (
            <article key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="limitations">
        <p className="eyebrow">SCOPE & VERIFICATION</p>
        <p>{p.limitations}</p>
        {!safeLink(p.live) && (
          <p>
            Live deployment link has not been configured. Use the browser
            sandbox above or run the original application separately.
          </p>
        )}
      </section>
      <div className="next-project">
        <Link
          className="textlink"
          href={`/projects/${projects[(projects.indexOf(p) + 1) % projects.length].slug}`}
        >
          Next project:{" "}
          {projects[(projects.indexOf(p) + 1) % projects.length].name} →
        </Link>
      </div>
    </div>
  );
}
