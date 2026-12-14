import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  type Project,
  profile,
  heroStack,
  skills,
  projects,
  repos,
  timeline,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jeremia Obed · Software Engineer" },
      {
        name: "description",
        content:
          "Jeremia Obed — software engineer building web applications, backend systems and API-driven products.",
      },
      { property: "og:title", content: "Jeremia Obed — Nexora · Software Engineer" },
      {
        property: "og:description",
        content: "Web applications, reliable backends and API-driven products by Jeremia Obed.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["writing", "Writing"],
  ["contact", "Contact"],
] as const;

function CvButton({ className = "nx-btn" }: { className?: string }) {
  if (profile.cvAvailable)
    return (
      <a className={className} href={profile.cvPath} download="Jeremia-Obed-CV.pdf">
        Download CV
      </a>
    );
  return (
    <span className={className} aria-disabled="true" title="CV will be available soon">
      CV coming soon
    </span>
  );
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      let cur = "home";
      for (const [id] of NAV) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) cur = id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`nx-nav ${scrolled ? "is-scrolled" : ""}`}>
      <div className="nx-wrap nx-nav-inner">
        <a href="#home" className="nx-mark">
          {profile.name}
        </a>
        <nav aria-label="Primary">
          <ul className="nx-links">
            {NAV.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className={active === id ? "is-active" : ""}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="nx-nav-cta">
          <CvButton className="nx-btn nx-btn--light nx-btn--sm" />
          <button
            className="nx-burger"
            aria-expanded={open}
            aria-controls="nx-mobile"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <div id="nx-mobile" className={`nx-mobile ${open ? "is-open" : ""}`}>
        <ul>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
          <li>
            <CvButton className="nx-btn nx-btn--light" />
          </li>
        </ul>
      </div>
    </header>
  );
}

