import type { Metadata } from "next";
import Link from "next/link";
import { profile, safeLink } from "../lib/projects";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: `${profile.name} | Software Engineer`,
    template: `%s | ${profile.name}`,
  },
  description:
    "Backend-oriented software engineering portfolio. Explore financial systems, multi-tenant SaaS and document intelligence.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="header">
          <div className="shell nav">
            <Link className="brand" href="/">
              <span className="mark">
                JK<span>.</span>
              </span>
              <span>
                {profile.name}
                <small>SOFTWARE ENGINEER</small>
              </span>
            </Link>
            <nav aria-label="Main navigation">
              <Link href="/#work">Projects</Link>
              <Link href="/#about">About</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
            <a
              className="navgithub"
              href={safeLink(profile.github)}
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </header>
        <main id="main">{children}</main>
        <footer className="shell footer">
          <span>
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Built with Next.js & TypeScript</span>
          <Link href="/">Back to home ↑</Link>
        </footer>
      </body>
    </html>
  );
}
