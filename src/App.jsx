// src/App.jsx
import React from "react";

/** ====== YOUR DATA ====== */
const projects = [
  {
    title: "Engineering Drawing – Bubble Annotation Pipeline",
    period: "2024–2025",
    blurb:
      "Local pipeline that auto-detects dimension texts on SolidWorks-style drawings, generates bubble annotations (red circles + indices + arrows), and exports CSV/XLSX/JSON with a Gradio UI.",
    highlights: [
      "PaddleOCR v3/v2 fallback + heuristics for length/diameter/radius/angle/thread/roughness",
      "Bubble radius/pointer customization, exclusion zones, manual review UI",
      "Multi-backend failover; atomic write; JSON/CSV/XLSX exporters",
    ],
    links: {
      code: "https://github.com/Ted-Yanzeg/Engineering_Bubble_Drawing",
      // demo: "...",
      // writeup: "...",
    },
  },
  {
    title: "Crop Disease Detection + Post-Editing (CEDI)",
    period: "2025",
    blurb:
      "Dataset curation for rice/wheat/maize; YOLOv8/YOLOv12 training; assisted Qwen2.5-VL fine-tuning; built post-editing pipeline (Qwen + Kontext-Flux) to correct small-text errors and remove artifacts.",
    highlights: [
      "~30k images processed; ~70% correction accuracy (final)",
      ">85% Precision / mAP50 on local GPU servers",
      "Improved dataset usability and reliability",
    ],
    links: {
      // code: "...",
    },
  },
  {
    title: "Stats 418 – Mtcars Flask API (Docker + Cloud Run)",
    period: "2025-05",
    blurb:
      "Built a linear regression API around mtcars.csv, containerized with Docker and deployed to Google Cloud Run. Includes README, example curl, and CI scripts.",
    highlights: [
      "Train/test split + metrics",
      "Public endpoint with simple auth",
      "Reproducible Docker image + docs",
    ],
    links: {
      code: "https://github.com/Ted-Yanzeg/Mtcars-Flask-Api",
    },
  },
  {
    title: "Text Mining – Uvalde Twitter Sentiment",
    period: "2024",
    blurb:
      "Analyzed emotion decay (anger/sadness) over time; geographic differences; TF-IDF + simple sentiment; explored engagement vs intensity.",
    highlights: ["Small corpus; tidytext TF/IDF", "Clean write-up with plots"],
    links: {},
  },
];

