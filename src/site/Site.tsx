import { motion, useReducedMotion } from 'framer-motion'
import { bySlug, projects, revenueCurve, site, type Project } from '../content'
import { Figure, Rich, type Tone } from '../charts'

export const tone: Tone = {
  accent: '#D8FF4A',
  soft: '#2A2F34',
  ink: '#F5F5F3',
  muted: '#8E959B',
  line: 'rgba(255,255,255,0.13)',
}

const fade = (reduce: boolean | null, delay = 0) => ({
  initial: reduce ? false : { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] as const },
})

function Rail({ route }: { route: string }) {
  const link = (href: string, label: string, active: boolean) => (
    <a href={href} className="group flex items-center gap-3 py-1.5">
      <span
        className="h-px transition-all duration-300 group-hover:w-10"
        style={{ width: active ? 40 : 16, background: active ? tone.accent : tone.muted }}
      />
      <span
        className="font-mono text-[11px] uppercase tracking-[0.18em] transition-colors group-hover:text-[var(--ink)]"
        style={{ color: active ? tone.ink : tone.muted }}
      >
        {label}
      </span>
    </a>
  )
  return (
    <header className="lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:w-[360px] lg:px-12 lg:py-14">
      <div className="flex h-full flex-col justify-between gap-10 px-6 py-8 lg:px-0 lg:py-0">
        <div>
          <a href="#/" className="block">
            <div className="text-[34px] font-semibold leading-none tracking-tight">{site.name}</div>
            <div className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
              {site.role} · {site.place}
            </div>
          </a>
          <p className="mt-6 max-w-[26ch] text-[15px] leading-relaxed text-[var(--muted)]">
            SQL Server, Power BI and Python. Eight projects, each with the finding and the limit.
          </p>
          <nav className="mt-7 flex gap-5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--muted)] lg:hidden">
            <a href="#/#work" className="hover:text-[var(--ink)]">Work</a>
            <a href="#/#about" className="hover:text-[var(--ink)]">About</a>
            <a href="#/#contact" className="hover:text-[var(--ink)]">Contact</a>
          </nav>
          <nav className="mt-10 hidden lg:block">
            {link('#/#work', 'Work', route === 'home')}
            {link('#/#about', 'About', false)}
            {link('#/#contact', 'Contact', false)}
          </nav>
        </div>
        <div className="hidden gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--muted)] lg:flex lg:flex-col">
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-[var(--accent)]">
            {site.email}
          </a>
          <div className="flex gap-5">
            <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--accent)]">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}

function ProjectRow({ p, i }: { p: Project; i: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.a
      href={`#/p/${p.slug}`}
      {...fade(reduce, i * 0.04)}
      className="group grid grid-cols-1 gap-6 border-t py-9 md:grid-cols-12 md:gap-8"
      style={{ borderColor: tone.line }}
    >
      <div className="font-mono text-[11px] tracking-[0.14em] text-[var(--muted)] md:col-span-1">{p.n}</div>
      <div className="md:col-span-5">
        <h3 className="text-[26px] font-semibold leading-tight tracking-tight transition-colors group-hover:text-[var(--accent)]">
          {p.title}
        </h3>
        <p className="mt-2 max-w-[38ch] text-[14px] leading-relaxed text-[var(--muted)]">{p.question}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <span
              key={t}
              className="border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--muted)]"
              style={{ borderColor: tone.line }}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-6 flex items-baseline gap-3">
          <span className="font-mono text-2xl text-[var(--accent)]">{p.metric}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--muted)]">{p.metricLabel}</span>
        </div>
      </div>
      <div className="md:col-span-6 md:pl-4">
        <div className="opacity-80 transition-opacity duration-300 group-hover:opacity-100">
          <Figure spec={p.viz} tone={tone} height={150} />
        </div>
      </div>
    </motion.a>
  )
}

