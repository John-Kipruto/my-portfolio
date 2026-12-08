import Link from "next/link";
export default function NotFound() {
  return (
    <section className="shell section">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h2>
        Project not found<span>.</span>
      </h2>
      <p className="intro">Explore the available engineering case studies.</p>
      <Link className="button primary" href="/#work">
        Back to projects
      </Link>
    </section>
  );
}