/** ====== UI HELPERS ====== */
function Section({ id, title, children }) {
  return (
    <section
      id={id}
      className="scroll-mt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-6">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Pill({ children }) {
  return (
    <span className="px-2.5 py-1 rounded-full text-xs border border-gray-300/60 bg-white/70 backdrop-blur">
      {children}
    </span>
  );
}

function ProjectCard({ p }) {
  // Build links array dynamically; render only those that exist
  const linkItems = [];
  if (p.links?.demo) linkItems.push({ label: "Demo", href: p.links.demo });
  if (p.links?.code) linkItems.push({ label: "Code", href: p.links.code });
  if (p.links?.writeup)
    linkItems.push({ label: "Write-up", href: p.links.writeup });

  return (
    <div className="group rounded-2xl border border-gray-200 bg-white/70 backdrop-blur shadow-sm hover:shadow-md transition p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium leading-tight">{p.title}</h3>
          <p className="text-sm text-gray-500 mt-0.5">{p.period}</p>
        </div>
        <Pill>Project</Pill>
      </div>

      {p.blurb && <p className="text-sm text-gray-700 mt-3">{p.blurb}</p>}

      {p.highlights?.length > 0 && (
        <ul className="list-disc ml-5 mt-3 space-y-1 text-sm text-gray-700">
          {p.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}

      {linkItems.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-4 items-center">
          {linkItems.map((l, idx) => (
            <React.Fragment key={l.label}>
              <a
                className="text-sm underline underline-offset-4 hover:no-underline"
                href={l.href}
                target="_blank"
                rel="noreferrer"
              >
                {l.label}
              </a>
              {idx !== linkItems.length - 1 && (
                <span className="text-gray-300">•</span>
              )}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}

/** ====== PAGE ====== */
export default function App() {
  const lastUpdated = new Date().toISOString().slice(0, 10);

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#home" className="font-semibold tracking-tight">
            Yanze Guo · Portfolio
          </a>
          <nav className="hidden sm:flex gap-6 text-sm">
            <a className="hover:underline underline-offset-4" href="#about">
              About
            </a>
            <a className="hover:underline underline-offset-4" href="#projects">
              Projects
            </a>
            <a className="hover:underline underline-offset-4" href="#resume">
              Résumé
            </a>
            <a className="hover:underline underline-offset-4" href="#contact">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        id="home"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
      >
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight tracking-tight">
              Yanze Guo
            </h1>
            <p className="mt-4 text-gray-700 text-base sm:text-lg max-w-prose">
              UCLA MASDS candidate (Dec 2025). Hands-on ML/analytics: crop-disease
              detection (YOLOv8/12; Qwen2.5-VL), engineering drawing bubble annotation,
              portfolio optimization, game analytics, and production-grade pipelines.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="px-4 py-2 rounded-xl border bg-black text-white text-sm hover:opacity-90"
              >
                See Projects
              </a>
              <a
                href="#resume"
                className="px-4 py-2 rounded-xl border border-gray-300 text-sm hover:bg-gray-50"
              >
                View Résumé
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-gray-600">
              <Pill>Python</Pill>
              <Pill>R</Pill>
              <Pill>SQL</Pill>
              <Pill>YOLOv8/12</Pill>
              <Pill>Qwen2.5-VL</Pill>
              <Pill>Docker</Pill>
              <Pill>GCP</Pill>
              <Pill>Gradio</Pill>
            </div>
          </div>
          <div className="hidden md:block">
            {/* Hero visual */}
            <div className="hidden md:block">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-gray-200">
                <img
                  src="/hero-cover.jpg"      // ← 把图片放到 public/ 目录下，改成你的文件名
                  alt="Yanze Guo portfolio hero"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" title="About">
        <div className="space-y-4 text-gray-700">
          <p>
            Hi! I’m <strong>Yanze Guo</strong>, a Master of Applied Statistics & Data
            Science candidate at UCLA (graduating <strong>December 2025</strong>). I
            build practical ML systems: from dataset curation and fine-tuning
            multimodal models to analytics pipelines that ship.
          </p>
          <p>
            Experience highlights: AI Engineering Intern at{" "}
            <strong>China Electronics Digital Innovation (CEDI)</strong> (crop-disease
            detection; Qwen2.5-VL; image post-editing, ~30k images),{" "}
            <strong>Zhipu AI</strong> (prompting/fine-tuning CogVLM/MiniCPM; RAG
            integrations), and <strong>NetEase</strong> (SQL dashboards; creator ops). I
            code in Python, R, and SQL and enjoy turning experiments into reliable
            tools.
          </p>
          <p>
            I’m currently interested in vision-language OCR vs classic OCR, engineering
            drawing understanding, and robust data-engineering for ML.
          </p>
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" title="Projects">
        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((p) => (
            <ProjectCard key={p.title} p={p} />
          ))}
        </div>
      </Section>

      {/* Résumé */}
      <Section id="resume" title="Résumé">
        <div className="rounded-2xl border border-gray-200 bg-white/70 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-medium">Yanze Guo</h3>
              <p className="text-sm text-gray-600">UCLA · MASDS (Expected Dec 2025)</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="/resume_yanze_guo.pdf" // place your PDF in /public
                target="_blank"
                rel="noreferrer"
                className="px-3 py-2 rounded-lg border bg-black text-white text-xs hover:opacity-90"
              >
                Download PDF
              </a>
              <button
                onClick={() => window.print()}
                className="px-3 py-2 rounded-lg border text-xs hover:bg-gray-50"
              >
                Print This Page
              </button>
            </div>
          </div>
          <div className="mt-4 grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="font-semibold">Experience</h4>
              <ul className="mt-2 space-y-2">
                <li>
                  <div className="font-medium">AI Engineering Intern · CEDI</div>
                  <div className="text-xs text-gray-600">Jul 2025 – Present</div>
                  <ul className="list-disc ml-5 mt-1 space-y-1">
                    <li>
                      Crop-disease dataset curation (rice/wheat/maize); YOLOv8/12 training
                    </li>
                    <li>
                      Assisted Qwen2.5-VL fine-tuning; image post-editing pipeline (~30k imgs, ~70% corr.)
                    </li>
                  </ul>
                </li>
                <li>
                  <div className="font-medium">AI Intern · Zhipu AI</div>
                  <div className="text-xs text-gray-600">2024–2025</div>
                  <ul className="list-disc ml-5 mt-1 space-y-1">
                    <li>Prompts for CogVLM-40B/MiniCPM-V2.6; fine-tuning + RAG integrations</li>
                  </ul>
                </li>
                <li>
                  <div className="font-medium">Ops/Analytics · NetEase</div>
                  <div className="text-xs text-gray-600">2024</div>
                  <ul className="list-disc ml-5 mt-1 space-y-1">
                    <li>SQL-based performance dashboards; content strategy insights</li>
                  </ul>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold">Education</h4>
              <ul className="mt-2 space-y-2">
                <li>
                  <div className="font-medium">UCLA · MASDS</div>
                  <div className="text-xs text-gray-600">Expected Dec 2025</div>
                </li>
              </ul>
              <h4 className="font-semibold mt-6">Skills</h4>
              <p className="mt-2 text-gray-700">
                Python (Pandas, NumPy, Scikit-learn), R (tidyverse), SQL, YOLOv8/12, VLMs
                (Qwen2.5-VL, CogVLM), Docker, Cloud Run, GCP, Gradio, Git
              </p>
            </div>
            <div>
              <h4 className="font-semibold">Selected Coursework</h4>
              <ul className="mt-2 list-disc ml-5 space-y-1">
                <li>STAT 418 — Data Science at the Command Line</li>
                <li>STAT 425 — Text Mining</li>
                <li>STAT 417 — Investment Science & Portfolio Optimization</li>
              </ul>
              <h4 className="font-semibold mt-6">Awards / Notes</h4>
              <ul className="mt-2 list-disc ml-5 space-y-1">
                <li>Deployed multiple course projects; emphasis on reproducibility</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="Contact">
        <div className="rounded-2xl border border-gray-200 bg-white/70 p-5">
          <div className="grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h3 className="font-medium">Let’s connect</h3>
              <p className="text-sm text-gray-700 mt-2">
                Prefer email. I’m also happy to share more project details on request.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <a
                  className="px-3 py-2 rounded-lg border bg-black text-white hover:opacity-90"
                  href="mailto:yanzeguo20@ucla.edu?subject=Portfolio%20Inquiry"
                >
                  Email Me
                </a>
                <a
                  className="px-3 py-2 rounded-lg border hover:bg-gray-50"
                  href="https://www.linkedin.com/in/yanzeguo/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  className="px-3 py-2 rounded-lg border hover:bg-gray-50"
                  href="https://github.com/Ted-Yanzeg"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
            <div
              aria-hidden
              className="aspect-video rounded-xl border border-gray-200 bg-gradient-to-br from-gray-100 to-gray-200 grid place-items-center"
            >
              <svg
                width="120"
                height="120"
                viewBox="0 0 24 24"
                fill="none"
                aria-label="Contact placeholder"
              >
                <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.25" />
                <path d="M4 20c1-4 6-6 8-6s7 2 8 6" stroke="currentColor" strokeWidth="1.25" />
              </svg>
            </div>
          </div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 mt-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-sm text-gray-600 flex flex-wrap items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Yanze Guo. All rights reserved.</p>
          <p>Last updated: {lastUpdated}</p>
        </div>
      </footer>
    </main>
  );
}
