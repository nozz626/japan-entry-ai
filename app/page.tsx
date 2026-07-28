"use client";

import { useState } from "react";

type FormData = {
  product: string;
  country: string;
  industry: string;
  targetCustomer: string;
  stage: string;
  goal: string;
  availableInfo: string;
  concern: string;
};

const initialForm: FormData = {
  product: "",
  country: "",
  industry: "",
  targetCustomer: "",
  stage: "Idea only",
  goal: "Understand demand",
  availableInfo: "",
  concern: "",
};

const sampleReport = {
  fitScore: 72,
  executiveSummary:
    "The product shows moderate-to-strong potential for Japan if positioned around trust, quality, and clear local relevance. The main risks are localization, competitive intensity, and uncertainty around the best first sales channel.",
  targetCustomer:
    "The first target segment is likely urban consumers aged 20–35 who are already comfortable discovering overseas brands through social media, e-commerce platforms, and influencer content.",
  localizationRisks: [
    "Japanese copy may need to sound more trust-building and less direct than overseas marketing.",
    "Packaging and claims should be checked carefully, especially for beauty, food, health, or wellness products.",
    "Customer support expectations in Japan are high, so unclear return policies or weak Japanese-language support may reduce trust.",
  ],
  positioning:
    "Position the product as a reliable overseas brand adapted for Japanese consumers, rather than simply emphasizing that it is foreign or trendy.",
  goToMarket:
    "Start with e-commerce and small-scale influencer testing, then use customer feedback to refine messaging before approaching retail or distribution partners.",
  actionPlan: [
    "30 days: Identify 5–10 direct or substitute competitors in Japan and compare pricing, claims, packaging, and reviews.",
    "60 days: Test Japanese product messaging with a small group of target users and revise copy based on trust, clarity, and relevance.",
    "90 days: Launch a small pilot through e-commerce, social media, or a local partner and measure conversion, feedback, and repeat interest.",
  ],
  dataGaps: [
    "Actual Japanese market size for the category.",
    "Real competitor pricing and review patterns.",
    "Regulatory or labeling requirements.",
    "Customer willingness to pay.",
  ],
};

