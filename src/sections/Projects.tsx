import docagentImage from "@/assets/images/docagent.png";
import financialTransactionEngineImage from "@/assets/images/financial-transaction-engine.png";
import telemetryBenchImage from "@/assets/images/telemetry-bench.png";
import marketMakingImage from "@/assets/images/market-making-simulator.png";
import imageTwo from "@/assets/images/imageDos.png";
import Image, { type StaticImageData } from "next/image";
import CheckCircleIcon from "@/assets/icons/check-circle.svg";
import ArrowUpRightIcon from "@/assets/icons/arrow-up-right.svg";
import { SectionHeader } from "@/components/SectionHeader";
import { Card } from "@/components/Card";

type ProjectLink = { label: string; href: string };

type FeaturedProject = {
  kind: string;
  title: string;
  stack: string[];
  results: string[];
  primary: ProjectLink;
  secondary?: ProjectLink;
  image?: StaticImageData;
  visual?: "arrow-diff" | "latency-histogram";
};

type MoreProject = {
  kind: string;
  title: string;
  summary: string;
  stack: string[];
  link: ProjectLink;
  image: StaticImageData;
};

const featuredProjects: FeaturedProject[] = [
  {
    kind: "Personal Project",
    title: "DocAgent",
    stack: ["Python", "FastAPI", "Postgres", "pgvector", "Docker", "GitHub Actions"],
    results: [
      "Full-stack RAG system on async FastAPI + Postgres/pgvector with SSE streaming answers, source citations, and validated agentic tool use",
      "239 tests against real Postgres in CI, plus a 50-question eval suite that gates PRs on quality (cross-encoder reranking: +21 points retrieval rank, 93% answer correctness)",
      "Dockerized and live on Hugging Face Spaces with sub-500 ms first-token latency",
    ],
    primary: {
      label: "Try Live Demo",
      href: "https://huggingface.co/spaces/nathanwjchung/docagent",
    },
    secondary: { label: "View Code", href: "https://github.com/NathanChung4/docagent" },
    image: docagentImage,
  },
  {
    kind: "Personal Project",
    title: "Financial Transaction Engine",
    stack: ["Go", "PostgreSQL", "Docker", "Prometheus", "Grafana"],
    results: [
      "Immutable double-entry ledger with exactly-once, idempotent transfers via ordered row locking: 5,630 transfers/s (11× target) with 0 errors across 170K+ requests",
      "Bug-hunt suite that reproduces 5 concurrency and idempotency hazards (deadlocks, overspend, non-atomic writes) with before/after tests proving each fix",
      "Crash safety checked by SIGKILL chaos testing: no lost or duplicated money, with Prometheus RED metrics on a provisioned Grafana dashboard",
    ],
    primary: {
      label: "View on GitHub",
      href: "https://github.com/NathanChung4/financial-transaction-engine",
    },
    image: financialTransactionEngineImage,
  },
  {
    kind: "Personal Project",
    title: "Low-Latency Matching Engine",
    stack: ["C++20", "CMake", "ASan/UBSan"],
    results: [
      "Price-time priority limit order book (limit, market, IOC, FOK, cancel, modify) with indexed price levels and O(1) hash-map cancels",
      "30M+ orders/s on one core at 166 ns p99 latency, with every benchmark reproducible from a seed",
      "Correctness proven by differential testing against a reference matcher on 2M+ seeded random orders, with injected-bug checks and sanitizer runs",
    ],
    primary: {
      label: "View on GitHub",
      href: "https://github.com/NathanChung4/cpp-matching-engine",
    },
    visual: "latency-histogram",
  },
  {
    kind: "Open Source · Merged",
    title: "Apache Arrow",
    stack: ["C++", "Parquet", "CMake", "GoogleTest"],
    results: [
      "Refactored Parquet C++'s hand-built JSON serialization (8 logical types) onto Arrow's structured JsonWriter, fixing a latent invalid-JSON escaping bug",
      "Extended JsonWriter with a new GetPrettyString() method after maintainer review widened the fix's scope",
      "Resolved a merge conflict with a concurrent fix and got the PR merged into a 16k-star project",
    ],
    primary: {
      label: "View Merged PR",
      href: "https://github.com/apache/arrow/pull/50877",
    },
    visual: "arrow-diff",
  },
];

