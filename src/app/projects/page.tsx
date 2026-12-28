import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-background font-sf text-foreground selection:bg-neutral-200">
      <article className="mx-auto max-w-2xl px-6 py-24 md:py-32">
        {/* Header */}
        <header className="mb-16">
          <h1 className="font-instrument mb-4 text-4xl font-light tracking-tight md:text-5xl">
            Projects
          </h1>
          <p className="text-neutral-500 font-light text-lg">
            Ambitious systems, products, and platforms designed and built by Highlander Builders Initiative.
          </p>
          <div className="h-px w-full bg-neutral-100 mt-6" />
        </header>

        {/* Projects List */}
        <div className="space-y-16">
          {/* Project Card: Highlander Hub */}
          <section className="group relative rounded-2xl border border-neutral-100 bg-neutral-50/30 p-6 transition-all duration-300 hover:bg-neutral-50/70 hover:shadow-[0_4px_20px_rgba(0,0,0,0.02)]">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h2 className="font-instrument text-2xl font-light italic text-neutral-900 group-hover:text-black">
                Highlander Hub
              </h2>
            </div>

            <p className="text-neutral-800 text-lg font-light leading-relaxed mb-6">
              A live bulletin of what&rsquo;s happening at UC Riverside. Highlander Hub reads the Instagram posts and flyers of 650+ campus accounts, works out which ones are events, and puts them all in one searchable feed.
            </p>

            {/* Context/Problem & Solution Details */}
            <div className="space-y-6 text-sm text-neutral-600 font-light border-l border-neutral-200 pl-4 mb-6">
              <div>
                <strong className="font-medium text-neutral-800 block text-xs uppercase tracking-wider mb-1">
                  The Problem
                </strong>
                <p>
                  UCR clubs announce events on Instagram, often with the date and room printed only on the flyer. Keeping up meant following dozens of accounts and catching each post in time.
                </p>
              </div>

              <div>
                <strong className="font-medium text-neutral-800 block text-xs uppercase tracking-wider mb-1">
                  The Solution
                </strong>
                <p>
                  A Python pipeline that runs every eight hours, with nothing for clubs to submit. It collects new posts, reads every flyer slide with OCR, uses Gemini to pick out the events, and publishes them to a Next.js site where students can search, filter, and save events to their calendar.
                </p>
              </div>

              <div>
                <strong className="font-medium text-neutral-800 block text-xs uppercase tracking-wider mb-1">
                  Technical Highlights
                </strong>
                <ul className="list-outside list-disc space-y-2 mt-1 pl-4 text-neutral-500">
                  <li>
                    <strong className="font-medium text-neutral-700">AI that has to cite its source.</strong> For every event, Gemini must point to the caption or flyer slide it came from. Code checks the date and time against that text and rejects anything it can&rsquo;t support.
                  </li>
                  <li>
                    <strong className="font-medium text-neutral-700">A duplicate detector we trained ourselves.</strong> Clubs often post the same event more than once. A small model trained on 1,500+ labeled pairs compares titles, times, venues, and flyer images to merge repeats into one listing, with no LLM calls.
                  </li>
                  <li>
                    <strong className="font-medium text-neutral-700">Model-checked admin edits.</strong> A TLA+ model checks every way a pipeline run can overlap with up to two admin actions, so automation can&rsquo;t undo a human correction. It runs in CI on every pull request.
                  </li>
                  <li>
                    <strong className="font-medium text-neutral-700">Served from the edge.</strong> The site runs on Cloudflare Workers and caches public pages close to visitors, so repeat views load without being rendered again.
                  </li>
                  <li>
                    <strong className="font-medium text-neutral-700">A free public API.</strong> Anyone can build on the same event data as JSON, no key needed.{" "}
                    <Link href="https://highlanderhub.app/developers" target="_blank" className="underline underline-offset-2 hover:text-black">
                      Read the docs
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link href="https://highlanderhub.app" target="_blank" className="inline-block">
                <Button variant="fancy" className="rounded-full px-4 py-1.5 font-instrument text-sm">
                  View Website
                </Button>
              </Link>
              <Link href="https://github.com/Highlander-Builders-Initiative/HighlanderHub" target="_blank" className="inline-block">
                <Button variant="fancy-outline" className="rounded-full px-4 py-1.5 font-instrument text-sm">
                  View Repository
                </Button>
              </Link>
            </div>
          </section>

          {/* Project Card: Future Projects Placeholder */}
          <section className="rounded-2xl border border-dashed border-neutral-200 p-6 text-center bg-transparent">
            <h3 className="font-instrument text-xl font-light text-neutral-400 italic mb-2">
              Ambitious systems in development...
            </h3>
            <p className="text-sm text-neutral-400 font-light max-w-md mx-auto">
              Our teams are constantly conceiving and iterating on open source infrastructure, developer tooling, and smart systems for UCR students.
            </p>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-neutral-100 text-sm text-neutral-400 font-light">
          © {new Date().getFullYear()} Highlander Builders Initiative
        </footer>
      </article>
    </main>
  );
}