export default function Home() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [showReport, setShowReport] = useState(false);
  const [loading, setLoading] = useState(false);
  const [aiReport, setAiReport] = useState("");

  function updateField(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleGenerate() {
    setLoading(true);
    setShowReport(true);
    setAiReport("");

    try {
      const response = await fetch("/api/generate-report", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate report");
      }

      setAiReport(data.report);
    } catch (error) {
      console.error(error);
      setAiReport(
        "The AI report could not be generated. Please check the API setup and try again."
      );
    } finally {
      setLoading(false);
      setTimeout(() => {
        document.getElementById("report")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
              AI Market Entry Tool
            </p>

            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
              Japan Entry AI Analyst
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              A guided AI web app that helps overseas small businesses, student
              entrepreneurs, and early-stage teams create a first-draft Japan
              market-entry brief.
            </p>

            <div className="mt-8 flex gap-4">
              <a
                href="#analysis"
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white"
              >
                Start Analysis
              </a>

              <a
                href="#sample"
                className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold"
              >
                View Sample
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold">What this solves</h2>

            <p className="mt-4 text-slate-600">
              Early-stage teams often do not know how to evaluate Japan as a
              market. This tool turns rough business information into a
              structured brief covering customers, competitors, localization
              risks, positioning, and next steps.
            </p>

            <div className="mt-6 grid gap-3">
              <div className="rounded-xl bg-slate-100 p-4">
                Beginner-friendly input
              </div>

              <div className="rounded-xl bg-slate-100 p-4">
                Structured Japan market-entry report
              </div>

              <div className="rounded-xl bg-slate-100 p-4">
                Risk score and verification checklist
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="analysis" className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Start your Japan entry brief</h2>

          <p className="mt-2 text-slate-600">
            Answer roughly. If you do not know something yet, write “I don’t
            know.” The tool will mark assumptions and data gaps.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium">Product or service</span>
              <input
                className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                placeholder="Example: Korean skincare brand"
                value={form.product}
                onChange={(e) => updateField("product", e.target.value)}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Country of origin</span>
              <input
                className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                placeholder="Example: South Korea"
                value={form.country}
                onChange={(e) => updateField("country", e.target.value)}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Industry</span>
              <input
                className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                placeholder="Example: Beauty / skincare"
                value={form.industry}
                onChange={(e) => updateField("industry", e.target.value)}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Target customer</span>
              <input
                className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                placeholder="Example: Women in their 20s living in Tokyo"
                value={form.targetCustomer}
                onChange={(e) => updateField("targetCustomer", e.target.value)}
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium">Current stage</span>
              <select
                className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                value={form.stage}
                onChange={(e) => updateField("stage", e.target.value)}
              >
                <option>Idea only</option>
                <option>Already selling abroad</option>
                <option>Already has website</option>
                <option>Already has customers</option>
                <option>Preparing Japan launch</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium">Main goal</span>
              <select
                className="mt-2 w-full rounded-xl border border-slate-300 p-3"
                value={form.goal}
                onChange={(e) => updateField("goal", e.target.value)}
              >
                <option>Understand demand</option>
                <option>Find competitors</option>
                <option>Localize marketing</option>
                <option>Choose sales channel</option>
                <option>Prepare investor/client brief</option>
                <option>Identify risks</option>
              </select>
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-medium">
                Information already available
              </span>
              <textarea
                className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 p-3"
                placeholder="Website, pricing, reviews, competitor names, product claims, or write 'none yet'"
                value={form.availableInfo}
                onChange={(e) => updateField("availableInfo", e.target.value)}
              />
            </label>

            <label className="block md:col-span-2">
              <span className="text-sm font-medium">Biggest concern</span>
              <textarea
                className="mt-2 min-h-24 w-full rounded-xl border border-slate-300 p-3"
                placeholder="Example: I do not know if Japanese customers will trust the product"
                value={form.concern}
                onChange={(e) => updateField("concern", e.target.value)}
              />
            </label>
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="mt-6 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {loading ? "Generating..." : "Generate Japan Entry Brief"}
          </button>
        </div>
      </section>

      {showReport && (
        <section id="report" className="mx-auto max-w-6xl px-6 py-10">
          <ReportCard form={form} loading={loading} aiReport={aiReport} />
        </section>
      )}

      <section id="sample" className="mx-auto max-w-6xl px-6 py-10">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Sample report</h2>

          <p className="mt-2 text-slate-600">
            Example case: a Korean skincare brand exploring Japan.
          </p>

          <div className="mt-6">
            <StaticReport />
          </div>
        </div>
      </section>
    </main>
  );
}

function ReportCard({
  form,
  loading,
  aiReport,
}: {
  form: FormData;
  loading: boolean;
  aiReport: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Generated Brief
      </p>

      <h2 className="mt-2 text-3xl font-bold">
        Japan Entry Brief: {form.product || "Your Product"}
      </h2>

      {loading ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-slate-700">
          Generating your Japan Entry Brief...
        </div>
      ) : aiReport ? (
        <pre className="mt-6 whitespace-pre-wrap rounded-2xl border border-slate-200 bg-slate-50 p-6 text-sm leading-7 text-slate-800">
          {aiReport}
        </pre>
      ) : (
        <StaticReport />
      )}

      <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
        Note: This report is a first-draft strategy aid. Users should verify
        market size, regulations, pricing, and competitor data using official
        and local sources before making business decisions.
      </div>
    </div>
  );
}

function StaticReport() {
  return (
    <div className="grid gap-5">
      <div className="rounded-2xl border border-slate-200 p-5">
        <h3 className="font-semibold">Japan Fit Score</h3>

        <p className="mt-2 text-4xl font-bold">{sampleReport.fitScore}/100</p>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {[
            "Customer Fit: 75",
            "Localization Difficulty: 62",
            "Competition Intensity: 70",
            "Channel Feasibility: 78",
            "Pricing Risk: 64",
            "Data Confidence: 58",
          ].map((item) => (
            <div key={item} className="rounded-xl bg-slate-100 p-3 text-sm">
              {item}
            </div>
          ))}
        </div>
      </div>

      <ReportSection
        title="Executive Summary"
        body={sampleReport.executiveSummary}
      />

      <ReportSection
        title="Target Customer Hypothesis"
        body={sampleReport.targetCustomer}
      />

      <ReportSection
        title="Recommended Positioning"
        body={sampleReport.positioning}
      />

      <ReportSection title="Go-to-Market Path" body={sampleReport.goToMarket} />

      <ListSection
        title="Localization Risks"
        items={sampleReport.localizationRisks}
      />

      <ListSection
        title="30/60/90-Day Action Plan"
        items={sampleReport.actionPlan}
      />

      <ListSection title="Data Gaps to Verify" items={sampleReport.dataGaps} />
    </div>
  );
}

function ReportSection({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-slate-600">{body}</p>
    </div>
  );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-5">
      <h3 className="font-semibold">{title}</h3>

      <ul className="mt-2 list-disc space-y-2 pl-5 text-slate-600">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}