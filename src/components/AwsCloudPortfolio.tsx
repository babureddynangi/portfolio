export default function AwsCloudPortfolio() {
  const skills = [
    "AWS Cloud Migration",
    "SageMaker & AI Enablement",
    "Data Lake Modernization",
    "FinTech Product Ownership",
    "Platform Strategy",
    "Enterprise Delivery",
  ];

  const projects = [
    {
      title: "AI-Ready Data Lake Migration",
      subtitle: "Legacy platform to AWS lakehouse with SageMaker integration",
      metrics: ["500TB+ modernization scope", "Governance-first design", "AI-ready architecture"],
    },
    {
      title: "Cloud Platform Transformation",
      subtitle: "Migration roadmap, controls, resiliency, and cost visibility",
      metrics: ["Multi-team execution", "Executive reporting", "Risk-managed delivery"],
    },
    {
      title: "Enterprise Data Products",
      subtitle: "Business-aligned analytics and platform capabilities",
      metrics: ["FinTech focus", "Scalable operating model", "Product-led prioritization"],
    },
  ];

  const timeline = [
    {
      year: "Thirteen Years",
      text: "Driving product, data, and cloud transformation programs with strong product ownership and enterprise delivery depth.",
    },
    {
      year: "AWS Migration",
      text: "Leading modernization initiatives from legacy ecosystems into scalable AWS-native platforms.",
    },
    {
      year: "AI Enablement",
      text: "Shaping architectures that connect governed data foundations with SageMaker-powered use cases.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#020817] text-slate-100 overflow-hidden relative">
      <AwsBackground />

      <div className="relative z-10">
        <header className="sticky top-0 backdrop-blur-xl bg-slate-950/45 border-b border-cyan-400/10">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Nangi Babu Reddy</div>
              <div className="text-lg font-semibold">AWS Cloud Portfolio</div>
            </div>
            <nav className="hidden md:flex gap-6 text-sm text-slate-300">
              <a href="#about" className="hover:text-cyan-300 transition-colors">About</a>
              <a href="#skills" className="hover:text-cyan-300 transition-colors">Capabilities</a>
              <a href="#projects" className="hover:text-cyan-300 transition-colors">Projects</a>
              <a href="#contact" className="hover:text-cyan-300 transition-colors">Contact</a>
            </nav>
          </div>
        </header>

        <main>
          <section className="max-w-7xl mx-auto px-6 pt-20 pb-14 grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 text-cyan-200 text-sm mb-6 shadow-[0_0_40px_rgba(34,211,238,0.12)]">
                <span className="h-2 w-2 rounded-full bg-cyan-300 animate-pulse" />
                Cloud Migration Product Owner
              </div>

              <h1 className="text-5xl md:text-7xl font-black leading-[0.95] tracking-tight max-w-4xl">
                Building
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-sky-400 to-orange-300">
                  cloud-first systems
                </span>
                for enterprise scale.
              </h1>

              <p className="mt-6 max-w-2xl text-lg text-slate-300 leading-8">
                I turn legacy data and platform complexity into AWS-native, AI-ready operating models. My focus is cloud migration strategy, product ownership, and business-aligned modernization for enterprise transformation.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 to-sky-500 text-slate-950 font-semibold shadow-[0_0_45px_rgba(56,189,248,0.35)]"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="px-6 py-3 rounded-2xl border border-orange-300/25 bg-orange-300/10 text-orange-100 font-semibold"
                >
                  Let's Work Together
                </a>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
                {[
                  ["13+", "Years Experience"],
                  ["AWS", "Cloud Focus"],
                  ["AI", "SageMaker Ready"],
                  ["Product", "Owner Mindset"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-5">
                    <div className="text-3xl font-bold text-cyan-300">{value}</div>
                    <div className="text-sm text-slate-400 mt-1">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-sky-500/10 to-orange-300/15 blur-3xl" />
              <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/60 backdrop-blur-2xl p-6 shadow-[0_20px_100px_rgba(2,8,23,0.65)]">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <div className="text-xs uppercase tracking-[0.35em] text-slate-400">Architecture View</div>
                    <div className="text-xl font-semibold mt-2">AWS Cloud Signal Map</div>
                  </div>
                  <div className="px-3 py-1 rounded-full text-xs bg-emerald-400/10 text-emerald-300 border border-emerald-400/20">
                    Active
                  </div>
                </div>

                <div className="aspect-[4/5] rounded-[1.6rem] border border-cyan-300/10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.22),_transparent_30%),linear-gradient(180deg,rgba(15,23,42,0.95),rgba(2,6,23,0.96))] overflow-hidden relative">
                  <CloudGrid />
                  <div className="absolute left-6 top-6 px-4 py-3 rounded-2xl bg-slate-950/70 border border-cyan-300/15 backdrop-blur-md">
                    <div className="text-xs text-slate-400">Primary Zone</div>
                    <div className="text-cyan-300 font-semibold">Migration Control Tower</div>
                  </div>
                  <div className="absolute right-6 top-24 px-4 py-3 rounded-2xl bg-slate-950/70 border border-orange-300/15 backdrop-blur-md">
                    <div className="text-xs text-slate-400">Intelligence Layer</div>
                    <div className="text-orange-200 font-semibold">SageMaker Enablement</div>
                  </div>
                  <div className="absolute left-8 bottom-20 right-8 rounded-3xl border border-white/10 bg-slate-950/65 backdrop-blur-md p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs uppercase tracking-[0.25em] text-slate-500">Modernization Flow</div>
                        <div className="text-lg font-semibold mt-1">Legacy → Governed Data → AI-Ready Platform</div>
                      </div>
                      <div className="text-cyan-300 text-sm">Live</div>
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
                      {['Source Systems', 'AWS Foundation', 'AI Product Layer'].map((item) => (
                        <div key={item} className="rounded-2xl bg-white/5 border border-white/10 px-3 py-4 text-slate-300">
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-[0.9fr_1.1fr] gap-8">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
              <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">About</div>
              <h2 className="text-3xl font-bold mt-4">From systems complexity to strategic clarity.</h2>
              <p className="mt-5 text-slate-300 leading-8">
                I work at the intersection of cloud migration, product ownership, and enterprise data modernization.
                My approach blends execution detail with platform vision — turning migration programs into scalable,
                measurable business capabilities.
              </p>
              <p className="mt-4 text-slate-400 leading-8">
                This portfolio reimagines the original cinematic style into an AWS cloud environment: floating network paths,
                cloud cores, observability pulses, and architecture-inspired motion that feels aligned with enterprise transformation.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {timeline.map((item) => (
                <div key={item.year} className="rounded-[2rem] border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
                  <div className="text-sm uppercase tracking-[0.25em] text-orange-200/80">{item.year}</div>
                  <p className="mt-4 text-slate-300 leading-7">{item.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="skills" className="max-w-7xl mx-auto px-6 py-16">
            <div className="flex items-end justify-between gap-4 mb-8 flex-wrap">
              <div>
                <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Capabilities</div>
                <h2 className="text-3xl font-bold mt-3">AWS-centered background effects, matched with your story.</h2>
              </div>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
              {skills.map((skill, index) => (
                <div
                  key={skill}
                  className="group rounded-[2rem] p-[1px] bg-gradient-to-br from-cyan-400/30 via-sky-500/15 to-orange-300/20"
                >
                  <div className="h-full rounded-[2rem] bg-slate-950/80 backdrop-blur-xl p-6 border border-white/5">
                    <div className="text-5xl font-black text-white/10">0{index + 1}</div>
                    <div className="mt-6 text-xl font-semibold text-slate-100 group-hover:text-cyan-300 transition-colors">
                      {skill}
                    </div>
                    <div className="mt-3 text-slate-400 leading-7">
                      AWS-inspired motion graphics, cloud topology, and product narrative can be mapped to this capability block.
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="projects" className="max-w-7xl mx-auto px-6 py-16">
            <div className="rounded-[2.25rem] border border-white/10 bg-white/5 backdrop-blur-2xl p-8 md:p-10">
              <div className="text-xs uppercase tracking-[0.35em] text-orange-200/80">Featured Work</div>
              <h2 className="text-3xl font-bold mt-3">Portfolio sections shaped like AWS architecture layers.</h2>

              <div className="grid lg:grid-cols-3 gap-5 mt-8">
                {projects.map((project) => (
                  <div key={project.title} className="rounded-[2rem] bg-slate-950/75 border border-white/10 p-6">
                    <div className="text-xl font-semibold">{project.title}</div>
                    <div className="text-slate-400 mt-2 leading-7">{project.subtitle}</div>
                    <div className="mt-5 space-y-3">
                      {project.metrics.map((metric) => (
                        <div key={metric} className="rounded-2xl border border-cyan-400/10 bg-cyan-400/5 px-4 py-3 text-sm text-slate-300">
                          {metric}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="contact" className="max-w-7xl mx-auto px-6 pt-8 pb-20">
            <div className="rounded-[2.25rem] border border-cyan-300/15 bg-gradient-to-br from-cyan-400/10 via-slate-900/75 to-orange-300/10 p-10 backdrop-blur-2xl text-center">
              <div className="text-xs uppercase tracking-[0.35em] text-cyan-300/70">Contact</div>
              <h2 className="text-4xl font-bold mt-4">Let your portfolio feel like an AWS command center.</h2>
              <p className="mt-5 max-w-2xl mx-auto text-slate-300 leading-8">
                Replace the original neon/cosmic styling with cloud nodes, route maps, data streams, observability scans,
                and a warmer AWS-inspired accent system built around cyan, deep blue, and subtle amber energy.
              </p>
              <div className="mt-8 flex gap-4 justify-center flex-wrap">
                <a href="mailto:nangibabureddy@gmail.com" className="px-6 py-3 rounded-2xl bg-cyan-300 text-slate-950 font-semibold">
                  Email Nangi
                </a>
                <a href="https://www.linkedin.com/in/nangi-babu-reddy-56011a391/" className="px-6 py-3 rounded-2xl border border-white/10 bg-white/5 font-semibold">
                  LinkedIn Profile
                </a>
                <a href="https://github.com/babureddynangi" className="px-6 py-3 rounded-2xl border border-cyan-300/15 bg-cyan-300/5 font-semibold text-cyan-100">
                  GitHub
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

function AwsBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.18),transparent_20%),radial-gradient(circle_at_80%_15%,rgba(251,191,36,0.12),transparent_18%),radial-gradient(circle_at_50%_75%,rgba(14,165,233,0.16),transparent_24%),linear-gradient(180deg,#020617_0%,#04111f_45%,#020617_100%)]" />
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:70px_70px]" />

      <div className="absolute -top-12 left-[6%] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl animate-pulse" />
      <div className="absolute top-[24%] right-[8%] h-64 w-64 rounded-full bg-sky-500/15 blur-3xl animate-pulse" />
      <div className="absolute bottom-[10%] left-[32%] h-72 w-72 rounded-full bg-amber-300/10 blur-3xl animate-pulse" />

      {[...Array(18)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-cyan-200/70 shadow-[0_0_18px_rgba(103,232,249,0.7)]"
          style={{
            width: `${4 + (i % 3)}px`,
            height: `${4 + (i % 3)}px`,
            left: `${5 + i * 5.2}%`,
            top: `${10 + ((i * 13) % 75)}%`,
            animation: `pulse ${2 + (i % 4)}s ease-in-out infinite`,
          }}
        />
      ))}

      <svg className="absolute inset-0 h-full w-full opacity-35" viewBox="0 0 1440 1024" fill="none" preserveAspectRatio="none">
        <path d="M70 220C220 160 260 380 450 340C610 307 670 165 860 205C1022 239 1040 420 1190 415C1285 412 1345 355 1400 330" stroke="rgba(56,189,248,0.45)" strokeWidth="2" strokeDasharray="8 10" />
        <path d="M120 700C250 620 352 720 468 650C560 595 595 500 695 470C840 425 945 510 1038 610C1127 706 1235 740 1380 690" stroke="rgba(251,191,36,0.22)" strokeWidth="2" strokeDasharray="8 12" />
        <path d="M0 520C140 530 210 560 315 480C445 380 575 355 720 415C840 465 930 565 1125 540C1240 525 1320 480 1440 440" stroke="rgba(125,211,252,0.28)" strokeWidth="2" strokeDasharray="10 12" />
      </svg>
    </div>
  );
}

function CloudGrid() {
  const nodes = [
    { left: '18%', top: '18%', label: 'VPC' },
    { left: '50%', top: '14%', label: 'IAM' },
    { left: '78%', top: '22%', label: 'S3' },
    { left: '25%', top: '45%', label: 'Glue' },
    { left: '54%', top: '40%', label: 'Lake' },
    { left: '78%', top: '48%', label: 'EC2' },
    { left: '36%', top: '70%', label: 'AI' },
    { left: '68%', top: '74%', label: 'BI' },
  ];

  return (
    <div className="absolute inset-0">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M18 18 L50 14 L78 22 L54 40 L25 45 L36 70 L68 74 L78 48" stroke="rgba(103,232,249,0.35)" strokeWidth="0.4" fill="none" />
        <path d="M25 45 L54 40 L78 48" stroke="rgba(251,191,36,0.28)" strokeWidth="0.4" fill="none" />
        <path d="M54 40 L36 70" stroke="rgba(56,189,248,0.3)" strokeWidth="0.4" fill="none" />
      </svg>
      {nodes.map((node) => (
        <div
          key={node.label}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: node.left, top: node.top }}
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-cyan-300/30 blur-xl animate-pulse" />
            <div className="relative h-14 w-14 rounded-2xl border border-cyan-200/25 bg-slate-900/80 backdrop-blur-xl flex items-center justify-center text-xs font-semibold text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.2)]">
              {node.label}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
