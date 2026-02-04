"use client";

import { useMemo, useState } from "react";

type FormState = {
  name: string;
  type: string;
  city: string;
};

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildHtml({ name, type, city }: FormState) {
  const safeName = escapeHtml(name || "Your Business");
  const safeType = escapeHtml(type || "Small Business");
  const safeCity = escapeHtml(city || "your area");

  // Single-file HTML using Tailwind CDN so the output is portable
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>${safeName} | ${safeType} in ${safeCity}</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-white text-slate-900">
  <header class="border-b">
    <div class="mx-auto max-w-5xl px-6 py-6 flex items-center justify-between">
      <div class="font-semibold text-lg">${safeName}</div>
      <nav class="text-sm text-slate-600 flex gap-5">
        <a href="#services" class="hover:text-slate-900">Services</a>
        <a href="#about" class="hover:text-slate-900">About</a>
        <a href="#contact" class="hover:text-slate-900">Contact</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="mx-auto max-w-5xl px-6 py-14">
      <div class="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <p class="text-sm font-medium text-indigo-600">Serving ${safeCity}</p>
          <h1 class="mt-2 text-4xl font-bold tracking-tight">${safeType} done right.</h1>
          <p class="mt-4 text-slate-600">
            ${safeName} provides reliable, high-quality ${safeType.toLowerCase()} services for homes and businesses in ${safeCity}.
          </p>
          <div class="mt-6 flex gap-3">
            <a href="#contact" class="rounded-lg bg-indigo-600 px-4 py-2 text-white font-medium hover:bg-indigo-700">
              Request a Quote
            </a>
            <a href="#services" class="rounded-lg border px-4 py-2 font-medium hover:bg-slate-50">
              View Services
            </a>
          </div>
          <p class="mt-4 text-xs text-slate-500">Fast response • Transparent pricing • Quality work</p>
        </div>

        <div class="rounded-2xl border bg-slate-50 p-6">
          <div class="text-sm font-semibold">Quick Info</div>
          <dl class="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt class="text-slate-500">Hours</dt>
              <dd class="font-medium">Mon–Sat</dd>
            </div>
            <div>
              <dt class="text-slate-500">Response</dt>
              <dd class="font-medium">Same day</dd>
            </div>
            <div>
              <dt class="text-slate-500">Phone</dt>
              <dd class="font-medium">(555) 123-4567</dd>
            </div>
            <div>
              <dt class="text-slate-500">Email</dt>
              <dd class="font-medium">hello@${safeName.replaceAll(" ", "").toLowerCase()}.com</dd>
            </div>
          </dl>
          <div class="mt-5 rounded-xl bg-white p-4 border">
            <p class="text-xs text-slate-500">Tip</p>
            <p class="text-sm">Replace contact info with your real phone/email after generating.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="services" class="bg-slate-50 border-y">
      <div class="mx-auto max-w-5xl px-6 py-12">
        <h2 class="text-2xl font-bold">Services</h2>
        <p class="mt-2 text-slate-600">Popular services we offer in ${safeCity}:</p>
        <div class="mt-6 grid gap-4 md:grid-cols-3">
          ${["Free estimates", "Emergency support", "Residential & commercial"].map(
            (s) => `<div class="rounded-2xl border bg-white p-5">
              <div class="font-semibold">${s}</div>
              <p class="mt-2 text-sm text-slate-600">Quality work with clear communication from start to finish.</p>
            </div>`
          ).join("")}
        </div>
      </div>
    </section>

    <section id="about">
      <div class="mx-auto max-w-5xl px-6 py-12">
        <h2 class="text-2xl font-bold">About</h2>
        <p class="mt-3 text-slate-600">
          ${safeName} is a local team focused on dependable service, honest pricing, and work we’re proud to stand behind.
          We show up on time, communicate clearly, and treat your property with care.
        </p>
        <div class="mt-6 grid gap-4 md:grid-cols-3 text-sm">
          ${["Licensed & insured", "Friendly professionals", "Satisfaction focused"].map(
            (s) => `<div class="rounded-2xl border p-5">
              <div class="font-semibold">${s}</div>
              <p class="mt-2 text-slate-600">Built for trust, quality, and repeat customers.</p>
            </div>`
          ).join("")}
        </div>
      </div>
    </section>

    <section id="contact" class="bg-slate-50 border-t">
      <div class="mx-auto max-w-5xl px-6 py-12">
        <h2 class="text-2xl font-bold">Contact</h2>
        <p class="mt-2 text-slate-600">Tell us what you need and we’ll get back to you quickly.</p>
        <div class="mt-6 grid gap-6 md:grid-cols-2">
          <div class="rounded-2xl border bg-white p-6">
            <div class="font-semibold">Call or email</div>
            <p class="mt-2 text-sm text-slate-600">Phone: (555) 123-4567</p>
            <p class="text-sm text-slate-600">Email: hello@${safeName.replaceAll(" ", "").toLowerCase()}.com</p>
            <p class="mt-4 text-xs text-slate-500">Replace these placeholders with real contact info.</p>
          </div>
          <div class="rounded-2xl border bg-white p-6">
            <div class="font-semibold">Service area</div>
            <p class="mt-2 text-sm text-slate-600">${safeCity} and surrounding areas</p>
            <p class="mt-4 text-sm text-slate-600">Want a quote? Describe the job and preferred timing.</p>
          </div>
        </div>
        <footer class="mt-10 text-xs text-slate-500">
          © ${new Date().getFullYear()} ${safeName}. All rights reserved.
        </footer>
      </div>
    </section>
  </main>
</body>
</html>`;
}

export default function Page() {
  const [form, setForm] = useState<FormState>({ name: "", type: "", city: "" });
  const [html, setHtml] = useState<string>("");

  const previewSrc = useMemo(() => {
    if (!html) return "";
    return `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
  }, [html]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Small Business Website Generator (V1)</h1>
            <p className="mt-1 text-sm text-slate-300">
              Enter details → generate a clean single-page website preview.
            </p>
          </div>
          <div className="text-xs text-slate-400">
            V1: hardcoded template (AI next)
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-[380px_1fr]">
          <div className="rounded-2xl bg-slate-900 p-4 border border-slate-800">
            <label className="block text-sm font-medium">Business name</label>
            <input
              className="mt-1 w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm"
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              placeholder="Acme Plumbing"
            />

            <label className="mt-4 block text-sm font-medium">Business type</label>
            <input
              className="mt-1 w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm"
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
              placeholder="Plumbing, Landscaping, Cleaning..."
            />

            <label className="mt-4 block text-sm font-medium">City / area</label>
            <input
              className="mt-1 w-full rounded-lg bg-slate-950 border border-slate-800 px-3 py-2 text-sm"
              value={form.city}
              onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
              placeholder="Birmingham, AL"
            />

            <button
              className="mt-5 w-full rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold hover:bg-indigo-700"
              onClick={() => setHtml(buildHtml(form))}
            >
              Generate
            </button>

            <button
              className="mt-2 w-full rounded-lg border border-slate-700 px-4 py-2 text-sm font-semibold hover:bg-slate-800"
              onClick={() => setHtml("")}
              disabled={!html}
            >
              Clear preview
            </button>

            <p className="mt-4 text-xs text-slate-400">
              Next step: replace placeholder content with AI-generated copy.
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden">
            {html ? (
              <iframe
                title="Website Preview"
                className="h-[720px] w-full bg-white"
                src={previewSrc}
              />
            ) : (
              <div className="h-[720px] w-full grid place-items-center text-slate-400">
                Generate a preview to see your website here.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}