function SectionHead({ title, text }: { title: string; text?: string }) {
  return (
    <div className="nx-head">
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="nx-links-row">
      {project.live && (
        <a href={project.live} target="_blank" rel="noreferrer">
          Visit {project.name}
        </a>
      )}
      <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} source`}>
        View source
      </a>
    </div>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="nx-tags">
      {items.map((s) => (
        <li key={s}>{s}</li>
      ))}
    </ul>
  );
}

function GitHubStats({ username }: { username: string }) {
  const userQuery = useQuery({
    queryKey: ["github-user", username],
    queryFn: async () => {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) throw new Error(`GitHub user request failed: ${res.status}`);
      return res.json() as Promise<{
        public_repos: number;
        followers: number;
        following: number;
      }>;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
    enabled: !!username,
  });

  const reposQuery = useQuery({
    queryKey: ["github-repos", username],
    queryFn: async () => {
      const res = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      );
      if (!res.ok) throw new Error(`GitHub repos request failed: ${res.status}`);
      return res.json() as Promise<
        Array<{
          stargazers_count: number;
          forks_count: number;
          name: string;
          html_url: string;
          description: string | null;
          language: string | null;
        }>
      >;
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
    enabled: !!username,
  });

  const user = userQuery.data;
  const list = reposQuery.data;
  if (!user || !list) return null;

  const stats = [
    ["Public repositories", user.public_repos],
    ["Stars", list.reduce((sum, r) => sum + (r.stargazers_count ?? 0), 0)],
    ["Forks", list.reduce((sum, r) => sum + (r.forks_count ?? 0), 0)],
  ] as const;

  return (
    <ul className="nx-github-stats">
      {stats.map(([label, value]) => (
        <li key={label}>
          {label}: <strong>{value.toLocaleString()}</strong>
        </li>
      ))}
    </ul>
  );
}

function Index() {
  const flagship = projects.filter((p) => p.flagship);
  const featured = projects.filter((p) => p.featured && !p.flagship);
  const rest = projects.filter((p) => !p.featured && !p.flagship);
  // Entries still marked "To confirm" stay in the data file but are not published.
  const history = timeline.filter((t) => t.kind !== "To confirm");
  const year = new Date().getFullYear();

  return (
    <div className="nx">
      <Nav />
      <main>
        <section id="home" className="nx-hero">
          <div className="nx-wrap nx-hero-grid">
            <div>
              <h1>Building software that solves real problems.</h1>
              <p className="nx-lead">
                I'm Jeremia Obed, a software engineer in Kenya. I build web applications, reliable
                backends and M-Pesa integrations.
              </p>
              <div className="nx-actions">
                <a href="#projects" className="nx-btn nx-btn--primary">
                  See my projects
                </a>
                <a href="#contact" className="nx-btn">
                  Contact me
                </a>
                {profile.cvAvailable && <CvButton />}
              </div>
            </div>
            <div className="nx-hero-shots">
              {flagship.slice(0, 2).map((p) => (
                <a key={p.slug} href={`#${p.slug}`} className="nx-hero-shot">
                  <img src={p.screenshot} alt={`${p.name} home page`} width={1910} height={928} />
                  <span>{p.name}</span>
                </a>
              ))}
            </div>
          </div>
          <div className="nx-wrap">
            <ul className="nx-stack" aria-label="Main technologies">
              {heroStack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" className="nx-section">
          <div className="nx-wrap nx-about">
            <figure className="nx-portrait">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Portrait of Jeremia Obed"
                  width={832}
                  height={1040}
                  loading="lazy"
                />
              ) : (
                <div className="nx-portrait-empty" aria-label="Photo coming soon">
                  JO
                </div>
              )}
              <figcaption>{profile.role}</figcaption>
            </figure>
            <div>
              <h2>About me</h2>
              <p className="nx-about-lead">
                I like understanding a system all the way down, from the button a user taps to the
                row it writes in the database.
              </p>
              <p>
                Most of my work sits where frontend meets backend: React interfaces talking to
                Node.js APIs, backed by PostgreSQL and deployed on Linux. Payment integrations like
                M-Pesa taught me that the hard part is rarely the happy path. It's callbacks,
                retries and the states in between.
              </p>
              <p>
                I study software engineering, and I keep a working interest in Docker, DevOps and
                security fundamentals because they make the software I ship more dependable. I'd
                rather build one thing that holds up than ten that only demo well.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="nx-section nx-section--white">
          <div className="nx-wrap">
            <SectionHead
              title="Projects"
              text="Things I've built, from the data model through to deployment."
            />
            {flagship.map((p) => (
              <article key={p.slug} id={p.slug} className="nx-case">
                <a
                  className="nx-case-shot"
                  href={p.live || p.repo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={p.screenshot}
                    alt={`Screenshot of ${p.name}`}
                    width={1910}
                    height={928}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div className="nx-case-body">
                  <div>
                    <h3>{p.name}</h3>
                    <p className="nx-kind">{p.kind}</p>
                    <Tags items={p.stack} />
                  </div>
                  <div>
                    <p className="nx-case-summary">{p.summary}</p>
                    <p>{p.detail}</p>
                    <ProjectLinks project={p} />
                  </div>
                </div>
              </article>
            ))}
            <div className="nx-cards">
              {featured.map((p) => (
                <article key={p.slug} className="nx-card">
                  {p.screenshot && (
                    <img
                      src={p.screenshot}
                      alt={`Screenshot of ${p.name}`}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  <div className="nx-card-body">
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                    <Tags items={p.stack} />
                    <ProjectLinks project={p} />
                  </div>
                </article>
              ))}
            </div>
            <div className="nx-list">
              {rest.map((p) => (
                <div key={p.slug} className="nx-row">
                  <h4>{p.name}</h4>
                  <p>{p.summary}</p>
                  <ProjectLinks project={p} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="nx-section">
          <div className="nx-wrap">
            <SectionHead title="Skills" text="The tools I use, grouped by where they sit." />
            <dl className="nx-skills">
              {skills.map((g) => (
                <div key={g.id}>
                  <dt>{g.title}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="experience" className="nx-section nx-section--white">
          <div className="nx-wrap">
            <SectionHead title="Experience and education" />
            <div className="nx-time">
              {history.map((t) => (
                <div key={t.title} className="nx-time-row">
                  <span>{t.period}</span>
                  <div>
                    <h3>{t.title}</h3>
                    <span>{t.kind}</span>
                  </div>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="nx-section">
          <div className="nx-wrap">
            <SectionHead
              title="More on GitHub"
              text="Smaller repositories, experiments and training material."
            />
            <GitHubStats username={profile.github.split("/").pop() || "jeremi563"} />
            <div className="nx-repos">
              {repos.map((r) => (
                <a
                  key={r.name}
                  className="nx-repo"
                  href={`${profile.github}/${r.name}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <strong>{r.name}</strong>
                  <p>{r.desc}</p>
                  {r.lang !== "—" && <span>{r.lang}</span>}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="writing" className="nx-section nx-section--white">
          <div className="nx-wrap nx-writing">
            <SectionHead
              title="Writing"
              text="No articles are published yet. These are the notes I'm working on."
            />
            <ul>
              {[
                "Building M-Pesa integrations with Node.js",
                "Database design and migrations with Prisma",
                "Debugging Docker on Linux",
                "Practical API security",
              ].map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="nx-contact">
          <div className="nx-wrap">
            <h2>Have a problem worth solving? Let's build something useful.</h2>
            <div className="nx-contact-grid">
              {profile.email && (
                <a href={`mailto:${profile.email}`}>
                  <span>Email</span>
                  <strong>{profile.email}</strong>
                </a>
              )}
              <a href={profile.whatsapp} target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <strong>Send a message</strong>
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <span>LinkedIn</span>
                <strong>dev-obed</strong>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                <span>GitHub</span>
                <strong>jeremi563</strong>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="nx-footer">
        <div className="nx-wrap">
          <span>© {year} Jeremia Obed</span>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}