import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Database,
  Github,
  Layers3,
  PlayCircle,
  ServerCog,
  ShieldCheck,
  TerminalSquare,
  Workflow,
} from 'lucide-react'

const stacks = [
  {
    name: 'MongoDB',
    tag: 'Document DB',
    color: 'from-emerald-400 to-green-600',
    points: ['JSON-style collections', 'Quick prototyping', 'Flexible schema support'],
  },
  {
    name: 'Redis',
    tag: 'In-memory engine',
    color: 'from-orange-400 to-red-500',
    points: ['Ultra-fast cache', 'Queues and pub/sub', 'Session storage ready'],
  },
  {
    name: 'Cassandra',
    tag: 'Distributed NoSQL',
    color: 'from-cyan-400 to-blue-600',
    points: ['High availability', 'Horizontal scaling', 'Large-volume workloads'],
  },
]

const features = [
  {
    icon: Cloud,
    title: 'Browser-based workspace',
    text: 'Ek single platform jahan aap MongoDB, Redis aur Cassandra ko browser se access karne ka concept dekh sakte ho bina local install ke.',
  },
  {
    icon: TerminalSquare,
    title: 'Managed runtime feel',
    text: 'UI is tarah design ki gayi hai jaise aap cloud sandbox launch kar rahe ho, jahan infra backend pe manage hota hai.',
  },
  {
    icon: ShieldCheck,
    title: 'Deployment guidance included',
    text: 'Website ke andar hi GitHub aur Vercel deployment ke clear steps diye gaye hain taaki aap project ko live kar sako.',
  },
]

const steps = [
  'GitHub par new repository banao aur project files push karo.',
  'Vercel account me GitHub login karke “Add New Project” select karo.',
  'Apni repository import karo aur framework preset Vite detect hone do.',
  'Build command `npm run build` aur output directory `dist` confirm karo.',
  'Deploy button press karo. Har next git push par auto redeploy ho jayega.',
]

const usageFlow = [
  {
    title: '1. Launch Workspace',
    desc: 'User login karke ek hosted database lab open karta hai.',
  },
  {
    title: '2. Pick Engine',
    desc: 'MongoDB, Redis ya Cassandra choose karke isolated environment start hota hai.',
  },
  {
    title: '3. Connect & Query',
    desc: 'Browser terminal, query editor aur sample credentials ke through testing hoti hai.',
  },
]

function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.16),transparent_30%),radial-gradient(circle_at_left,rgba(124,58,237,0.18),transparent_28%),linear-gradient(180deg,#050816_0%,#0B1020_100%)]" />

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-8 sm:px-10 lg:px-12">
        <header className="mb-14 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold tracking-[0.24em] text-cyan-200 uppercase">
              <Layers3 className="h-4 w-4" />
              DB Cloud Platform
            </div>
            <h1 className="max-w-3xl text-4xl font-black tracking-tight text-white sm:text-5xl">
              Install ki tension ke bina MongoDB, Redis aur Cassandra use karne wali platform website.
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-300 sm:text-lg">
              Yeh ek simple product-style website hai jo aapke idea ko present karti hai: ek hosted platform jahan user browser ke through databases use kar sake bina apne system me software install kiye.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="#deploy"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Deployment Steps
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#platform"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Platform
              <PlayCircle className="h-4 w-4" />
            </a>
          </div>
        </header>

        <section className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              {stacks.map((stack) => (
                <div key={stack.name} className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-2xl shadow-cyan-950/20 backdrop-blur">
                  <div className={`mb-4 h-2 w-20 rounded-full bg-gradient-to-r ${stack.color}`} />
                  <div className="text-xl font-bold">{stack.name}</div>
                  <div className="mt-1 text-sm text-cyan-200">{stack.tag}</div>
                  <ul className="mt-4 space-y-2 text-sm text-slate-300">
                    {stack.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-cyan-300" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-transparent to-violet-500/10 p-6">
              <div className="mb-3 flex items-center gap-3 text-cyan-200">
                <ServerCog className="h-5 w-5" />
                <span className="font-semibold">What this platform would do</span>
              </div>
              <p className="text-slate-300 leading-7">
                Realistically, MongoDB, Redis aur Cassandra ko bina install kiye chalane ke liye backend me hosted containers, managed instances, authentication, storage aur sandbox orchestration chahiye hoti hai. Yeh website us idea ka professional frontend showcase hai jise aap investors, clients ya team ko dikha sakte ho.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B1228] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
            <img src="/images/hero-dashboard.jpg" alt="Cloud database dashboard" className="h-full w-full object-cover" />
          </div>
        </section>

        <section id="platform" className="mt-20">
          <div className="mb-8 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">Platform Overview</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Simple SaaS-style landing page for your database platform idea</h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <article key={feature.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
                  <div className="mb-4 inline-flex rounded-2xl bg-cyan-400/10 p-3 text-cyan-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{feature.text}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-3">
              <Workflow className="h-5 w-5 text-cyan-300" />
              <h3 className="text-2xl font-bold">User Flow</h3>
            </div>
            <div className="space-y-4">
              {usageFlow.map((item) => (
                <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/30 p-4">
                  <div className="font-semibold text-white">{item.title}</div>
                  <div className="mt-2 text-sm leading-7 text-slate-300">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-3">
              <Database className="h-5 w-5 text-cyan-300" />
              <h3 className="text-2xl font-bold">Important Note</h3>
            </div>
            <p className="text-sm leading-7 text-slate-300">
              Agar aap actual live browser-based MongoDB/Redis/Cassandra service banana chahte ho, to next phase me backend chahiye hoga: Docker/Kubernetes, secure API layer, auth, persistent volumes, usage limits aur billing. Current version ek polished frontend demo + deployment guide hai.
            </p>
            <div className="mt-5 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm leading-7 text-amber-100">
              Is tarah ke tool ko production me banana possible hai, lekin sirf static frontend se databases run nahi honge. Uske liye server infrastructure zaroori hota hai.
            </div>
          </div>
        </section>

        <section id="deploy" className="mt-20 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
          <div className="flex items-center gap-3 text-cyan-300">
            <Github className="h-6 w-6" />
            <p className="text-sm font-semibold uppercase tracking-[0.25em]">GitHub + Vercel Deploy Steps</p>
          </div>
          <h2 className="mt-4 text-3xl font-bold text-white">GitHub ke through deploy karne ke steps</h2>

          <div className="mt-8 grid gap-4 md:grid-cols-5">
            {steps.map((step, index) => (
              <div key={step} className="rounded-3xl border border-white/10 bg-slate-950/30 p-5">
                <div className="mb-3 text-sm font-bold text-cyan-300">Step {index + 1}</div>
                <p className="text-sm leading-7 text-slate-300">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-[#0A1022] p-5">
              <h3 className="text-lg font-semibold text-white">Git commands</h3>
              <pre className="mt-4 overflow-x-auto rounded-2xl bg-slate-950/80 p-4 text-sm leading-7 text-cyan-200"><code>{`git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main`}</code></pre>
            </div>

            <div className="rounded-3xl border border-white/10 bg-[#0A1022] p-5">
              <h3 className="text-lg font-semibold text-white">Vercel settings</h3>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
                <li><span className="font-semibold text-white">Framework:</span> Vite</li>
                <li><span className="font-semibold text-white">Build Command:</span> npm run build</li>
                <li><span className="font-semibold text-white">Output Directory:</span> dist</li>
                <li><span className="font-semibold text-white">Install Command:</span> npm install</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