const moreProjects: MoreProject[] = [
  {
    kind: "Personal Project",
    title: "Market-Making Simulator",
    summary:
      "Fixed-spread, inventory-skew and Avellaneda-Stoikov market makers on the same seeded order flow. Over 100 seeds, Avellaneda-Stoikov earned 21% more than a fixed spread.",
    stack: ["Python", "NumPy", "FastAPI", "React"],
    link: {
      label: "View on GitHub",
      href: "https://github.com/NathanChung4/market-making-simulator",
    },
    image: marketMakingImage,
  },
  {
    kind: "Personal Project",
    title: "TelemetryBench",
    summary:
      "Ingests hardware sweep CSVs behind 8 REST endpoints and scores run quality with an Isolation Forest that catches drift static thresholds miss.",
    stack: ["FastAPI", "Streamlit", "scikit-learn", "Docker"],
    link: {
      label: "View on GitHub",
      href: "https://github.com/NathanChung4/telemetry-bench",
    },
    image: telemetryBenchImage,
  },
  {
    kind: "Arkane Digital",
    title: "Arkane Digital Website",
    summary:
      "Helped build the company's official site during my internship, using the Raikoo design-to-code platform.",
    stack: ["Raikoo", "Design-to-code"],
    link: { label: "Visit Live Site", href: "https://www.arkanedigital.com/" },
    image: imageTwo,
  },
];

// A real excerpt from the merged PR (cpp/src/parquet/types.cc).
const arrowDiff: { sign: "-" | "+" | " "; code: string }[] = [
  { sign: " ", code: "std::string Decimal::ToJSON() const {" },
  { sign: "-", code: '  std::stringstream json;' },
  { sign: "-", code: '  json << R"({"Type": "Decimal", "precision": )"' },
  { sign: "-", code: '       << precision_ << R"(, "scale": )" << scale_ << "}";' },
  { sign: "-", code: "  return json.str();" },
  { sign: "+", code: "  ::arrow::json::JsonWriter writer;" },
  { sign: "+", code: "  writer.StartObject();" },
  { sign: "+", code: '  writer.StringField("Type", "Decimal");' },
  { sign: "+", code: '  writer.IntField("precision", precision_);' },
  { sign: "+", code: '  writer.IntField("scale", scale_);' },
  { sign: "+", code: "  writer.EndObject();" },
  { sign: "+", code: "  PARQUET_ASSIGN_OR_THROW(auto json, writer.GetString());" },
  { sign: "+", code: "  return std::string(json);" },
  { sign: " ", code: "}" },
];

const panelClass =
  "mt-8 lg:mt-0 lg:absolute lg:inset-y-0 lg:left-0 lg:w-[560px] rounded-t-xl lg:rounded-tr-none lg:rounded-l-xl border border-white/10 bg-gray-950/80 overflow-hidden shadow-2xl";

const PanelBar = ({ label, badge }: { label: string; badge?: string }) => (
  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 text-xs text-white/60">
    <span className="size-2.5 rounded-full bg-white/15" />
    <span className="size-2.5 rounded-full bg-white/15" />
    <span className="size-2.5 rounded-full bg-white/15" />
    <span className="ml-2 font-mono">{label}</span>
    {badge && (
      <span className="ml-auto rounded-full bg-violet-500/20 text-violet-200 px-2 py-0.5 font-semibold">
        {badge}
      </span>
    )}
  </div>
);

const ArrowDiffPanel = () => (
  <div className={panelClass}>
    <PanelBar label="cpp/src/parquet/types.cc" badge="Merged" />
    <pre className="text-xs leading-relaxed font-mono py-3 overflow-x-auto">
      {arrowDiff.map((line, i) => (
        <div
          key={i}
          className={
            line.sign === "+"
              ? "bg-emerald-400/10 text-emerald-200 px-4"
              : line.sign === "-"
              ? "bg-rose-400/10 text-rose-200/80 px-4"
              : "text-white/60 px-4"
          }
        >
          <span className="select-none inline-block w-4 opacity-60">{line.sign}</span>
          {line.code}
        </div>
      ))}
    </pre>
  </div>
);

// The benchmark chart straight from the repo's results/latency_histogram.svg.
const LatencyPanel = () => (
  <div className={panelClass}>
    <PanelBar label="results/latency_histogram.svg" />
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img
      src="/images/matching-engine-latency.svg"
      alt="Per-order latency histogram: p50 42 ns, p99 166 ns, p99.9 250 ns over 1,000,000 orders"
      width={880}
      height={500}
      loading="lazy"
      className="w-full h-auto"
    />
  </div>
);

