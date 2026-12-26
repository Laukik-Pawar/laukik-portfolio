import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  return {
    title: study.name,
    description: study.problem,
    alternates: { canonical: `/work/${study.slug}` },
    openGraph: { title: study.title, description: study.problem },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) notFound();

  return (
    <main className="min-h-screen bg-[#F5F2EC] text-slate-900">
      <header className="bg-[#080B14] text-white">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <Link href="/#projects" className="text-sm text-slate-300 hover:text-amber-300">← All projects</Link>
          <Link href="/" className="font-serif text-lg">Laukik Pawar<span className="text-amber-300">.</span></Link>
        </nav>
        <div className="mx-auto max-w-6xl px-6 pb-16 pt-12 md:pb-24">
          <p className="text-sm font-medium text-amber-300">{study.name} · {study.status}</p>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight md:text-6xl">{study.title}</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{study.problem}</p>
          <a className="mt-8 inline-flex rounded-full bg-amber-300 px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-amber-200" href={`https://github.com/Laukik-Pawar/${study.repo}`}>View source on GitHub ↗</a>
        </div>
      </header>

      <article className="mx-auto max-w-6xl space-y-16 px-6 py-14 md:space-y-20 md:py-20">
        <section aria-labelledby="approach">
          <h2 id="approach" className="font-serif text-3xl md:text-4xl">How I approached it</h2>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-700">{study.approach}</p>
          <figure className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 md:p-8">
            <figcaption className="mb-5 text-sm font-semibold text-slate-700">System flow</figcaption>
            <ol className="grid gap-4 md:grid-cols-4">
              {study.flow.map((step, index) => (
                <li key={step.title} className="relative flex min-h-32 flex-col justify-center rounded-xl border border-slate-200 bg-[#F5F2EC] p-4 md:p-5">
                  <span className="font-mono text-xs text-amber-700">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{step.detail}</p>
                  {index < study.flow.length - 1 && <span aria-hidden="true" className="absolute -bottom-5 left-1/2 z-10 text-amber-700 md:-right-4 md:left-auto md:top-1/2 md:bottom-auto"><span className="md:hidden">↓</span><span className="hidden md:inline">→</span></span>}
                </li>
              ))}
            </ol>
          </figure>
        </section>

        <section aria-labelledby="decisions">
          <h2 id="decisions" className="font-serif text-3xl md:text-4xl">Engineering decisions</h2>
          <dl className="mt-6 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {study.decisions.map((item) => (
              <div key={item.challenge} className="grid gap-3 p-5 md:grid-cols-[1fr_2fr] md:gap-8 md:p-7">
                <dt className="font-semibold text-slate-900">{item.challenge}</dt>
                <dd className="leading-7 text-slate-600">{item.decision}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="evidence">
          <h2 id="evidence" className="font-serif text-3xl md:text-4xl">Evidence</h2>
          <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {study.metrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-slate-200 bg-white p-5">
                <dt className="text-sm leading-6 text-slate-600">{metric.label}</dt>
                <dd className="mt-2 font-serif text-3xl tabular-nums text-slate-900">{metric.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-5 leading-7 text-slate-800">{study.finding}</p>
        </section>

        <section aria-labelledby="limits">
          <h2 id="limits" className="font-serif text-3xl md:text-4xl">Limitations and next steps</h2>
          <ul className="mt-5 max-w-4xl list-disc space-y-3 pl-5 leading-7 text-slate-700">
            {study.limitations.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section aria-labelledby="sources" className="border-t border-slate-300 pt-8">
          <h2 id="sources" className="font-serif text-2xl">Explore the implementation</h2>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {study.evidence.map((item) => <li key={item.url}><a href={item.url} className="font-medium text-amber-800 underline underline-offset-4 hover:text-slate-900">{item.label} ↗</a></li>)}
          </ul>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link href="/#projects" className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold hover:bg-white">← Back to all projects</Link>
            {caseStudies.filter((item) => item.slug !== study.slug).map((item) => <Link key={item.slug} href={`/work/${item.slug}`} className="text-sm font-medium text-slate-700 hover:underline">{item.name} →</Link>)}
          </div>
        </section>
      </article>
    </main>
  );
}