export function Home() {
  const reduce = useReducedMotion()
  return (
    <>
      <Rail route="home" />
      <main className="px-6 pb-24 pt-14 lg:ml-[360px] lg:px-14 lg:pt-16">
        <section id="top" className="mx-auto max-w-[900px]">
          <motion.div {...fade(reduce)}>
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--muted)]">
              Portfolio 2026 · eight projects
            </div>
            <h1 className="mt-6 text-[clamp(40px,5.4vw,68px)] font-semibold leading-[0.98] tracking-[-0.02em]">
              Numbers I can{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-[var(--accent)]">defend</span>
                <span className="absolute inset-x-0 bottom-1 z-0 h-[6px] bg-[var(--accent)] opacity-20" />
              </span>
              , not dashboards that look busy.
            </h1>
            <p className="mt-6 max-w-[54ch] text-[17px] leading-relaxed text-[#C3C9CE]">{site.lead}</p>
          </motion.div>

          <motion.div {...fade(reduce, 0.12)} className="mt-10 grid grid-cols-1 gap-6 border-t pt-7 sm:grid-cols-3" style={{ borderColor: tone.line }}>
            {[
              { v: '64.7%', l: 'conversion on the warm list', s: 'bank campaign' },
              { v: '8.1%', l: 'of 96,478 orders late', s: 'olist delivery' },
              { v: '59.8%', l: 'of revenue from the top 10%', s: 'retail customers' },
            ].map((m) => (
              <div key={m.v}>
                <div className="font-mono text-[32px] leading-none text-[var(--accent)]">{m.v}</div>
                <div className="mt-2 text-[13px] text-[var(--muted)]">{m.l}</div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)] opacity-70">{m.s}</div>
              </div>
            ))}
          </motion.div>

          <motion.div {...fade(reduce, 0.18)} className="mt-10">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                Revenue concentration · 4,312 customers
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">e-commerce</span>
            </div>
            <CurveBlock />
          </motion.div>
        </section>

        <section id="work" className="mx-auto mt-24 max-w-[900px]">
          <div className="flex items-baseline justify-between border-b pb-4" style={{ borderColor: tone.ink }}>
            <h2 className="text-[15px] font-mono uppercase tracking-[0.18em]">Selected work</h2>
            <span className="font-mono text-[11px] text-[var(--muted)]">08 projects</span>
          </div>
          {projects.map((p, i) => (
            <ProjectRow key={p.slug} p={p} i={i} />
          ))}
        </section>

        <section id="about" className="mx-auto mt-24 max-w-[900px]">
          <div className="border-b pb-4" style={{ borderColor: tone.ink }}>
            <h2 className="font-mono text-[15px] uppercase tracking-[0.18em]">About</h2>
          </div>
          <div className="mt-8 grid gap-10 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              {site.about.map((p) => (
                <p key={p.slice(0, 20)} className="text-[15.5px] leading-relaxed text-[#C3C9CE]">
                  {p}
                </p>
              ))}
            </div>
            <div className="space-y-6 md:col-span-5">
              {site.skills.map((g) => (
                <div key={g.group}>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">{g.group}</div>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[14px]">
                    {g.items.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto mt-24 max-w-[900px] border-t pt-12" style={{ borderColor: tone.ink }}>
          <h2 className="text-[clamp(28px,3.4vw,44px)] font-semibold leading-tight tracking-tight">
            Open to a data analyst internship, and to freelance analysis work.
          </h2>
          <div className="mt-8 flex flex-wrap gap-6 font-mono text-[12px] uppercase tracking-[0.12em]">
            <a href={`mailto:${site.email}`} className="border-b border-[var(--accent)] pb-1 hover:text-[var(--accent)]">
              {site.email}
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="border-b border-[var(--accent)] pb-1 hover:text-[var(--accent)]">
              LinkedIn
            </a>
            <a href={site.github} target="_blank" rel="noreferrer" className="border-b border-[var(--accent)] pb-1 hover:text-[var(--accent)]">
              GitHub
            </a>
          </div>
          <div className="mt-16 flex justify-between border-t pt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]" style={{ borderColor: tone.line }}>
            <span>© 2026 {site.name}</span>
          </div>
        </section>
      </main>
    </>
  )
}

function CurveBlock() {
  const reduce = useReducedMotion()
  return (
    <motion.div {...fade(reduce, 0.05)} className="mt-4">
      <Figure spec={revenueCurve} tone={tone} height={158} />
      <p className="mt-3 max-w-[52ch] text-[13px] leading-relaxed text-[var(--muted)]">
        In the retail dataset below, the top 10% of customers produce 59.8% of revenue. Half the base produces 8.0%.
      </p>
    </motion.div>
  )
}

export function ProjectPage({ slug }: { slug: string }) {
  const p = bySlug(slug)
  const reduce = useReducedMotion()
  if (!p) return null
  const idx = projects.findIndex((x) => x.slug === slug)
  const next = projects[idx + 1]
  return (
    <>
      <Rail route="project" />
      <main className="px-6 pb-24 pt-14 lg:ml-[360px] lg:px-14 lg:pt-16">
        <div className="mx-auto max-w-[900px]">
          <a href="#/#work" className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--muted)] hover:text-[var(--accent)]">
            ← All work
          </a>
          <motion.div {...fade(reduce)} className="mt-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
              {p.n} · {p.kicker}
            </div>
            <h1 className="mt-4 text-[clamp(34px,4.6vw,56px)] font-semibold leading-[1.02] tracking-[-0.02em]">{p.title}</h1>
            <p className="mt-5 max-w-[50ch] text-[19px] leading-snug text-[var(--muted)]">{p.question}</p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-px border-y md:grid-cols-4" style={{ borderColor: tone.line, background: tone.line }}>
            {p.meta.map((m) => (
              <div key={m.label} className="p-4" style={{ background: '#0A0B0D' }}>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">{m.label}</div>
                <div className="mt-2 text-[13px] leading-snug">{m.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-14 md:grid-cols-12">
            <div className="md:col-span-8">
              <SectionTitle>A · What I did</SectionTitle>
              <ul className="space-y-3">
                {p.did.map((d) => (
                  <li key={d.slice(0, 24)} className="flex gap-3 text-[15.5px] leading-relaxed text-[var(--muted)]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>

              <SectionTitle>B · What it found</SectionTitle>
              <ol className="space-y-0">
                {p.findings.map((f, i) => (
                  <li key={i} className="flex gap-5 border-b py-5" style={{ borderColor: tone.line }}>
                    <span className="font-mono text-[11px] text-[var(--accent)]">{String(i + 1).padStart(2, '0')}</span>
                    <span className="text-[16px] leading-relaxed">
                      <Rich text={f} />
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-8 border p-5" style={{ borderColor: tone.line }}>
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]">{p.chart.title}</div>
                <div className="mt-4">
                  <Figure spec={p.chart.spec} tone={tone} height={200} />
                </div>
                <p className="mt-3 text-[12.5px] leading-relaxed text-[var(--muted)]">{p.chart.caption}</p>
              </div>

              {p.note && (
                <div className="mt-8 border-l-2 pl-4" style={{ borderColor: tone.accent }}>
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">{p.note.title}</div>
                  <p className="mt-1 text-[14px] leading-relaxed text-[var(--muted)]">{p.note.body}</p>
                </div>
              )}

              <SectionTitle>C · What I would do with it</SectionTitle>
              <ul className="space-y-3">
                {p.recs.map((r) => (
                  <li key={r.slice(0, 24)} className="flex gap-3 text-[15.5px] leading-relaxed text-[var(--muted)]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--accent)]" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              <SectionTitle>D · What it does not prove</SectionTitle>
              <ul className="space-y-3">
                {p.limits.map((l) => (
                  <li key={l.slice(0, 24)} className="flex gap-3 text-[14.5px] leading-relaxed text-[var(--muted)]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[var(--muted)]" />
                    <span>{l}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="md:col-span-4">
              <div className="sticky top-14 space-y-8">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Project</div>
                  <div className="mt-2 font-mono text-[13px]">
                    {p.n} of 08
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Stack</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="border px-2 py-1 font-mono text-[10px] uppercase tracking-[0.1em]" style={{ borderColor: tone.line }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">Links</div>
                  <div className="mt-2 space-y-2">
                    {p.links.length ? (
                      p.links.map((l) => (
                        <a
                          key={l.url}
                          href={l.url}
                          target="_blank"
                          rel="noreferrer"
                          className="block border px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                          style={{ borderColor: tone.line }}
                        >
                          {l.label} →
                        </a>
                      ))
                    ) : (
                      <p className="text-[13px] text-[var(--muted)]">Scripts and documentation available on request.</p>
                    )}
                  </div>
                </div>
                <a href={`mailto:${site.email}`} className="block border px-3 py-2 text-center font-mono text-[11px] uppercase tracking-[0.1em] hover:border-[var(--accent)] hover:text-[var(--accent)]" style={{ borderColor: tone.line }}>
                  Get in touch →
                </a>
              </div>
            </aside>
          </div>

          <div className="mt-20 flex justify-between border-t pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]" style={{ borderColor: tone.line }}>
            <a href={`#/p/${projects[idx - 1]?.slug ?? p.slug}`} className={idx === 0 ? 'pointer-events-none opacity-0' : 'hover:text-[var(--accent)]'}>
              ← {projects[idx - 1]?.title ?? ''}
            </a>
            <a href={next ? `#/p/${next.slug}` : '#/#work'} className="hover:text-[var(--accent)]">
              {next ? `${next.title} →` : 'All work →'}
            </a>
          </div>
        </div>
      </main>
    </>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-5 mt-12 border-b pb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--muted)]" style={{ borderColor: tone.line }}>
      {children}
    </h2>
  )
}