const StackChips = ({ stack, label = "Tech stack" }: { stack: string[]; label?: string }) => (
  <ul className="flex flex-wrap gap-2" aria-label={label}>
    {stack.map((tech) => (
      <li
        key={tech}
        className="text-xs font-semibold text-white/70 border border-white/15 rounded-full px-2.5 py-1"
      >
        {tech}
      </li>
    ))}
  </ul>
);

const buttonBase =
  "h-12 w-full md:w-auto px-6 rounded-xl font-semibold inline-flex items-center justify-center gap-2 transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-300/50 active:scale-[.97]";

export const ProjectsSection = () => {
  return (
    <section id="projects" className="pb-16 lg:py-20">
      <div className="container">
        <SectionHeader
          title="Featured Projects"
          subtitle="What I've Built"
          description="Systems I designed, tested, and measured end to end, plus my open-source work."
        />
        <div className="flex flex-col mt-10 md:mt-20 gap-20">
          {featuredProjects.map((project) => (
            <Card
              key={project.title}
              className="px-8 pt-8 pb-0 md:pt-12 md:px-10 lg:pt-16 lg:px-20"
            >
              <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                <div className="lg:pb-16">
                  <div className="bg-gradient-to-r from-emerald-300 to-sky-400 inline-flex gap-2 font-bold uppercase tracking-widest text-sm text-transparent bg-clip-text">
                    <span>{project.kind}</span>
                  </div>
                  <h3 className="font-serif text-2xl mt-2 md:mt-5 md:text-4xl">
                    {project.title}
                  </h3>
                  <div className="mt-4">
                    <StackChips stack={project.stack} />
                  </div>
                  <hr className="border-t-2 border-white/5 mt-4 md:mt-5" />
                  <ul className="flex flex-col gap-4 mt-4 md:mt-5">
                    {project.results.map((result, index) => (
                      <li
                        className="flex gap-2 text-sm md:text-base text-white/60"
                        key={index}
                      >
                        <CheckCircleIcon className="size-5 md:size-6 shrink-0" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col md:flex-row gap-4 mt-8">
                    <a
                      href={project.primary.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${buttonBase} bg-white text-gray-950`}
                    >
                      <span>{project.primary.label}</span>
                      <ArrowUpRightIcon className="size-4" />
                    </a>
                    {project.secondary && (
                      <a
                        href={project.secondary.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${buttonBase} border border-white/15`}
                      >
                        <span>{project.secondary.label}</span>
                        <ArrowUpRightIcon className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
                <div className="relative">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title}`}
                      sizes="(min-width: 1200px) 600px, 100vw"
                      className="mt-8 -mb-4 md:-mb-0 lg:mt-0 lg:absolute lg:h-full lg:w-auto lg:max-w-none"
                    />
                  ) : project.visual === "arrow-diff" ? (
                    <ArrowDiffPanel />
                  ) : project.visual === "latency-histogram" ? (
                    <LatencyPanel />
                  ) : null}
                </div>
              </div>
            </Card>
          ))}
        </div>

        <h3 className="mt-24 text-center uppercase font-semibold tracking-widest text-sm text-white/60">
          More Projects
        </h3>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {moreProjects.map((project) => (
            <a
              key={project.title}
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title}: ${project.link.label}`}
              className="group block rounded-3xl transition duration-200 hover:-translate-y-1 active:scale-[.98]"
            >
              <Card className="h-full p-0 md:p-0 lg:p-0 flex flex-col group-hover:after:outline-emerald-300/40">
                <div className="aspect-[16/10] overflow-hidden border-b border-white/10 bg-gray-950">
                  <Image
                    src={project.image}
                    alt=""
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="w-full h-full object-cover object-left-top transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6">
                  <div className="bg-gradient-to-r from-emerald-300 to-sky-400 font-bold uppercase tracking-widest text-xs text-transparent bg-clip-text">
                    {project.kind}
                  </div>
                  <h4 className="font-serif text-xl mt-2">{project.title}</h4>
                  <p className="text-sm text-white/60 mt-2 flex-1">{project.summary}</p>
                  <div className="mt-4">
                    <StackChips stack={project.stack} />
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    {project.link.label}
                    <ArrowUpRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
